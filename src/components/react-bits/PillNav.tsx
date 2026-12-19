import { useEffect, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'

export type PillNavItem = { id: string; label: string }

export type PillNavProps = {
  items: PillNavItem[]
  action: PillNavItem
  activeId: string
  onSelect: (id: string) => void
  logo: ReactNode
  themeControl: ReactNode
}

/**
 * PillNav (React Bits): barra em pílula com preenchimento animado no hover,
 * indicador ativo deslizante (layoutId) e menu mobile responsivo.
 */
export default function PillNav({
  items,
  action,
  activeId,
  onSelect,
  logo,
  themeControl,
}: PillNavProps) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const select = (id: string) => {
    setOpen(false)
    onSelect(id)
  }

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-3 md:px-10">
      <nav
        aria-label="Principal"
        className="relative mx-auto grid max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-4"
      >
        <div className="flex justify-self-start">{logo}</div>

        <div className="flex items-center gap-2 rounded-full border border-black/10 bg-white/85 p-1.5 backdrop-blur dark:border-white/15 dark:bg-graphite/85">
          <ul className="hidden items-center gap-1 lg:flex">
            {items.map(item => {
              const active = item.id === activeId
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={active ? 'page' : undefined}
                    onClick={e => {
                      e.preventDefault()
                      select(item.id)
                    }}
                    className="group relative block overflow-hidden whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium"
                  >
                    {/* preenchimento que sobe no hover */}
                    <span
                      aria-hidden
                      className="absolute inset-0 origin-bottom scale-y-0 rounded-full bg-brand transition-transform duration-300 ease-out group-hover:scale-y-100"
                    />
                    {active && (
                      <motion.span
                        layoutId="pillnav-indicator"
                        className="absolute inset-0 rounded-full bg-brand"
                        transition={{
                          type: 'spring',
                          stiffness: 400,
                          damping: 32,
                        }}
                      />
                    )}
                    <span
                      className={`relative transition-colors duration-200 group-hover:text-white ${
                        active ? 'text-white' : ''
                      }`}
                    >
                      {item.label}
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-1.5">
            {themeControl}
            <button
              type="button"
              onClick={() => setOpen(o => !o)}
              aria-expanded={open}
              aria-controls="pillnav-mobile"
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand text-white lg:hidden"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.ul
              id="pillnav-mobile"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-x-0 top-full mx-auto mt-2 w-56 origin-top rounded-3xl border border-black/10 bg-white/95 p-2 backdrop-blur dark:border-white/15 dark:bg-graphite/95 lg:hidden"
            >
              {items.map((item, i) => {
                const active = item.id === activeId
                return (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                  >
                    <button
                      type="button"
                      onClick={() => select(item.id)}
                      aria-current={active ? 'page' : undefined}
                      className={`w-full rounded-2xl px-4 py-3 text-left font-medium ${
                        active ? 'bg-brand text-white' : ''
                      }`}
                    >
                      {item.label}
                    </button>
                  </motion.li>
                )
              })}
            </motion.ul>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => select(action.id)}
          aria-current={activeId === action.id ? 'page' : undefined}
          className="justify-self-end whitespace-nowrap rounded-full bg-brand px-3 py-2.5 text-xs font-bold text-white transition-colors hover:bg-blue-700 sm:px-5 sm:text-sm"
        >
          {action.label}
        </button>
      </nav>
    </header>
  )
}
