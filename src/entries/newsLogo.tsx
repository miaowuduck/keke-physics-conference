import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../styles/fonts'
import '../styles/index.css'
import { NewsArticle } from '../views/NewsArticle'
import { logoNews } from '../content/news'

createRoot(document.getElementById('root') as HTMLElement).render(
  <StrictMode>
    <NewsArticle article={logoNews} />
  </StrictMode>,
)
