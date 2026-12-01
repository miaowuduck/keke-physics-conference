# 咯咯物理奇妙夜 2027 · Keke Physics Night

第三届「咯咯物理奇妙夜」官方网站。中文为主，保留 2024 与 2026 两届完整议程。

- 活动时间：待定（以组委会通知为准）
- 地点：待定（以组委会通知为准）
- 线上：待定（会议方式与会议号会前公布）
- 报名：<https://v.wjx.cn/vm/Y0QyiiI.aspx>（截止 2026-12-04 20:00）

## 技术栈

- Vite 5 + React 18 + TypeScript
- Tailwind CSS 3.4
- Motion（页面动效）、lucide-react（图标）
- Fontsource 自托管字体（Anybody / Inter / JetBrains Mono）
- 无后端、无数据库、无第三方 API

## 开发

```bash
npm install
npm run dev      # http://localhost:5173/
npm run build    # 类型检查 + 输出 dist/
npm run preview  # 预览生产构建
```

多页入口：

- `/index.html` — 首页
- `/schedule.html` — 三年议程（2027 / 2026 / 2024）
- `/news.html` — 新闻与动态
- `/news-2026-11-25.html` — 新闻详情（报名启动预热）
- `/news-2026-11-26.html` — 新闻详情（第三届徽章发布）
- `/news-2026-11-28.html` — 新闻详情（活动预热：AI 会取代物理学家吗？）
- `/news-2026-12-01.html` — 新闻详情（最后召集：报名 12 月 4 日 20:00 截止）

## 改内容

**所有文案、日期、议程、讲者、报名方式都集中在 `src/content.ts`。**

常见修改：

- **改活动日期**：改 `site.dateISO` 与 `site.dateLabel` / `site.dateLong`。首页倒计时、JSON-LD、日历下载都会跟着变。
- **报名问卷**：`site.registrationUrl` 已设为 <https://v.wjx.cn/vm/Y0QyiiI.aspx>；截止时间在 `site.registrationDeadlineISO`（2026-12-04 20:00）。留空时会回退到邮件报名弹窗。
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

`vite.config.ts` 使用 `base: './'`，因此子路径部署和本地 `file://` 预览都不会丢资源。

旧链接（`/past-events/`、`/agenda/`、`/contact/`、`/organizers/`、`/zh/…`）通过 `public/` 下的轻量跳转页保留。

## 待确认 / 占位

- 2027 腾讯会议号与密码
- **新闻**：内容集中在 `src/news.ts`。每条新闻需要：一篇独立 HTML 入口（或复用现有入口）、在 `newsArticles` 中登记、并在 `vite.config.ts` 的 `rollupOptions.input` 里加入对应 HTML。
- **新闻图片**：`public/images/news/` 使用 AVIF / WebP / JPEG 三套格式与多尺寸 `srcset`，并优先加载首屏图；新增图片请一并生成压缩版本。
- 2027 议程与讲者
- 公众号二维码、照片直播链接（原素材未存档）

## 目录

```
index.html / schedule.html / news*.html   页面入口
src/content.ts                  会议内容与数据
src/news.ts                     新闻内容与图片数据
src/pages/Home.tsx              首页
src/pages/Schedule.tsx          议程页
src/pages/News.tsx              新闻列表
src/pages/NewsArticle.tsx       新闻详情
src/components/                 导航、标题、星野、问题流星、倒计时、讲者、场地卡、报名、FAQ…
src/styles.css                  配色、字体、组件类、动效
public/                         favicon、logo、重定向页、robots、sitemap
```

## 设计

基于 VibeFather `design-conference-website`（CC BY-NC 4.0），保留其瑞士海报版式与光标驱动的可变字重标题，改为原 logo 的夜空金蓝配色。页脚保留 “Template by VibeFather” 署名。

字体与素材许可见 [ASSETS.md](./ASSETS.md)。
