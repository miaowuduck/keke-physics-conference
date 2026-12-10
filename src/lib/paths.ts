const rawBase = import.meta.env.BASE_URL

/** 站点部署根路径，始终以斜杠结尾。 */
export const BASE = rawBase.endsWith('/') ? rawBase : `${rawBase}/`

/** 把站点根相对路径（如 `pages/news.html`）解析为可用的绝对路径。 */
export const link = (path: string) => `${BASE}${path.replace(/^\.?\//, '')}`
