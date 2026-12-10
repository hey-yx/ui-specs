import { getCollection } from 'astro:content'
import { buildBrandsIndex } from '../../lib/brands-index.ts'
import { promptOrigin } from '../../lib/url.ts'

export const prerender = true

export async function GET({ site }: { site: URL | undefined }) {
  const origin = promptOrigin(site)
  const specs = await getCollection('specs')
  const brands = buildBrandsIndex(specs, origin).map(({ stem: _stem, sourceHost: _host, ...rest }) => rest)

  return new Response(
    JSON.stringify(
      {
        count: brands.length,
        note: '全库 Brand 索引：一个项目只锁定 1 套 Brand（读取 md_url 获取 Token），并按产品动作从 /ai/layout-presets.json 选 1 套 Product Layout；layout_affinity 为常见搭配参考。',
        brands,
      },
      null,
      2,
    ),
    {
      headers: {
        'content-type': 'application/json; charset=utf-8',
      },
    },
  )
}
