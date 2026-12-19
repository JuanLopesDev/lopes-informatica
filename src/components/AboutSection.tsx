import { AnimatedContent, SplitText } from './motion'
export default function AboutSection() {
  return (
    <section
      id="sobre"
      className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-24 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-14 md:px-10"
    >
      <AnimatedContent>
        <img
          src={`${import.meta.env.BASE_URL}assets/specialist-cutout.webp`}
          alt="Juan Lopes, técnico da Lopes Informática"
          width={1086}
          height={1448}
          loading="lazy"
          decoding="async"
          className="mx-auto h-auto w-full max-w-[22rem] md:max-w-[26rem]"
        />
      </AnimatedContent>
      <AnimatedContent delay={0.1}>
        <h2 className="text-4xl font-black md:text-5xl">
          <SplitText text="Explicar antes de mexer" />
        </h2>
        <p className="mt-6 text-black/70 dark:text-white/70">
          A Lopes Informática nasceu no Retiro, em Volta Redonda. A regra é
          simples: você entende o problema, aprova o orçamento e só então o
          equipamento é aberto.
        </p>
        <p className="mt-4 text-black/70 dark:text-white/70">
          Juan Lopes tem mais de 2 anos de experiência com TI e foi técnico de
          laboratório de informática do UGB, responsável por todos os
          laboratórios da instituição. Hoje atende Volta Redonda e Barra Mansa.
        </p>
      </AnimatedContent>
    </section>
  )
}
