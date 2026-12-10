---
title: "GitHub Primer · Component · Avatar pair"
source: https://raw.githubusercontent.com/primer/design/main/content/components/avatar-pair.mdx
section: components
tag: "规范"
fetched: 2026-11-14
status: full
id: comp-primer-avatar-pair
publisher: "GitHub Primer"
---

# GitHub Primer · Component · Avatar pair

> 来源：https://primer.style/components/avatar-pair

![An image showing two different avatars, one larger and one smaller, to represent a parent-child combination.](https://user-images.githubusercontent.com/586552/203213337-c7d0f683-4971-4ef3-b480-c4743b929634.png)

## Usage

Use avatar pair to display two avatars when one is secondary to the other.

## Options

Avatar pair has two parent-child combinations: the parent as the circle and the child as the square, and vice-versa.

    ![](https://user-images.githubusercontent.com/586552/203212171-7fff46e1-e250-4b9f-8e4c-a9acab8eec8b.png)
    Parent as the circle avatar (human) and child as the square (entity).

    ![](https://user-images.githubusercontent.com/586552/203212177-e872b53e-6a2c-4539-a148-a5d86298fde6.png)
    Parent as the square avatar (entity) and child as the circle (human).

## Accessibility

### Known accessibility issues (GitHub staff only)

## Related components

- [Avatar](https://primer.style/components/avatar)
- [Avatar stack](https://primer.style/components/avatar-stack)

---

## 通用组件设计规范（Geometry · Contrast · A11y）

### 1. 主从几何比例与定位（Geometry & Offset）

- **典型场景**：展示「组织 + 成员」「主作者 + 协作者」「仓库 + 归属者」「应用 + 触发账号」的二元归属关系。
- **尺寸配比**：子头像（角标）直径为主头像的 **45%–50%**（如主头像 `40px` 配子头像 `18px–20px`，主头像 `32px` 配子头像 `16px`），过小看不清、过大会遮挡主头像主体。
- **定位与隔离环**：子头像锚定在主头像右下角（允许轻微外溢 `2px–4px`），必须自带 `2px` 与当前底面同色的隔离描边（`outline` 或 `box-shadow`），形成清晰的视觉镂空边界。

### 2. 形态搭配与暗色适配

- 组织/应用作主头像、个人作子头像时：主头像用 `6px` 圆角矩形，子头像用 `9999px` 正圆，一眼区分「容器 vs 人」。
- 隔离环颜色必须绑定语义表面变量（如 `var(--sheet)`），切勿写死 `#ffffff`，否则在深色主题或浅灰选中行中会出现白边毛刺。

### 3. 无障碍与反模式（A11y & Anti-Patterns）

- 整个 `AvatarPair` 应作为一个语义整体向辅助技术表达（例如外层提供 `aria-label="组织 A 下的成员 B"`，内部图片设 `alt=""`），避免分别聚焦或重复朗读。
- 禁止在主头像 `< 24px` 的极小尺寸下强行使用 `AvatarPair`（子头像 `< 12px` 会糊成噪点，应拆分为两个并排文本链接或仅保留主头像）。
