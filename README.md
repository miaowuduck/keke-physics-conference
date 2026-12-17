# 咯咯物理奇妙夜 2027 · Keke Physics Night

第三届「咯咯物理奇妙夜」官方网站。中文为主，保留 2024 与 2026 两届完整议程。

- 活动时间：2026 年 12 月 19 日（周六）17:00–24:00
- 地点：致远学院 204 ClassIn 全球教室（上海交通大学闵行校区 · 老校园地图中的光彪楼）
- 线上：腾讯会议 232-844-392（限 50 人），密码 123456
- 参会：无需报名，欢迎直接 walk in；报告申报发送邮件至 <phyconf@163.com>，主题注明“报告申报 - 姓名”

## 技术栈

- Vite 5 + React 18 + TypeScript
- Tailwind CSS 3.4
- Motion（页面动效）、lucide-react（图标）
- Fontsource 自托管字体（Anybody / Inter / JetBrains Mono）
- 无后端、无数据库、无第三方 API

## 开发

```bash
npm install
npm run dev      # http://localhost:5173/keke-physics-conference/
npm run build    # 类型检查 + 输出 dist/
npm run preview  # 预览生产构建
```

多页入口：

- `/index.html` — 首页
- `/pages/schedule.html` — 三年议程（2027 / 2026 / 2024）
- `/pages/news.html` — 新闻与动态
- `/pages/news-2026-11-25.html` — 新闻详情（活动启动预热）
- `/pages/news-2026-11-26.html` — 新闻详情（第三届徽章发布）
- `/pages/news-2026-11-28.html` — 新闻详情（活动预热：AI 会取代物理学家吗？）
- `/pages/news-2026-12-01.html` — 新闻详情（无需报名：欢迎直接 walk in）
- `/pages/news-2026-12-04.html` — 新闻详情（参会提醒：无需报名，直接 walk in）
- `/pages/news-2026-12-10.html` — 新闻详情（活动预热：机器学习可以用来做重整化吗？）
- `/pages/news-2026-12-11.html` — 新闻详情（活动预热：把激光器搬到离子旁边）
- `/pages/news-2026-12-12.html` — 新闻详情（活动预热：不用光刻机，用光“画”出光子芯片）

## 改内容

**所有文案、日期、议程、讲者、报名方式都集中在 `src/content/site.ts`。**

常见修改：

- **改活动日期**：改 `site.dateISO` / `site.dateEndISO` 与 `site.dateLabel` / `site.dateLong`。首页倒计时、JSON-LD、日历下载都会跟着变。
- **改地点**：改 `site.venue` / `site.address`、`venue`（会场名、入校路线、地图链接）与 `editions` 中 2027 的 `venue`。校园地图在 `src/components/CampusMap.tsx`。
- **改校园地图**：几何数据在 `data/guangbiao/`（建筑、运动场、道路、水系、绿地、POI，来自上海交大校园地图）。改动后运行 `python scripts/generate-campus-map.py` 重新生成 `src/content/campusMapData.ts`。
- **参会方式**：无需报名，欢迎直接 walk in；`site.registrationUrl` 指向首页参会区（`#attend`），报告申报通过邮件 `phyconf@163.com`（主题“报告申报 - 姓名”）。文案集中在 `attend`、`tiers` 与 `faq`。
- **公布腾讯会议号**：改 `site.online`，以及 `editions` 中 2027 的 `online`。
- **上线 2027 议程**：往 `editions` 里 2027 的 `sessions` 数组添加场次，`status` 改为 `past`（或保留 upcoming），议程页会自动出现年份 tab 内容。
- **换讲者**：改 `speakers`；头像由姓名 + 议题生成，不需要图片。
- **今夜的问题**：改 `questions`；首页会随机抽取问题作为流星划过夜空，飞行中逐字破碎。
- **改报名卡 / FAQ**：改 `tiers`、`attend`、`faq`。

### 新增一场报告

```ts
{
  id: '2027-01',
  start: '19:00',
  end: '19:30',
  kind: 'talk',            // talk | opening | break | discussion
  topic: 'quantum',        // quantum | astro | photonics | condensed | cross
  titleZh: '中文题目',
  titleEn: 'English title',
  speaker: '讲者姓名',
}
```

## 部署

推送到 `main` 后，GitHub Actions（`.github/workflows/deploy.yml`）会构建 `dist/` 并部署到 GitHub Pages。

首次部署前，在仓库 **Settings → Pages → Build and deployment** 把 Source 设为 **GitHub Actions**。

站点地址：<https://miaowuduck.github.io/keke-physics-conference/>

`vite.config.ts` 使用 `base: '/keke-physics-conference/'`，与项目站点子路径一致。若更换仓库名或绑定自定义域名，需要同步修改 `base` 与 `src/content/site.ts` 中的 `siteUrl`。

旧链接（`/past-events/`、`/agenda/`、`/contact/`、`/organizers/`、`/zh/…`）通过 `public/` 下的轻量跳转页保留。

## 待确认 / 占位

- **新闻**：内容集中在 `src/content/news.ts`。每条新闻需要：一篇独立 HTML 入口（放在 `pages/`）、在 `newsArticles` 中登记、并在 `vite.config.ts` 的 `rollupOptions.input` 里加入对应 HTML。
- **新闻图片**：`public/images/news/` 使用 AVIF / WebP / JPEG 三套格式与多尺寸 `srcset`，并优先加载首屏图；新增图片请一并生成压缩版本。
- **交互图**：`svg` 区块由 `src/components/Figures.tsx` 的 `ArticleFigure` 调度到 `AiFigures` / `RgFigures` / `IonFigures` / `PicFigures`，全部为原生 SVG + React 控件，不加载位图；正文内可一键放大。
- 2027 议程与讲者
- 公众号二维码、照片直播链接（原素材未存档）

## 目录

```
index.html                      首页入口（GitHub Pages 根路径要求）

pages/                          次级页面入口（Vite 多页 HTML）
  schedule.html                 三年议程
  news.html                     新闻列表
  news-2026-*.html              新闻详情

src/
  entries/                      各页面的 React 挂载入口
  views/                        页面组件（Home / Schedule / News / NewsArticle）
  components/                   导航、标题、星野、问题流星、倒计时、讲者、场地卡、报名、FAQ…
  content/
    site.ts                     会议内容与所有站点文案
    news.ts                     新闻内容与图片数据
    campusMapData.ts            校园地图几何（由脚本生成）
  lib/                          路径、格式化、hooks 等工具
  styles/
    index.css                   配色、字体、组件类、动效
    fonts.ts                    字体导入

data/                           校园地图原始 GeoJSON / SHP
scripts/
  generate-campus-map.py        投影、简化地图并生成 campusMapData.ts

docs/                           项目文档（内容存档、素材许可）
public/                         favicon、logo、图片、旧链接跳转页、robots、sitemap
```

### 路径与部署

`vite.config.ts` 的 `base` 为 `/keke-physics-conference/`，与 GitHub Pages 项目站点一致。页面内所有站内链接统一用 `src/lib/paths.ts` 的 `link()` 生成，因此页面可以放在任意子目录而不受相对路径影响。

## 设计

基于 VibeFather `design-conference-website`（CC BY-NC 4.0），保留其瑞士海报版式与光标驱动的可变字重标题，改为原 logo 的夜空金蓝配色。页脚保留 “Template by VibeFather” 署名。

字体与素材许可见 [docs/ASSETS.md](./docs/ASSETS.md)。
