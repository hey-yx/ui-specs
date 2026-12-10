---
title: "Umami Zen · Foundation · Colors 色彩"
source: https://raw.githubusercontent.com/umami-software/zen/ec284fbfca698cd8e92db78316684e460c6d58ed/apps/docs/content/docs/design/colors.mdx
section: color
tag: "规范"
fetched: 2026-12-02
status: full
id: color-14
publisher: "Umami Zen"
known: full
---

# Umami Zen · Foundation · Colors 色彩

> 来源：[https://raw.githubusercontent.com/umami-software/zen/ec284fbfca698cd8e92db78316684e460c6d58ed/apps/docs/content/docs/design/colors.mdx](https://raw.githubusercontent.com/umami-software/zen/ec284fbfca698cd8e92db78316684e460c6d58ed/apps/docs/content/docs/design/colors.mdx)

---

Our color system is based on Tailwind CSS colors. There are two categories of colors: semantic colors and accent colors.

## Semantic colors

Semantic colors provide meaning to UI elements and are used for common states.

## Accent colors

Accent colors provide additional meaning to UI elements and are used in buttons, links and statuses.

## Text colors

```jsx
  <Text color="primary">Primary text</Text>
  <Text color="muted">Muted text</Text>
  <Text color="disabled">Disabled text</Text>
  <Text color="red">Colored text</Text>
  ```

## Color shades

You can use any Tailwind color with a specific shade (50-950). If no shade is specified, 500 is used by default.

```jsx
  <Text color="blue-300">blue-300</Text>
  <Text color="blue-500">blue-500</Text>
  <Text color="blue-700">blue-700</Text>
  <Text color="blue-900">blue-900</Text>
  ```

## Icon colors

Icons support the same color props including shades.

```jsx
  <Icon color="green-400" size="lg"><Lucide.Wifi /></Icon>
  <Icon color="blue-500" size="lg"><Lucide.Wifi /></Icon>
  <Icon color="purple-600" size="lg"><Lucide.Wifi /></Icon>
  <Icon color="red-700" size="lg"><Lucide.Wifi /></Icon>
  ```

## Component props

Where `ColorName` is a base Tailwind color (e.g., `blue`, `red`) and `TailwindColor` is a color with shade (e.g., `blue-500`, `red-300`).

## Available colors

The following Tailwind colors are available, each with shades from 50 to 950:
