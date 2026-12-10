import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../styles/fonts'
import '../styles/index.css'
import { NewsArticle } from '../views/NewsArticle'
import { registrationNews } from '../content/news'

createRoot(document.getElementById('root') as HTMLElement).render(
  <StrictMode>
    <NewsArticle article={registrationNews} />
  </StrictMode>,
)
