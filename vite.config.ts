import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    sourcemap: false,
    rollupOptions: {
      input: {
        main: 'index.html',
        schedule: 'schedule.html',
        news: 'news.html',
        newsArticle: 'news-2026-11-25.html',
        newsLogo: 'news-2026-11-26.html',
        newsAI: 'news-2026-11-28.html',
        newsLastCall: 'news-2026-12-01.html',
        newsLastDay: 'news-2026-12-04.html',
      },
    },
  },
})
