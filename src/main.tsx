import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import CurriculumVitea from "./components/CurriculumVitea"


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CurriculumVitea/>
  </StrictMode>,
)
