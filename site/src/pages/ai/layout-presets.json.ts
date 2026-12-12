import { LAYOUT_PRESETS } from '../../data/layout-presets.ts'
import { promptOrigin } from '../../lib/url.ts'

export const prerender = true

/**
 * 16 套 Product Layout 的开箱即用 HTML/CSS 骨架预设。
 * 只含骨架拓扑与响应式降级，颜色/字体/圆角全部引用语义变量，可直接配合选中 Brand 的 `tokens/` 与 `brands/` 原文写入 `:root` 变量使用。
 */
export function GET({ site }: { site: URL | undefined }) {
  const origin = promptOrigin(site)
  return new Response(
    JSON.stringify(
      {
        count: LAYOUT_PRESETS.length,
        note: '最小可运行 HTML/CSS 骨架预设：不写死任何 Brand 色值，可直接配合 content/tokens/* 与全库任意 Brand 使用。',
        presets: LAYOUT_PRESETS.map((p) => ({
          ...p,
          doc_url: `${origin}${p.docPath}`,
        })),
      },
      null,
      2
    ),
    {
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    }
  )
}
