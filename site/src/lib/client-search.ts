/**
 * 客户端检索逻辑（header 内联搜索框与 ⌘K 面板共用）。
 *
 * 索引在构建期生成（/search-index.json，约 1.9MB），首次用到时才加载，
 * 之后走内存缓存，不塞进每个页面。
 *
 * 分词口径与构建期索引一致（见 lib/search.ts 的 tokenize）：
 * 英文按词、中文按二元组，两边都小写。
 */

import { withBase } from './url.ts'
import { tokenizeText, type SearchDoc, type SearchIndex } from './search.ts'

export type { SearchDoc, SearchIndex }
export { tokenizeText as tokenize }

let index: SearchIndex | null = null
let pending: Promise<SearchIndex> | null = null
const hayCache = new WeakMap<SearchIndex, string[]>()

function getHaystacks(idx: SearchIndex): string[] {
  let cached = hayCache.get(idx)
  if (!cached) {
    cached = idx.rows.map((row) => `${row.title} ${row.publisher} ${row.tag} ${row.sectionTitle}`.toLowerCase())
    hayCache.set(idx, cached)
  }
  return cached
}

export function loadIndex(): Promise<SearchIndex> {
  if (index) return Promise.resolve(index)
  if (!pending) {
    pending = fetch(withBase('/search-index.json'))
      .then((res) => {
        if (!res.ok) throw new Error(`搜索索引加载失败（HTTP ${res.status}）`)
        return res.json() as Promise<SearchIndex>
      })
      .then((data) => {
        index = data
        return data
      })
      .catch((err) => {
        pending = null
        throw err
      })
  }
  return pending
}

/**
 * 检索：所有词都要命中（AND），命中词多的排前面。
 * 元数据（标题 / 来源 / 标签 / 分区）与正文倒排索引一起命中。
 */
export function query(idx: SearchIndex, rawQuery: string, limit = 30): SearchDoc[] {
  const hays = getHaystacks(idx)
  const terms = tokenizeText(rawQuery)
  if (!terms.size) {
    const q = rawQuery.trim().toLowerCase()
    if (!q) return []
    const matched: SearchDoc[] = []
    for (let i = 0; i < hays.length; i++) {
      if (hays[i].includes(q)) {
        matched.push(idx.rows[i])
        if (matched.length >= limit) break
      }
    }
    return matched
  }

  const score = new Map<number, number>()
  for (const term of terms) {
    const hits = new Set<number>()

    for (let i = 0; i < hays.length; i++) {
      if (hays[i].includes(term)) hits.add(i)
    }
    const post = idx.inv[term]
    if (post) {
      for (const i of post.split(',')) hits.add(Number(i))
    }

    if (hits.size === 0) return []
    for (const i of hits) score.set(i, (score.get(i) ?? 0) + 1)
  }

  return [...score.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([i]) => idx.rows[i])
}
