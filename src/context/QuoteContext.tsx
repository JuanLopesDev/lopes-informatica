import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  ReactNode,
} from 'react'

export type Page = 'home' | 'quote'

type QuoteState = {
  page: Page
  selected: string[]
  unknownProblem: boolean
  toggleService: (id: string) => void
  setUnknownProblem: (value: boolean) => void
  openQuote: (serviceId?: string) => void
  goHome: (anchor?: string) => void
}

const QUOTE_HASH = '#/orcamento'
const Ctx = createContext<QuoteState | null>(null)

export function useQuote() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useQuote precisa estar dentro de QuoteProvider')
  return ctx
}

const pageFromHash = (): Page =>
  window.location.hash === QUOTE_HASH ? 'quote' : 'home'

function scrollToHomeSection(target: string) {
  if (target === 'inicio') {
    window.scrollTo({ top: 0 })
    return
  }
  document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' })
}

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [page, setPage] = useState<Page>(pageFromHash)
  const [selected, setSelected] = useState<string[]>([])
  const [unknownProblem, setUnknown] = useState(false)
  const anchor = useRef<string | null>(null)

  const changePage = useCallback((next: Page) => {
    setPage(current => {
      if (current === next) return current
      const url =
        next === 'quote'
          ? QUOTE_HASH
          : window.location.pathname + window.location.search
      window.history.pushState({ page: next }, '', url)
      return next
    })
  }, [])

  // Botão voltar/avançar do navegador.
  useEffect(() => {
    const onPop = () => {
      anchor.current = null
      setPage(pageFromHash())
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  // Ao trocar de página: rola até a âncora pedida ou volta ao topo.
  useEffect(() => {
    const target = anchor.current
    anchor.current = null
    if (page === 'home' && target) {
      scrollToHomeSection(target)
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [page])

  const toggleService = useCallback((id: string) => {
    setUnknown(false)
    setSelected(s => (s.includes(id) ? s.filter(x => x !== id) : [...s, id]))
  }, [])

  // A opção de diagnóstico é exclusiva: limpa os serviços marcados.
  const setUnknownProblem = useCallback((value: boolean) => {
    if (value) setSelected([])
    setUnknown(value)
  }, [])

  const openQuote = useCallback(
    (serviceId?: string) => {
      if (serviceId) {
        setUnknown(false)
        setSelected(s => (s.includes(serviceId) ? s : [...s, serviceId]))
      }
      changePage('quote')
    },
    [changePage],
  )

  const goHome = useCallback(
    (target?: string) => {
      anchor.current = target ?? null
      if (page === 'home') {
        if (target) scrollToHomeSection(target)
        anchor.current = null
        return
      }
      changePage('home')
    },
    [page, changePage],
  )

  const value = useMemo(
    () => ({
      page,
      selected,
      unknownProblem,
      toggleService,
      setUnknownProblem,
      openQuote,
      goHome,
    }),
    [
      page,
      selected,
      unknownProblem,
      toggleService,
      setUnknownProblem,
      openQuote,
      goHome,
    ],
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
