---
title: "Umami Zen · Foundation · Breakpoints 断点"
source: https://raw.githubusercontent.com/umami-software/zen/ec284fbfca698cd8e92db78316684e460c6d58ed/apps/docs/content/docs/design/breakpoints.mdx
section: layout
tag: "规范"
fetched: 2026-12-02
status: full
id: layout-33
publisher: "Umami Zen"
known: full
---

# Umami Zen · Foundation · Breakpoints 断点

> 来源：[https://raw.githubusercontent.com/umami-software/zen/ec284fbfca698cd8e92db78316684e460c6d58ed/apps/docs/content/docs/design/breakpoints.mdx](https://raw.githubusercontent.com/umami-software/zen/ec284fbfca698cd8e92db78316684e460c6d58ed/apps/docs/content/docs/design/breakpoints.mdx)

---

Breakpoints allow you to build responsive layouts by reacting to screen size changes.
Zen uses Tailwind's default breakpoints with a **mobile-first** approach. Styles are applied
from the smallest screen up, and breakpoints specify the **minimum width** at which styles take effect.

| Breakpoint | Device | Min Width |
| --- | --- | --- |
| base | All devices | 0px |
| sm | Small devices | 640px |
| md | Medium devices | 768px |
| lg | Large devices | 1024px |
| xl | Extra large devices | 1280px |
| 2xl | Extra extra large devices | 1536px |

## Usage

Certain properties of layout components accept a `Responsive` object, which specifies what value
to apply at a given breakpoint. Use `'base'` for the mobile-first value that applies to all screen sizes.

For example, the [Heading](/docs/typography/heading) component takes a `size` prop. If we pass in a
`Responsive` object, we can specify which sizes to display at different breakpoints.

```jsx
<Heading
  size={{
    base: 'lg',    // Base size for all screens
    sm: 'xl',      // 640px and up
    md: '2xl',     // 768px and up
    lg: '3xl',     // 1024px and up
    xl: '4xl',     // 1280px and up
  }}
>
  This text will shrink/grow as the screen resizes.
</Heading>
```

## useBreakpoint Hook

The `useBreakpoint` hook returns the current breakpoint based on screen width.

```jsx

function MyComponent() {
  const breakpoint = useBreakpoint();

  // breakpoint will be: 'base' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
  return <Text>Current breakpoint: {breakpoint}</Text>;
}
```
