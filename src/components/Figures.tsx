import type { AiFigureName, RgFigureName } from '../content/news'
import { AiFigure } from './AiFigures'
import { RgFigure } from './RgFigures'

export type ArticleFigureName = AiFigureName | RgFigureName

/** 文章正文里的内联图表：AI-Newton 报道用 AiFigure，机器学习重整化报道用 RgFigure。 */
export function ArticleFigure({
  name,
  title,
}: {
  name: ArticleFigureName
  title: string
}) {
  switch (name) {
    case 'rg-landscape':
    case 'rg-gauge':
    case 'rg-blockspin':
    case 'rg-percolation':
    case 'rg-cascade':
    case 'rg-csd':
    case 'rg-rino':
    case 'rg-nngp':
      return <RgFigure name={name} title={title} />
    default:
      return <AiFigure name={name} title={title} />
  }
}
