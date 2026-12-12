# UISpecs · Agent 入口

1. **Product Layout × Brand 两步定型**：
   - 先按产品核心动作从 `content/layouts/product--*.md`（16 套产品布局，开箱即用预设见 `/ai/layout-presets.json`）挑 **1 个产品布局（Layout）**定骨架拓扑、疏密节奏与 `< 768px` 移动端降级；
   - 再从 `content/brands/` 全库品牌设计语言中挑 **1 个品牌体系（Brand）**锁死唯一官方 Token（不局限于特定几个首选；有官方组件库如 `Umami` / `Carbon` 直接选用，无官方组件库的 React + Tailwind 工程统一搭配 `shadcn/ui` 原语底座）→ 读 `content/brands/` 与 `content/tokens/` 原文，按需读 `patterns/`（含 `ui-specs--surface-and-control-craft.md`、`ui-specs--shadcn-tailwind-architecture.md`）、`components/`、`a11y/` 与 `motion/`。
2. **去 AI 味与真实感工艺**：全部红线与验真法（反四格 KPI、反机械正弦波、动机测试、去色验证、隐形物理微反馈、脏数据压测）统一收口在 [skills/anti-ai-slop/SKILL.md](file:///Users/mac/workspace/active/UISpecs/skills/anti-ai-slop/SKILL.md)，按需协同 `hallmark`、`ui-ux-design`、`impeccable`。
3. **真机看图验收**：用无头浏览器截取 `1280×800` 与 `375×812` 实景图看图确认质感饱满、无截断、无边框嵌套后再交付（不写 `CONCEPT/DECISIONS/VISUAL/FINDINGS` 考评文档，也不跑本地拦截脚本）。
4. **官网与对外提示词**：真源在 `site/src/data/guide.ts`，改动后在 `site/` 用 `SITE_URL=https://hey-yx.com/ui-specs pnpm build` 构建验证。
