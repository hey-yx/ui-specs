/**
 * 项目选型方案的主题系统截图：设计地图弹窗顶部展示，先看到基准规范长什么样，再看选点与文章。
 *
 * 图存 site/public/img/select/<项目点 id>.png（1280×800 视口、2 倍像素截，缩到 1600 宽）。
 * 只收官方站截图；caption 写截的是哪一页，source 给原页地址，换图只换文件。
 * 没收录的点不显示图，弹窗照旧。
 */
import { withBase } from '../lib/url'

export interface SelectShot {
  src: string
  caption: string
  source: string
}

export const SELECT_SHOTS: Record<string, SelectShot> = {
  'project-umami': {
    src: withBase('/img/select/project-umami.png'),
    caption: 'Umami 官方首页与无边框指标控制台实测',
    source: 'https://umami.is/',
  },
  'project-linear-dark': {
    src: withBase('/img/select/project-linear-dark.png'),
    caption: 'Linear 官方暗色工作台实测',
    source: 'https://linear.app/',
  },
  'project-vercel-mono': {
    src: withBase('/img/select/project-vercel-mono.png'),
    caption: 'Vercel 官方黑白几何官网实测',
    source: 'https://vercel.com/',
  },
  'project-carbon': {
    src: withBase('/img/select/project-carbon.png'),
    caption: 'Carbon 色彩页概览',
    source: 'https://carbondesignsystem.com/elements/color/overview/',
  },
}
