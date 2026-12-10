---
title: "GitHub Primer · Component · Avatar"
source: https://raw.githubusercontent.com/primer/design/main/content/components/avatar.mdx
section: components
tag: "规范"
fetched: 2026-11-14
status: full
id: comp-primer-avatar
publisher: "GitHub Primer"
---

# GitHub Primer · Component · Avatar

> 来源：https://primer.style/components/avatar

![An image showing two different avatars, a user and an organization.](https://user-images.githubusercontent.com/586552/203206390-f57e83e5-6950-4036-8e67-869ca99f510c.png)

## Usage

Use avatars to represent users, organizations, bots, or teams. On GitHub, avatars are either rounded squares or circles.

## Options

### Size

Avatars start at 16px and increment by base-4 until 32px. At 32px, the scale switches to base-8 up to 48px.
64px is the largest size in this scale.

![An image showing avatars ranging in size from smallest to largest.](https://user-images.githubusercontent.com/586552/207139770-429f7327-c3e5-4e38-aa58-185a03d82304.png)

### Shape

Avatars appear as two different shapes, each with their own functional purpose.

- **Circle avatars** represent individual people.
- **Square avatars** represent non-human entities, such as bots, teams, or organizations

## Accessibility

### Known accessibility issues (GitHub staff only)

## Related components

- [Avatar pair](https://primer.style/components/avatar-pair)
- [Avatar stack](https://primer.style/components/avatar-stack)
- [Skeleton avatar](https://primer.style/components/skeleton-avatar)

---

## 通用组件设计规范（Sizing · Fallback · A11y）

### 1. 尺寸阶梯与形态语义（Size & Shape）

- **标准尺寸阶梯**：`16px`（行内元数据/评论小标）、`20px`（表格行/紧凑列表）、`24px`（常规菜单/标签）、`32px`（默认卡片/列表项）、`40px–48px`（详情页头部）、`64px–96px`（个人主页/账户设置）。
- **形态区分**：个人账号统一使用正圆（`border-radius: 9999px`）；组织/团队/仓库/机器人等非自然人实体可使用圆角矩形（`border-radius: 6px` 或 `20%`），通过形状天然区分主体类型。
- **描边与防融底**：浅色头像（如白底 Logo）在白画布上易融边，建议统一加内描边 `box-shadow: inset 0 0 0 1px rgb(0 0 0 / 0.08)`（暗色模式 `rgb(255 255 255 / 0.12)`）。

### 2. 加载失败与无图兜底（Fallback Chain）

1. **Image（真实头像）**：设置 `object-fit: cover` 防止拉伸变形。
2. **Initials（首字母缩写）**：图片加载失败或未上传时，提取用户名首 1–2 字符居中显示，背景从低饱和固定色板按用户 ID 哈希稳定映射（保证文字与背景对比度 `>= 4.5:1`）。
3. **Generic Icon（默认占位）**：无姓名可取时降级为中性单色人像图标。
4. **Status Badge（在线/状态角标）**：若叠加右下角状态点，需给角标加 `2px` 与画布同色的外描边（Cutout Ring），避免与头像边缘粘连。

### 3. 无障碍契约（Accessibility）

- **纯装饰性头像**（紧邻用户名文本且点击同一链接）：设置 `alt=""` 与 `aria-hidden="true"`，避免屏幕阅读器重复播报「张三头像 张三」。
- **独立可交互头像**（如右上角个人菜单触发器）：外层包裹 `<button>` 并提供完整 `aria-label="打开张三的账户菜单"`。

### 4. 反模式清单（Anti-Patterns）

- 禁止对非正方形图片直接设固定宽高而不加 `object-fit: cover`。
- 禁止用随机色在每次刷新时改变同一用户的兜底头像底色。
