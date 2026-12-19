import { steps } from '../data/servicesData'
import { AnimatedContent, SplitText } from './motion'
export default function HowItWorksSection() {
  return (
    <section id="como-funciona" className="bg-ink text-ice dark:bg-graphite">
      <div className="px-5 md:px-10 py-24 max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-black">
          <SplitText text="Como funciona" />
        </h2>
        <ol className="mt-12 grid gap-10 md:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.t} className="list-none">
              <AnimatedContent
                delay={i * 0.06}
                className="border-t-2 border-brand pt-5"
              >
                <span className="font-display text-5xl font-black text-brand">
                  {i + 1}
                </span>
                <h3 className="mt-2 text-xl font-bold">{s.t}</h3>
                <p className="mt-2 text-sm text-white/65">{s.d}</p>
              </AnimatedContent>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
