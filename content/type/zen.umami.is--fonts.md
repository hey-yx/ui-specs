---
title: "Umami Zen · Foundation · Fonts 字体"
source: https://raw.githubusercontent.com/umami-software/zen/ec284fbfca698cd8e92db78316684e460c6d58ed/apps/docs/content/docs/design/fonts.mdx
section: type
tag: "规范"
fetched: 2026-12-02
status: full
id: type-21
publisher: "Umami Zen"
known: full
---

# Umami Zen · Foundation · Fonts 字体

> 来源：[https://raw.githubusercontent.com/umami-software/zen/ec284fbfca698cd8e92db78316684e460c6d58ed/apps/docs/content/docs/design/fonts.mdx](https://raw.githubusercontent.com/umami-software/zen/ec284fbfca698cd8e92db78316684e460c6d58ed/apps/docs/content/docs/design/fonts.mdx)

---

The default fonts we use are [Inter](https://fonts.google.com/specimen/Inter) for regular text and
[JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) for monospace text.

## Font sizes

Font sizes use Tailwind's native typography utilities. `size="sm"` maps to `text-sm`,
and `size="base"` maps to `text-base`. Text and standard controls default to `sm`.
The sizes below assume Tailwind's default theme and a 16px root font size; rem-based sizes
follow the host application's root font size.

```jsx
  <Text size="xs">xs</Text>
  <Text size="sm">sm</Text>
  <Text size="base">base</Text>
  <Text size="lg">lg</Text>
  <Text size="xl">xl</Text>
  <Text size="2xl">2xl</Text>
  <Text size="3xl">3xl</Text>
  <Text size="4xl">4xl</Text>
  <Text size="5xl">5xl</Text>
  <Text size="6xl">6xl</Text>
  <Text size="7xl">7xl</Text>
  <Text size="8xl">8xl</Text>
  <Text size="9xl">9xl</Text>
  ```

| Value | Size |
| --- | --- |
| xs | 12px |
| sm | 14px |
| base | 16px |
| lg | 18px |
| xl | 20px |
| 2xl | 24px |
| 3xl | 30px |
| 4xl | 36px |
| 5xl | 48px |
| 6xl | 60px |
| 7xl | 72px |
| 8xl | 96px |
| 9xl | 128px |

## Font weights

```jsx
  <Text weight="thin">Thin (100)</Text>
  <Text weight="extralight">Extra Light (200)</Text>
  <Text weight="light">Light (300)</Text>
  <Text weight="normal">Normal (400)</Text>
  <Text weight="medium">Medium (500)</Text>
  <Text weight="semibold">Semibold (600)</Text>
  <Text weight="bold">Bold (700)</Text>
  <Text weight="extrabold">Extra Bold (800)</Text>
  <Text weight="black">Black (900)</Text>
  ```

| Value | Weight |
| --- | --- |
| thin | 100 |
| extralight | 200 |
| light | 300 |
| normal | 400 |
| medium | 500 |
| semibold | 600 |
| bold | 700 |
| extrabold | 800 |
| black | 900 |

## Usage in typography components

Font properties are used by typography components to control text appearance. [Text](/docs/typography/text) is the primary component for rendering text and accepts all font-related props. [Heading](/docs/typography/heading) uses a subset of larger sizes appropriate for headings.

- **size** - Controls the font size. Text defaults to `sm`, while Heading sizes map to appropriate heading levels.
- **weight** - Controls the font weight. Text defaults to `normal`, Heading defaults to `semibold`.

All font props accept responsive values for adapting typography across breakpoints.

## Customizing typography

Configure font sizes and their line heights through Tailwind's `--text-*` theme variables.
Zen components use the same utilities as the rest of your application. Font families remain
configurable through `--zen-font-family` and `--zen-font-family-mono`.

## Migrating from the custom scale

The old `--zen-font-size-*` and `--zen-line-height-*` variables are no longer used.
Move overrides into your Tailwind typography theme. Explicit sizes now follow Tailwind: for
example, `size="base"` is 16px instead of 14px at the default root size. Use `size="sm"` for 14px text.
Text, Label, Code, and ordinary control defaults remain 14px; explicit heading and other size
variants now follow the standard scale.
