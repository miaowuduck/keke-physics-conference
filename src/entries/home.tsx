import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../styles/fonts'
import '../styles/index.css'
import { Home } from '../views/Home'

createRoot(document.getElementById('root') as HTMLElement).render(
  <StrictMode>
    <Home />
  </StrictMode>,
)
