import {
  GAP_RULES,
  MAIN_SOURCES,
  METHOD_REQUIRED,
  MOBILE_PATTERNS,
  REQUIRED_RULES,
  REQUIRED_SCENARIOS,
  SHOW_PROJECT_SELECTION,
} from '../../data/guide.ts'
import starData from '../../data/star-points.json'
import { LAYOUT_PRESETS } from '../../data/layout-presets.ts'
import { promptOrigin } from '../../lib/url.ts'

export const prerender = true

/**
 * 轻量总路由（约 10 KB）：替代一次性拉取完整 design-points.json。
 * 提供端点模板、项目选型摘要、场景必读点与缺口回源规则；命中哪个点再按需拉 /ai/points/<id>.json 与 /md/<path>。
 */
export function GET({ site }: { site: URL | undefined }) {
  const origin = promptOrigin(site)
  const activeSources = MAIN_SOURCES.filter((m) => !m.archived && m.files.length > 0)
  const coreSources = activeSources.filter((m) => m.tier === 'core')
  const coreNames = coreSources.map((m) => m.short ?? m.source).join('、')
  const layoutCount = LAYOUT_PRESETS.length
  const payload = {
    note: `轻量路由包。先按产品核心动作从 /ai/layout-presets.json（${layoutCount} 套 Product Layout）定骨架与疏密，再从全库 brands/ 任选 1 套锁定单源 Token（优选参照见 main_sources），参考 reference_screens 与 howto/layouts 定首屏件位与密度，再按需拉 /ai/points/<id>.json 与原文 /md/<path>。`,
    endpoints: {
      point_detail: `${origin}/ai/points/<id>.json`,
      layout_presets: `${origin}/ai/layout-presets.json`,
      brands_index: `${origin}/ai/brands.json`,
      article_markdown: `${origin}/md/<path>`,
      reference_screens: `${origin}/ai/reference-screens.json`,
      full_design_points: `${origin}/ai/design-points.json`,
      full_guide_markdown: `${origin}/ai/guide.md`,
    },
    priority_rule:
      `可访问性 > 选型行数值 > 组件库行为 > 风格气质。先按产品动作从 /ai/layout-presets.json（${layoutCount} 套 Product Layout）定骨架，再从全库 brands/（90+ 品牌规范）任选 1 套锁定单源 Token（main_sources 列出的是带官方组件库或运行时令牌的优选参照；无官方库的 React+Tailwind 工程统一以 shadcn/ui 作底座，见 /md/patterns/ui-specs--shadcn-tailwind-architecture.md）。反 AI 模板与动机测试等细节统一遵循 skills/anti-ai-slop/SKILL.md。`,
    layers: {
      main_sources: `带官方组件库或运行时 Token 的优选 Brand 参照（共 ${coreSources.length} 套常用首选，实际选 Brand 面向全库 brands/ 开放，一个项目只锁一套）`,
      layout_presets: `${layoutCount} 套 Product Layout 的开箱即用 HTML/CSS 最小骨架预设（含精简驾驶舱仪表盘），只含拓扑与响应式降级，可直接配合选中 Brand 的 tokens/ 与 brands/ 原文写入 :root 变量；React + Tailwind 工程无官方组件库时统一以 shadcn/ui 作底层原语底座，映射规则见 /md/patterns/ui-specs--shadcn-tailwind-architecture.md`,
      reference_screens: '首屏件位与数据密度参考（不含配色与圆角），与 howto/layouts 一起定内容契约下的件位与密度',
      howto_and_layouts: '全选型通用：howto 管视觉层级与配色比例，layouts 管区块转化顺序；顶栏与页脚落在内容契约内，构图按视觉方向选，页底色按选中行取，批内避重',
      brands: '全库 90+ 品牌设计语言：覆盖通用标杆站点（Claude / Linear / Stripe / Notion / Supabase / Umami / 少数派 / Wise）与设计/工程标杆（Teenage Engineering / Nothing / Daylight / Cosmos / Chronicle / Family / Rauno / Lusion / Raycast 等），任选 1 套锁定单源 Token',
      reference_tables: '全选型通用：a11y / patterns / dataviz / components / standards 按功能命中从下方 required_scenarios 触发点查',
    },
    ...(SHOW_PROJECT_SELECTION
      ? {
          main_sources: MAIN_SOURCES.filter((m) => !m.archived && m.files.length > 0).map((m) => ({
            id: m.id,
            tier: m.tier ?? 'reference',
            context: m.context,
            source: m.source,
            stacks: m.stacks ?? [],
            scenario: m.scenario,
            surface_grammar: m.surfaceGrammar,
            files_count: m.files.length,
            point_url: m.id && m.files.length > 0 ? `${origin}/ai/points/${m.id}.json` : undefined,
            note: m.note,
          })),
        }
      : {}),
    required_rules: REQUIRED_RULES,
    method_required: METHOD_REQUIRED.map((m) => ({
      ...m,
      point_url: `${origin}/ai/points/${m.id}.json`,
    })),
    required_scenarios: REQUIRED_SCENARIOS.map((s) => ({
      ...s,
      name: (starData.tasks as Record<string, { name: string }>)[s.id]?.name ?? '',
    })),
    mobile_patterns: MOBILE_PATTERNS,
    gap_rules: GAP_RULES,
  }

  return new Response(JSON.stringify(payload, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  })
}
