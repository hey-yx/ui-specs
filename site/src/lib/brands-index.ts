import type { CollectionEntry } from 'astro:content'
import { LAYOUT_PRESETS } from '../data/layout-presets.ts'

export type Spec = CollectionEntry<'specs'>

export const LAYOUT_LABELS: Record<string, string> = Object.fromEntries(
  LAYOUT_PRESETS.map((p) => [p.id, p.shortName]),
)

const AFFINITY_RULES: Array<{ test: RegExp; layouts: string[] }> = [
  {
    test: /goofish/i,
    layouts: ['product--marketplace-feed-grid', 'product--commerce-detail-stage', 'product--faceted-search-grid', 'product--profile-showcase-hub'],
  },
  {
    test: /pinterest/i,
    layouts: ['product--marketplace-feed-grid', 'product--faceted-search-grid'],
  },
  {
    test: /shopify/i,
    layouts: ['product--marketplace-feed-grid', 'product--commerce-detail-stage', 'product--pricing-matrix'],
  },
  {
    test: /telegram/i,
    layouts: ['product--centered-release-stage', 'product--three-column-triage'],
  },
  {
    test: /umami|clickhouse|sentry|grafana|datadog|binance|coinbase|stripe|revolut|wise/i,
    layouts: ['product--cockpit-dashboard', 'product--single-task-form-receipt', 'product--pricing-matrix'],
  },
  {
    test: /linear|notion|superhuman|raycast|cursor|opencode|warp|slack|intercom|airtable/i,
    layouts: ['product--three-column-triage', 'product--dual-pane-split-stage', 'product--pricing-matrix'],
  },
  {
    test: /claude|ollama|cohere|mistral|together|replicate|minimax|x\.ai|runwayml|lovable|typeless/i,
    layouts: ['product--single-focal-prompt', 'product--full-bleed-band-editorial', 'product--docs-portal', 'product--pricing-matrix'],
  },
  {
    test: /figma|miro|framer|webflow|family/i,
    layouts: ['product--spatial-infinite-canvas', 'product--bottom-dock-workbench'],
  },
  {
    test: /etax\.chinatax/i,
    layouts: ['product--gov-service-hall', 'product--single-task-form-receipt'],
  },
  {
    test: /gov\.cn|edu\.cn|chinatax|dzyz|estudy/i,
    layouts: ['product--single-task-form-receipt'],
  },
  {
    test: /kuaidaili/i,
    layouts: ['product--cloud-console-workspace', 'product--pricing-matrix', 'product--cockpit-dashboard', 'product--docs-portal'],
  },
  {
    test: /workbuddy-manager/i,
    layouts: ['product--cockpit-dashboard', 'product--cloud-console-workspace', 'product--three-column-triage'],
  },
  {
    test: /workbuddy/i,
    layouts: ['product--agent-task-workspace', 'product--cloud-console-workspace', 'product--pricing-matrix', 'product--docs-portal'],
  },
  {
    test: /ibm|sap|oracle|hashicorp|mongodb|supabase|expo|resend|mintlify|sanity/i,
    layouts: ['product--docs-portal', 'product--three-column-triage', 'product--cockpit-dashboard', 'product--pricing-matrix'],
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
