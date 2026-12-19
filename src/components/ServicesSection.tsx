import { Plus } from 'lucide-react'
import { services } from '../data/servicesData'
import { useQuote } from '../context/QuoteContext'
import { brl } from '../utils/format'
import { AnimatedContent, SplitText } from './motion'
import AnimatedList from './react-bits/AnimatedList'

const items = services.map(s => ({
  id: s.id,
  title: s.title,
  description: s.desc,
  meta: `a partir de ${brl(s.price)}`,
}))

export default function ServicesSection() {
  const { openQuote } = useQuote()
  return (
    <section
      id="servicos"
      className="mx-auto max-w-4xl px-5 pb-24 pt-28 md:px-10 md:pt-32"
      aria-labelledby="servicos-title"
    >
      <h2 id="servicos-title" className="text-4xl font-black md:text-5xl">
        <SplitText text="Serviços" />
      </h2>
      <AnimatedContent>
        <p className="mt-4 max-w-md text-black/70 dark:text-white/70">
          Escolha um serviço e você segue direto para o orçamento, já com ele
          marcado.
        </p>
      </AnimatedContent>
      <AnimatedList
        className="mt-10"
        ariaLabel="Serviços oferecidos"
        items={items}
        onItemSelect={item => openQuote(item.id)}
        renderAction={() => (
          <span
            aria-hidden
            className="grid h-9 w-9 place-items-center rounded-full border border-black/15 dark:border-white/20"
          >
            <Plus size={16} />
          </span>
        )}
      />
    </section>
  )
}
