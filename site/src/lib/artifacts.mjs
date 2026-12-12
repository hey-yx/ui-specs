/**
 * 机器端点数据生成器（站点端点共用一份）。
 *
 * 输入是 content/** 的 frontmatter，输出是 /catalog.json（机器目录）与
 * /ai/meta.json（分区用途）。
 *
 * 纯 JS 且不依赖 astro:content，站点端点直接 import。
 * 条目结构两种都吃：内容集合的 spec.data，或 content.js 里 loadDoc 的扁平对象。
 */
import { SECTIONS } from '../data/sections.ts'
import { TYPE_BY_DOMAIN, METHOD_REQUIRED, REQUIRED_RULES, REQUIRED_SCENARIOS, SHOW_PROJECT_SELECTION, requiredRulesFor } from '../data/guide.ts'
import { compareIds } from './model.ts'

/** 取条目的 frontmatter（兼容 spec.data 与扁平对象两种形态） */
function fields(item) {
  return item.data ?? item
}

/** 按分区顺序分组条目；分区内按 id 序号排序（与站点页面顺序一致） */
export function groupBySection(items) {
  const bySection = new Map(SECTIONS.map((s) => [s.key, []]))
  for (const item of items) {
    const list = bySection.get(fields(item).section)
    if (list) list.push(item)
  }
  for (const list of bySection.values()) {
    list.sort((a, b) => compareIds(fields(a).id, fields(b).id))
  }
  return bySection
}

/** catalog.json：机器可读目录 */
export function buildCatalog(items) {
  const bySection = groupBySection(items)
  const out = {}
  for (const section of SECTIONS) {
    out[section.key] = {
      title: section.title,
      items: (bySection.get(section.key) ?? []).map((item) => {
        const f = fields(item)
        const entry = {
          id: f.id,
          tag: f.tag,
          title: f.title,
          meta: f.publisher,
          src: f.source,
          file: f.file,
          status: f.status,
          chars: f.chars,
          imgs: f.imgs,
        }
        if (f.known) entry.known = f.known
        return entry
      }),
    }
  }
  return out
}

/** meta.json：分区用途说明，给 AI 路由用 */
export function buildMetaJson() {
  const out = {}
  for (const def of SECTIONS) {
    out[def.key] = { purpose: def.purpose, use_when: def.use_when }
  }
  return { sections: out }
}

/** usage：核心规则 + 按信息类型的用法协议（不同信息给 AI 的导向不同） */
const USAGE = {
  core: [
    '按需拉取优先：仓库外优先拉轻端点 /ai/routing.json、/ai/layout-presets.json、/ai/reference-screens.json，再按需拉 /ai/points/<id>.json 与原文 /md/<path>，避免一次性加载整包被截断。仓库内可直接读本地路径。',
    'Product Layout × 全库 Brand 两步定型：先按产品核心动作从 16 套 Product Layout（/ai/layout-presets.json）定骨架拓扑与疏密节奏，再从全库 content/brands/ 任选 1 套 Brand 锁定唯一官方 Token（优选参照见 main_sources；无官方组件库的 React + Tailwind 工程统一搭配 shadcn/ui 原语底座）。',
    '自动补全规格：用户只给一句话时由 AI 自动补全产品、用户、主任务、8–12 条可互相对账的业务样本数据与 1 个产品专属实体视觉锚，不反问、不写 CONCEPT/DECISIONS/VISUAL/FINDINGS 考评台账。',
    '全库文章通用、数值单源锁定：patterns/components/dataviz/a11y/howto/layouts/motion 等设计知识文章对全部选型通用，只把 hex/px/ms 具体数值锁定在选中 Brand；按需协同 uispecs / anti-ai-slop / hallmark / ui-ux-design / interfaces / impeccable 落稿并打磨质感。',
    '同色板辅色分层与表面景深：交互主色单源锁定选中 Brand，同时鼓励从同一色板取非主色相及浅底档用于分区底带、信息型 SVG 图形与数据可视化；靠三阶表面明度差、半透明描边环与多层柔影拉开层次，严禁多层四边边框嵌套、顶部 3–4 格独立 KPI 卡、满屏浅底胶囊、圆角警示竖线与汉字单字头像。',
    '可访问性、微动效与双视口验收：正文对比度 >= 4.5:1、非文本 >= 3:1、补齐四态与组件克制过渡微动效（150–260ms，respect prefers-reduced-motion）；交付前用无头浏览器截取 1280×800 与 375×812 实景图，确保零横向溢出、无截断且首屏质感饱满。',
    '原文端点 /md/<path>（path 即 articles[].path）；缺口按 guide 的「数值文章缺口与派生」回源或兜底。',
  ],
  type_by_domain: TYPE_BY_DOMAIN,
  protocols: {
    values:
      '规范值：数值只认选中 Brand 的原文或同源官方 token 快照；checks 是自测题，出稿前逐题自查。',
    patterns:
      '场景模式：逐字段文案、错误提示与行为规则可照抄原文（官方模式文章自带完整可抄代码与错误文案）；模式内部数值以主源为准。',
    layouts:
      '版型：只借区块顺序、转化结构与取舍逻辑，照抄布局是违规；具体尺寸、间距、字号按主源取。',
    styles:
      '品牌语言：仅在明确复刻某品牌时沿用其 DESIGN.md 色板与排版语言；一般中文产品只用它作局部手法参考，禁止拿英文品牌皮肤硬套中文界面，数值一律回选型行取。',
    cases: '案例：借取舍逻辑与实证方法，不借数值；案例里的效果数字是叙事证据，不是设计值。',
  },
}

/** design-points.json：给 AI 的实时指南包（设计地图数据 + 站点指南 + 文章元数据）
 *
 * 每个设计点带选点标准（select）与自测题（checks）；
 * 文章只留路由元数据，原文端点统一 /md/<path>；引用的文章不存在时直接抛错，
 * 让构建失败，不发布坏路由。
 */
export function buildDesignPoints(items, starData, guide) {
  const byFile = new Map(items.map((it) => [fields(it).file, fields(it)]))
  const requiredByTask = {}
  for (const r of REQUIRED_RULES) {
    for (const t of r.tasks) (requiredByTask[t] ??= []).push(r.label)
  }
  const points = (starData.points ?? [])
    .filter((p) => SHOW_PROJECT_SELECTION || p.kind !== 'source')
    .map((p) => {
      const out = {
        id: p.id,
        name: p.name,
        domain: p.domain,
        type: TYPE_BY_DOMAIN[p.domain] ?? 'values',
        select: p.select,
        // 选型点标记：guide 里让读者按 kind==='source' 找基准规范文章
        ...(p.kind ? { kind: p.kind } : {}),
        ...(p.stacks ? { stacks: p.stacks } : {}),
        tasks: p.tasks,
        articles: p.articles.map((rel) => {
          const f = byFile.get(rel)
          if (!f) throw new Error(`star-points.json 引用的文章不存在：${rel}`)
          const art = {
            path: rel,
            title: f.title,
            publisher: f.publisher,
            chars: f.chars,
          }
          if (f.known) art.known = f.known
          return art
        }),
      }
      if (p.method) {
        const f = byFile.get(p.method)
        if (!f) throw new Error(`star-points.json 引用的方法篇不存在：${p.method}`)
        out.method = { path: p.method, title: f.title, publisher: f.publisher, chars: f.chars }
      }
      if (p.checks) out.checks = p.checks
      const required = requiredRulesFor({ id: p.id, tasks: p.tasks ?? [] }).map((r) => r.title)
      if (required.length) out.required = required
      return out
    })
  // 两套索引分清：required_points 是场景必读（本库判定），related_points 是同场景全部相关点
  const pointsByRequiredTask = Object.fromEntries(REQUIRED_SCENARIOS.map((r) => [r.id, r.points]))
  // 反查索引：设计场景 → 设计点 id，免得消费方全量扫描过滤
  const pointsByTask = {}
  for (const p of points) {
    for (const t of p.tasks ?? []) {
      ;(pointsByTask[t] ??= []).push(p.id)
    }
  }
  return {
    usage: USAGE,
    ...(SHOW_PROJECT_SELECTION
      ? {
          selection: {
            baseline_required: true,
            baseline_points: 'project-*',
            rule: '先按产品语境选 project-* 里的一行作为唯一基准；数值只从该行 files 取；不能跨系统拼值。',
          },
        }
      : {}),
    guide,
    required: REQUIRED_RULES,
    required_scenarios: REQUIRED_SCENARIOS,
    method_required: METHOD_REQUIRED,
    tasks: Object.fromEntries(
      Object.entries(starData.tasks ?? {})
        .filter(([id]) => SHOW_PROJECT_SELECTION || id !== 's1')
        .map(([id, t]) => {
          const curated = pointsByRequiredTask[id] ?? []
          const related = pointsByTask[id] ?? []
          const out = { ...t, required_points: curated, related_points: related }
          if (requiredByTask[id]) out.required = requiredByTask[id]
          if (!curated.length) {
            out.points_note = id === 's1'
              ? '选型入口：候选点在 project-*，选中一行即为基准'
              : 'how-to 场景：讲怎么用库，不配必读点'
          }
          return [id, out]
        }),
    ),
    required_points_by_task: pointsByRequiredTask,
    points_by_task: pointsByTask,
    points,
  }
}
