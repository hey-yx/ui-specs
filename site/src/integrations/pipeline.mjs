/**
 * 内容流水线集成：构建前校验 content/ 与指南数据（site/src/data/guide.ts）的引用。
 *
 *   - astro:build:start —— 校验 content/（frontmatter、id 唯一、站内链接）
 *     与 site/src/data/guide.ts 里引用的文章，有问题直接抛错，让构建失败，
 *     而不是把坏数据发布出去。
 */
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

import { listContentFiles, loadDoc } from '../lib/content.js'
import { validateDocs, validateStarPoints } from '../lib/validate.ts'
import { buildProjectPoints } from '../data/project-points.ts'
import { MAIN_SOURCES } from '../data/guide.ts'

const SITE_ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const REPO_ROOT = join(SITE_ROOT, '..')
const CONTENT_ROOT = join(REPO_ROOT, 'content')
const USAGE_FILE = join(REPO_ROOT, 'site/src/data/guide.ts')
const STAR_FILE = join(SITE_ROOT, 'src', 'data', 'star-points.json')

export default function uiSpecsPipeline() {
  return {
    name: 'ui-specs-pipeline',
    hooks: {
      'astro:build:start': async () => {
        const files = await listContentFiles(CONTENT_ROOT)
        const docs = []
        for (const file of files) {
          docs.push(await loadDoc(CONTENT_ROOT, file, { allowIncomplete: true }))
        }
        const usage = await readFile(USAGE_FILE, 'utf8')
        const byFile = new Map(docs.map((d) => [d.file, d]))
        const sectionKeys = new Set(docs.map((d) => d.section))
        const star = JSON.parse(await readFile(STAR_FILE, 'utf8'))
        const archivedArticles = MAIN_SOURCES
          .filter((m) => m.archived)
          .flatMap((m) => m.files.map((f) => f.replace(/^content\//, '')))
        const errors = [
          ...validateDocs(docs, usage),
          ...validateStarPoints(star.points, byFile, sectionKeys, [
            ...buildProjectPoints().flatMap((p) => p.articles),
            ...archivedArticles,
          ], star.tasks),
        ]
        if (errors.length) {
          throw new Error(
            `内容校验未通过（${errors.length} 项）：\n` + errors.map((e) => `  - ${e}`).join('\n'),
          )
        }
      },
    },
  }
}
