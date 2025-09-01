import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import AppTracking from './components/AppTracking/AppTracking';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
 <AppTracking/>
  </StrictMode>,
)
