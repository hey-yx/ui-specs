import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

import { buildIndex, tokenize } from './search.ts'
import { loadIndex, query } from './client-search.ts'
import { absolutizeLinks, resolveInPageAnchors } from './content.js'
import { validateDocs, validateStarPoints } from './validate.ts'
import { withBase, stripBase } from './url.ts'
import { LAYOUT_PRESETS } from '../data/layout-presets.ts'

describe('高信号事故拦截单测', () => {
  it('1. loadIndex 失败时不永久卡死 pending，且带 HTTP 状态码', async () => {
    const origFetch = globalThis.fetch
    let calls = 0
    globalThis.fetch = (async () => {
      calls += 1
      if (calls === 1) return new Response('not found', { status: 500 })
      return new Response(JSON.stringify({ rows: [], inv: {} }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      })
    }) as typeof fetch

    try {
      await assert.rejects(() => loadIndex(), /HTTP 500/)
      const idx = await loadIndex()
      assert.deepEqual(idx, { rows: [], inv: {} })
      assert.equal(calls, 2)
    } finally {
      globalThis.fetch = origFetch
    }
  })

  it('2. buildIndex 与客户端 query 跨端分词一致，且单字兜底正常', () => {
    const idx = buildIndex([
      {
        meta: {
          id: 't-1',
          title: '对比度规范',
          publisher: 'W3C',
          section: 'a11y',
          sectionTitle: '可访问性',
          tag: 'WCAG',
          path: '/a/a11y/contrast/',
        },
        body: '**Contrast** ratio must be `>= 4.5:1`。\n\n```css\n.ignored-code-token { color: red; }\n```',
      },
    ])
    assert.equal(query(idx, 'contrast').length, 1)
    assert.equal(query(idx, '对比度').length, 1)
    assert.equal(query(idx, '对').length, 1)
    assert.equal(query(idx, 'ignored-code-token').length, 0)
  })

  it('3. absolutizeLinks 与 resolveInPageAnchors 保护代码块并保留本地图', () => {
    const html =
      '<h2 id="1-intro">1. Intro</h2>' +
      '<p><a href="#1">go</a> <img src="/img/local.png"> <a href="button.md">btn</a></p>' +
      '<pre><code><a href="#1">keep</a> <a href="button.md">keep</a></code></pre>'
    const anchored = resolveInPageAnchors(html)
    assert.match(anchored, /<p><a href="#1-intro">go<\/a>/)
    assert.match(anchored, /<pre><code><a href="#1">keep<\/a>/)

    const linked = absolutizeLinks(
      anchored,
      'https://raw.githubusercontent.com/org/repo/main/docs/index.md',
      'a11y/example.com--doc.md',
    )
    assert.match(linked, /src="\/img\/local\.png"/)
    assert.match(linked, /href="https:\/\/github\.com\/org\/repo\/blob\/main\/docs\/button\.md"/)
    assert.match(linked, /<pre><code>.*href="button\.md"/)
  })

  it('4. validateDocs 与 validateStarPoints 拦截缺字段、重复 tasks 与行号漂移', () => {
    const docs = [
      {
        id: '',
        file: 'a11y/bad.md',
        path: '/tmp/bad.md',
        title: '',
        source: 'https://example.com',
        section: 'a11y',
        tag: 't',
        fetched: '2026-01-01',
        status: 'full',
        publisher: 'Ex',
        chars: 10,
        imgs: 0,
        body: 'line1\nline2',
        raw: '---\n---\nline1\nline2',
      },
    ]
    const docErrs = validateDocs(docs, '')
    assert.ok(docErrs.some((e) => e.includes('缺字段 id')))
    assert.ok(docErrs.some((e) => e.includes('缺字段 title')))

    const byFile = new Map(docs.map((d) => [d.file, d]))
    const starErrs = validateStarPoints(
      [
        {
          id: 'p1',
          name: '点1',
          domain: 'a11y',
          select: '24px 间距',
          tasks: ['s2', 's2'],
          articles: ['a11y/bad.md'],
          checks: [{ q: 'q', a: '至少 99px', cite: 'content/a11y/bad.md:1' }],
        },
      ],
      byFile,
      new Set(['a11y']),
      ['a11y/bad.md'],
      { s2: { name: '场景2' } },
    )
    assert.ok(starErrs.some((e) => e.includes('测量数值')))
    assert.ok(starErrs.some((e) => e.includes('tasks 必须是')))
    assert.ok(starErrs.some((e) => e.includes('行号疑漂移')))
  })

  it('5. tokenize 与 URL 工具在边界输入下不异常', () => {
    assert.equal(tokenize('').size, 0)
    assert.equal(withBase('https://example.com/x'), 'https://example.com/x')
    assert.equal(stripBase('/a/b/'), '/a/b/')
  })

  it('6. brand-tokens.json 与 content/brands/*.md 双向严格对齐', () => {
    const repoRoot = join(import.meta.dirname, '..', '..', '..')
    const brands = readdirSync(join(repoRoot, 'content/brands'))
      .filter((f) => f.endsWith('.md'))
      .map((f) => f.replace(/\.md$/, ''))
      .sort()
    const tokens = JSON.parse(readFileSync(join(repoRoot, 'site/src/data/brand-tokens.json'), 'utf8'))
    const tokenKeys = Object.keys(tokens).sort()
    assert.deepEqual(tokenKeys, brands)
  })

  it('7. LAYOUT_PRESETS 使用的全部 CSS 变量均被 BrandPreview 注入', () => {
    const repoRoot = join(import.meta.dirname, '..', '..', '..')
    const bp = readFileSync(join(repoRoot, 'site/src/components/BrandPreview.astro'), 'utf8')
    const injected = new Set([...bp.matchAll(/^\s*(--[a-z0-9-]+):/gm)].map((m) => m[1]))
    const used = new Set<string>()
    for (const preset of LAYOUT_PRESETS) {
      for (const m of preset.css.matchAll(/var\((--[a-z0-9-]+)/g)) {
        used.add(m[1])
      }
    }
    const missing = [...used].filter((v) => !injected.has(v))
    assert.deepEqual(missing, [], `BrandPreview 缺少变量：${missing.join(', ')}`)
  })

  it('8. LAYOUT_PRESETS 与 content/layouts/product--*.md 及布局 SVG 示意图三方对齐', () => {
    const repoRoot = join(import.meta.dirname, '..', '..', '..')
    const presetIds = LAYOUT_PRESETS.map((p) => p.id).sort()
    const layoutDocs = readdirSync(join(repoRoot, 'content/layouts'))
      .filter((f) => f.startsWith('product--') && f.endsWith('.md'))
      .map((f) => f.replace(/\.md$/, ''))
      .sort()
    assert.deepEqual(presetIds, layoutDocs)
    for (const id of presetIds) {
      assert.ok(
        existsSync(join(repoRoot, 'site/public/img/layouts', `${id}.svg`)),
        `缺少布局示意图：site/public/img/layouts/${id}.svg`,
      )
    }
  })
})
