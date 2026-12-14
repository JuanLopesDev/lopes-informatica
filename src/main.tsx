import { StrictMode, useEffect } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter, MemoryRouter, useLocation, useNavigate } from 'react-router'
import App from './App'
import '@fontsource-variable/instrument-sans/index.css'
import './styles/index.css'

// Demonstração em arquivo único: o endereço usa apenas #nome.
const paraHash = (p: string) => (p === '/' ? 'inicio' : p.split('/').pop()!)
const doHash = async () => {
  const { rotas } = await import('./data/seo')
  const h = location.hash.slice(1)
  return rotas.find((r) => paraHash(r) === h) ?? '/'
}

function SincronizaHash() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  useEffect(() => {
    if (location.hash.slice(1) !== paraHash(pathname)) location.hash = paraHash(pathname)
  }, [pathname])
  useEffect(() => {
    const ouvir = () => doHash().then((r) => navigate(r))
    window.addEventListener('hashchange', ouvir)
    return () => window.removeEventListener('hashchange', ouvir)
  }, [navigate])
  return null
}

const raiz = document.getElementById('root')!

if (__SINGLE_FILE__) {
  doHash().then((inicial) =>
    createRoot(raiz).render(
      <StrictMode>
        <MemoryRouter initialEntries={[inicial]}>
          <SincronizaHash />
          <App />
        </MemoryRouter>
      </StrictMode>,
    ),
  )
} else {
  const arvore = <StrictMode><BrowserRouter basename={import.meta.env.BASE_URL}><App /></BrowserRouter></StrictMode>
  if (raiz.firstElementChild) hydrateRoot(raiz, arvore)
  else createRoot(raiz).render(arvore)
}
