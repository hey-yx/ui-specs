import type { CollectionEntry } from 'astro:content'

export type Spec = CollectionEntry<'specs'>

export const LAYOUT_LABELS: Record<string, string> = {
  'product--single-focal-prompt': '单主角居中',
  'product--bottom-dock-workbench': '底部控制坞',
  'product--dual-pane-split-stage': '左右双窗',
  'product--three-column-triage': '三栏分诊',
  'product--cockpit-dashboard': '驾驶舱看板',
  'product--asymmetric-ledger-index': '非对称账本',
  'product--spatial-infinite-canvas': '无限画布',
  'product--full-bleed-band-editorial': '通栏叙事',
  'product--single-task-form-receipt': '单任务回执',
  'product--centered-release-stage': '居中发布台',
}

const AFFINITY_RULES: Array<{ test: RegExp; layouts: string[] }> = [
  {
    test: /telegram/i,
    layouts: ['product--centered-release-stage', 'product--three-column-triage'],
  },
  {
    test: /umami|clickhouse|sentry|grafana|datadog|binance|coinbase|kraken|stripe|revolut|wise/i,
    layouts: ['product--cockpit-dashboard', 'product--single-task-form-receipt'],
  },
  {
    test: /linear|notion|superhuman|raycast|cursor|opencode|warp|slack|intercom|airtable/i,
    layouts: ['product--three-column-triage', 'product--dual-pane-split-stage', 'product--bottom-dock-workbench'],
  },
  {
    test: /claude|ollama|cohere|mistral|together|replicate|minimax|x\.ai|runwayml|lovable|typeless/i,
    layouts: ['product--single-focal-prompt', 'product--full-bleed-band-editorial'],
  },
  {
    test: /figma|miro|framer|webflow|family/i,
    layouts: ['product--spatial-infinite-canvas', 'product--bottom-dock-workbench'],
  },
  {
    test: /gov\.cn|edu\.cn|chinatax|dzyz|estudy/i,
    layouts: ['product--single-task-form-receipt'],
  },
  {
    test: /ibm|sap|oracle|hashicorp|mongodb|supabase|expo|vercel|resend|mintlify|sanity/i,
    layouts: ['product--three-column-triage', 'product--cockpit-dashboard', 'product--asymmetric-ledger-index'],
  },
]

export function inferLayouts(file: string, title: string): string[] {
  const hay = `${file} ${title}`
  for (const rule of AFFINITY_RULES) {
    if (rule.test.test(hay)) return rule.layouts
  }
  return ['product--full-bleed-band-editorial', 'product--asymmetric-ledger-index']
}

export interface BrandIndexEntry {
  id: string
  file: string
  stem: string
  title: string
  publisher: string
  source: string
  sourceHost: string
  layout_affinity: string[]
  md_url: string
}

export function buildBrandsIndex(specs: Spec[], origin: string): BrandIndexEntry[] {
  return specs
    .filter((s) => s.data.section === 'brands')
    .sort((a, b) => a.data.file.localeCompare(b.data.file))
    .map((s) => {
      const stem = s.data.file.replace(/^[^/]+\//, '').replace(/\.md$/, '')
      let sourceHost = s.data.source
      try {
        sourceHost = new URL(s.data.source).hostname.replace(/^www\./, '')
      } catch {
        // keep original string
      }
      return {
        id: s.data.id,
        file: s.data.file,
        stem,
        title: s.data.title,
        publisher: s.data.publisher,
        source: s.data.source,
        sourceHost,
        layout_affinity: inferLayouts(s.data.file, s.data.title),
        md_url: `${origin}/md/${s.data.file}`,
      }
    })
}
