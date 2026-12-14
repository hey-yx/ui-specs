export interface BrandToken {
  theme: 'light' | 'dark'
  canvas: string
  sheet: string
  ink: string
  muted: string
  accent: string
  onAccent: string
  line: string
  radius: string
  fontBody: string
  palette: string[]
}

export function buildVarsCss(t: BrandToken): string {
  const stage = t.theme === 'dark' ? t.sheet : t.ink
  const onStage = t.theme === 'dark' ? t.ink : t.canvas
  return `:root {
  --canvas: ${t.canvas};
  --sheet: ${t.sheet};
  --sheet-2: color-mix(in srgb, ${t.sheet} 82%, ${t.canvas});
  --ink: ${t.ink};
  --ink-2: color-mix(in srgb, ${t.ink} 82%, ${t.canvas});
  --muted: ${t.muted};
  --line: ${t.line};
  --accent: ${t.accent};
  --on-accent: ${t.onAccent};
  --stage: ${stage};
  --on-stage: ${onStage};
  --stage-2: color-mix(in srgb, ${onStage} 10%, ${stage});
  --radius-sm: ${t.radius};
  --radius-md: ${t.radius};
  --radius-lg: calc(${t.radius} * 1.5);
  --font-body: ${t.fontBody};
  --font-mono: ui-monospace, SFMono-Regular, Menlo, monospace;
}`
}
