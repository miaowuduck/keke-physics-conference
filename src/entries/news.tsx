import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../styles/fonts'
import '../styles/index.css'
import { News } from '../views/News'

createRoot(document.getElementById('root') as HTMLElement).render(
  <StrictMode>
    <News />
  </StrictMode>,
)
