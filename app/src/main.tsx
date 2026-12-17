import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ReactLenis } from 'lenis/react'
import App from './App.tsx'
import './index.css'
import './styles/tokens.css'
import './styles/portfolio.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ReactLenis
      root
      options={{
        anchors: true,
        duration: 1.1,
        smoothWheel: true,
        autoRaf: true,
      }}
    >
      <App />
    </ReactLenis>
  </StrictMode>,
)
