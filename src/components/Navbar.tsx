import { useEffect, useState } from 'react'
import { Menu, MessageCircle, Moon, Sun, X } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { useQuote } from '../context/QuoteContext'

const links = [
  { id: 'inicio', label: 'Início' },
  { id: 'servicos', label: 'Serviços' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'contato', label: 'Contato' },
]

export default function Navbar() {
  const { theme, toggle } = useTheme()
  const { page, openQuote, goHome } = useQuote()
  const [open, setOpen] = useState(false)
  const [section, setSection] = useState('inicio')

  useEffect(() => {
    if (page !== 'home') return
    const update = () => {
      const visible = links.filter(({ id }) => {
        const element = document.getElementById(id)
        return element && element.getBoundingClientRect().top <= 120
      })
      const current = visible[visible.length - 1]
      setSection(current?.id ?? 'inicio')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [page])

  useEffect(() => {
    if (!open) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [open])

  const navigate = (id: string) => {
    setOpen(false)
    goHome(id)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200 bg-white/95 text-slate-900 backdrop-blur dark:border-white/10 dark:bg-ink/95 dark:text-white">
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between gap-4 px-5 md:px-10">
        <button type="button" onClick={() => navigate('inicio')} aria-label="Lopes Informática, ir para o início" className="flex shrink-0 items-center gap-3 text-left">
          <span className="relative block aspect-[8/3] w-16 overflow-hidden sm:w-[5.5rem]">
            <img src={`${import.meta.env.BASE_URL}assets/lopes-logo-transparente.png`} alt="" width={2172} height={724} className="absolute -left-[9%] top-0 h-auto w-[118%] max-w-none -translate-y-[2.5%] dark:hue-rotate-180 dark:invert" />
          </span>
        </button>

        <nav aria-label="Principal" className="hidden items-center gap-8 md:flex">
          {links.map(link => (
            <button key={link.id} type="button" onClick={() => navigate(link.id)} aria-current={page === 'home' && section === link.id ? 'page' : undefined} className={`text-sm transition-colors hover:text-brand ${page === 'home' && section === link.id ? 'font-bold text-slate-900 dark:text-white' : 'text-slate-500 dark:text-white/65'}`}>
              {link.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button type="button" onClick={toggle} aria-label={theme === 'dark' ? 'Usar tema claro' : 'Usar tema escuro'} className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 transition-colors hover:bg-slate-100 dark:border-white/15 dark:hover:bg-white/10">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button type="button" onClick={() => { setOpen(false); openQuote() }} className="hidden items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand dark:bg-brand dark:hover:bg-blue-700 sm:inline-flex">
            <MessageCircle size={18} aria-hidden="true" /> Orçamento
          </button>
          <button type="button" onClick={() => setOpen(value => !value)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? 'Fechar menu' : 'Abrir menu'} className="grid h-10 w-10 place-items-center rounded-full bg-brand text-white md:hidden">
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Menu" className="border-t border-slate-200 bg-white px-5 pb-4 pt-2 dark:border-white/10 dark:bg-ink md:hidden">
          {links.map(link => (
            <button key={link.id} type="button" onClick={() => navigate(link.id)} className="block w-full rounded-xl px-3 py-3 text-left text-sm font-medium hover:bg-slate-100 dark:hover:bg-white/10">{link.label}</button>
          ))}
          <button type="button" onClick={() => { setOpen(false); openQuote() }} className="mt-2 w-full rounded-full bg-slate-900 px-4 py-3 text-sm font-bold text-white dark:bg-brand">Pedir orçamento</button>
        </nav>
      )}
    </header>
  )
}
