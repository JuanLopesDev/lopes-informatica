import { useQuote } from '../context/QuoteContext'
import { AnimatedContent, SplitText } from './motion'

export default function HeroSection() {
  const { openQuote } = useQuote()
  return (
    <section
      id="inicio"
      className="mx-auto max-w-6xl px-5 pb-20 pt-28 text-center md:px-10 md:pb-28"
    >
      <SplitText
        tag="h1"
        text="Seu computador, explicado antes de mexer."
        className="mx-auto max-w-3xl text-5xl font-black leading-[1.02] md:text-7xl"
        textAlign="center"
        trigger="load"
      />
      <AnimatedContent trigger="mount" delay={0.12}>
        <p className="mx-auto mt-7 max-w-xl text-xl leading-relaxed text-black/70 dark:text-white/70 md:text-2xl">
          Manutenção e montagem de computadores, instalação de impressoras e
          atendimento em Volta Redonda e Barra Mansa.
        </p>
        <button
          type="button"
          onClick={() => openQuote()}
          className="quote-button-pulse mt-7 inline-flex justify-center rounded-full bg-brand px-7 py-3.5 font-bold text-white"
        >
          <SplitText text="Pedir orçamento" textAlign="center" trigger="load" />
        </button>
      </AnimatedContent>
    </section>
  )
}
