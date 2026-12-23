import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './styles/tokens.css'
import './styles/global.css'
import App from './App.tsx'
import { getRoute, initialRouteReady, routePath } from './router.ts'

const container = document.getElementById('root')!

initialRouteReady.then(() => {
  const app = (
    <StrictMode>
      <App />
    </StrictMode>
  )
  // Prerendered pages say which route they hold. Hydrate when that's the
  // route being opened; otherwise (dev server, or the SPA fallback serving
  // index.html for another URL) render from scratch.
  if (container.dataset.prerendered === routePath(getRoute())) {
    hydrateRoot(container, app)
  } else {
    container.replaceChildren()
    createRoot(container).render(app)
  }
})
