import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { Logo } from './Logo'
import { BotaoWhatsApp } from './Contato'

const itens = [
  { to: '/', nome: 'Início' },
  { to: '/servicos', nome: 'Serviços' },
  { to: '/sobre', nome: 'Sobre' },
  { to: '/contato', nome: 'Contato' },
]

function BotaoTema() {
  const [tema, setTema] = useState<'dark' | 'light'>('light')
  useEffect(() => {
    let salvo: string | null = null
    try { salvo = localStorage.getItem('tema') } catch { /* navegação privada */ }
    const inicial = salvo ?? document.documentElement.dataset.theme
    if (inicial === 'light' || inicial === 'dark') {
      setTema(inicial)
      document.documentElement.dataset.theme = inicial
    }
  }, [])
  const alternar = () => {
    const novo = tema === 'dark' ? 'light' : 'dark'
    setTema(novo)
    document.documentElement.dataset.theme = novo
    try { localStorage.setItem('tema', novo) } catch { /* sem armazenamento */ }
  }
  return (
    <button type="button" className="icone-btn" onClick={alternar} aria-label={tema === 'dark' ? 'Usar tema claro' : 'Usar tema escuro'}>
      {tema === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  )
}

export function Cabecalho() {
  const [aberto, setAberto] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setAberto(false), [pathname])

  return (
    <header className="cabecalho" onKeyDown={(e) => e.key === 'Escape' && setAberto(false)}>
      <div className="caixa flex h-18 items-center justify-between gap-4">
        <Link to="/" aria-label="Lopes Informática, página inicial"><Logo /></Link>
        <nav aria-label="Principal" className="hidden items-center gap-8 md:flex">
          {itens.map((i) => <NavLink key={i.to} to={i.to} end={i.to === '/'} className="nav">{i.nome}</NavLink>)}
        </nav>
        <div className="flex items-center gap-2">
          <BotaoTema />
          <BotaoWhatsApp className="btn btn-primario max-lg:hidden!">Orçamento</BotaoWhatsApp>
          <button type="button" className="icone-btn md:hidden!" aria-expanded={aberto} aria-controls="menu" aria-label={aberto ? 'Fechar menu' : 'Abrir menu'} onClick={() => setAberto(!aberto)}>
            {aberto ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {aberto && (
        <nav id="menu" aria-label="Menu" className="caixa flex flex-col gap-1 border-t border-linha pb-4 md:hidden">
          {itens.map((i) => <NavLink key={i.to} to={i.to} end={i.to === '/'} className="nav py-3 text-lg">{i.nome}</NavLink>)}
        </nav>
      )}
    </header>
  )
}
