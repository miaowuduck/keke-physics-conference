import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/keke-physics-conference/',
  plugins: [react()],
  build: {
    sourcemap: false,
    rollupOptions: {
      input: {
        main: 'index.html',
        schedule: 'pages/schedule.html',
        news: 'pages/news.html',
        newsArticle: 'pages/news-2026-11-25.html',
        newsLogo: 'pages/news-2026-11-26.html',
        newsAI: 'pages/news-2026-11-28.html',
        newsLastCall: 'pages/news-2026-12-01.html',
        newsLastDay: 'pages/news-2026-12-04.html',
        newsRg: 'pages/news-2026-12-10.html',
        newsIon: 'pages/news-2026-12-11.html',
        newsPic: 'pages/news-2026-12-12.html',
      },
    },
  },
})
