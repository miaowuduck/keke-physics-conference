import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../styles/fonts'
import '../styles/index.css'
import { Schedule } from '../views/Schedule'

createRoot(document.getElementById('root') as HTMLElement).render(
  <StrictMode>
    <Schedule />
  </StrictMode>,
)
