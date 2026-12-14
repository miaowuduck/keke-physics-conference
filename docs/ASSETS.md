# 素材与许可

## 字体

均通过 npm 安装、由 Vite 打包，不从字体 CDN 加载。

| 包 | 字体 | 许可 | npm |
| --- | --- | --- | --- |
| `@fontsource-variable/anybody` | Anybody Variable（wght + wdth） | OFL-1.1 | https://www.npmjs.com/package/@fontsource-variable/anybody |
| `@fontsource-variable/inter` | Inter Variable | OFL-1.1 | https://www.npmjs.com/package/@fontsource-variable/inter |
| `@fontsource/jetbrains-mono` | JetBrains Mono 400 / 700 | OFL-1.1 | https://www.npmjs.com/package/@fontsource/jetbrains-mono |

中文使用系统字体栈：`PingFang SC`、`Microsoft YaHei`、`Noto Sans SC`，不额外打包 CJK 字体。

## 图标

`lucide-react` — ISC License — https://www.npmjs.com/package/lucide-react

## 图像

- **无照片、无位图人物。**
- 讲者图案：`src/components/Portrait.tsx` 依姓名与研究方向生成抽象 SVG（量子轨道、天体、光子、晶格、交叉五类母题），同一姓名永远生成同一构图；三层元素随鼠标位置产生视差，不做点击或悬停旋转。不加载任何位图。
- 星野：`src/components/Starfield.tsx` 用确定性随机数生成。
- 场地：`src/components/CampusMap.tsx` 以原生 SVG 绘制东区校园示意图（取自 VibeFather 原版地图的平涂街区、45° 排线、道路绘制动画、金色定位针、指北针与比例尺）。几何来自 `data/guangbiao/` 的上海交大校园地图数据（建筑、运动场、道路、水系、绿地），由 `scripts/generate-campus-map.py` 投影简化后写入 `src/content/campusMapData.ts`；地图标注“非比例尺”，同时保留高德 / 百度 / 交大校园地图的真实链接。
- favicon：`public/favicon.svg` 手写 SVG，取自主徽记的星芒、裂痕与金环。
- 主徽记：`public/images/logo_mark.svg`，由 `code_artifact.html` 的金属烤漆徽章扁平化而来，配色对齐站点夜蓝 / 金 / 骨白。站内通过 `src/components/LogoMark.tsx` 内联渲染，并复用其开场与退场动效。
- 第二届徽记：`public/images/logo_2026-128/192.{avif,webp,png}`，由原 `logo_main.svg` 光栅化并压缩，用于 2026 往届卡片 64px 位置；原 SVG 保留作历史存档，页面不再加载。

## 新闻图片

`public/images/news/` 下为新闻页素材：

- AI 生成的编辑插画：`hero`、`four-directions`、`stage-talk`、`registration`、`venue-night`、`poster`。统一深海军蓝 / 金 / 骨白配色，图注均标注“插画：致远物理咯咯”。
- 主办方资料照片：`2025-group.jpg`（2025 年第二届现场合影），图注标注“照片：主办方提供”。
- 徽章报道物料：`logo-hero`、`logo-detail`、`logo-badge`、`logo-ticket`、`logo-poster` 均由 `.shots/logo_scenes.html` 用真实 `logo_mark.svg` 合成后截图，不是 AI 生图；白模拆解图由 `src/components/LogoAnatomy.tsx` 直接以 SVG 绘制。图注标注“视觉：致远物理咯咯设计组”与“工艺示意 / 物料示意”。
- AI-Newton 报道素材：`ai-hero`、`ai-concept` 为公众号原文的吉祥物 AI 插画，由 `微信公众号/05_AI-Newton/assets/images` 导出，图注标注“插画：致远物理咯咯设计组”。
- AI-Newton 数据图（窄峰、轨道、五条力律、MDL、ζ 零点、验证器）不再上传图片，改由 `src/components/AiFigures.tsx` 以原生 SVG 绘制，带入场动画与可点击/可切换的交互控件，减少网页流量；图注标注“图表：致远物理咯咯”。
- 机器学习 × 重整化报道：4 张吉祥物插画 `rg-hero`、`rg-forward`、`rg-inverse`、`rg-bridge` 来自公众号《KEKE RESEARCH NOTES / N°03》，提供 640 / 960 / 1240 三档 AVIF、WebP 与 JPEG 回退（AVIF 15–67 KB）。原稿中的 8 张 matplotlib 数据图**全部不上传**，改由 `src/components/RgFigures.tsx` 以原生 SVG / HTML 重绘，并加入滑动条、开关、点击等交互；块自旋演示的 64² 起始自旋场以 1 bit/格点的 base64 位图放在 `src/content/rgBlockspinData.ts`，约 1.8 KB，替代原 66 KB 的 PNG。图注标注“图表：致远物理咯咯”或“数值演示”。
- 离子阱报道（N°04）：首图 `ion-hero` 为原创插画；`ion-photo-niff2020`、`ion-photo-chips-coin`、`ion-photo-17m-coil` 与 `ion-paper-fig1/3/5` 为论文原图或实物照片，图注均标注作者、期刊与图号。原稿中的 6 张 matplotlib 示意图**不上传**，改由 `src/components/IonFigures.tsx` 以原生 SVG 重绘为可交互图表（五级尺度、阱截面、能级与读出、2016–2026 时间线、Mølmer–Sørensen 相空间、单片集成路线），图注标注“图表：致远物理咯咯”。
- 无光刻光子芯片报道（N°05）：首图 `pic-hero` 为原创插画；`pic-paper-fig1-workflow`、`fig2-tasks`、`fig3c-broadband`、`fig4-wdm`、`fig5-device`、`fig10-model`、`fig15-insitu` 为论文原图，图注标注 Zhao、Stein 等与图号。原稿中的 3 张 matplotlib 示意图改由 `src/components/PicFigures.tsx` 重绘为三条路线对比、光导分压机制与指标演进三张交互图。
- 徽章报道旧稿：`public/designs/old-atomic-chick.html` 与 `public/designs/old-starlight-hatch.html` 为两个未采用方案的原始动效文件，通过 `?embed=1` 以 iframe 直接嵌入报道（只保留画布并自动播放一次；为深色版面改用 `#1C2449` 底色与浅钢蓝线条）。前者用本地编译的 Tailwind 样式替换了 CDN，二者均无外部字体或脚本依赖，整页标记 `noindex`。
- 压缩策略：每张图提供 AVIF / WebP / JPEG 三套格式与 640 / 960 / 原图宽（584–1140）多尺寸（竖版海报为 360 / 720），通过原生 `<picture>` + `srcset` 按视口与 DPR 加载；AVIF 单张 9–153 KB。两篇新报道整页图片在桌面端约 170–340 KB，手机端约 80–190 KB。非首屏图片使用 `loading="lazy"`。

## 模板

页面版式与动效基于 VibeFather 的 **Design Conference Website** 模板：

- https://vibefather.ai/t/design-conference-website
- CC BY-NC 4.0（非商业使用，需保留署名）
- 页脚保留 “Template by VibeFather” 链接

本网站是上海交通大学学生社区的非商业活动站点。
