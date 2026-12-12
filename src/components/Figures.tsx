import type {
  AiFigureName,
  IonFigureName,
  PicFigureName,
  RgFigureName,
} from '../content/news'
import { AiFigure } from './AiFigures'
import { IonFigure } from './IonFigures'
import { PicFigure } from './PicFigures'
import { RgFigure } from './RgFigures'

export type ArticleFigureName =
  | AiFigureName
  | RgFigureName
  | IonFigureName
  | PicFigureName

/** 文章正文里的内联图表：全部为原生 SVG / HTML，不加载位图。 */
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
    case 'ion-scale':
    case 'ion-trap':
    case 'ion-levels':
    case 'ion-timeline':
    case 'ion-ms':
    case 'ion-roadmap':
      return <IonFigure name={name} title={title} />
    case 'pic-routes':
    case 'pic-mechanism':
    case 'pic-roadmap':
      return <PicFigure name={name} title={title} />
    default:
      return <AiFigure name={name} title={title} />
  }
}
