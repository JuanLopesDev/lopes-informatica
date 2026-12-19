import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'
import { faq } from '../data/servicesData'
import { AnimatedContent, SplitText } from './motion'

export default function FaqSection() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="duvidas" className="mx-auto max-w-3xl px-5 py-24 md:px-10">
      <h2 className="text-3xl font-black md:text-5xl">
        <SplitText text="Dúvidas frequentes" />
      </h2>
      <AnimatedContent className="mt-8 divide-y divide-black/10 border-y border-black/10 dark:divide-white/10 dark:border-white/10">
        {faq.map((q, i) => {
          const isOpen = open === i
          return (
            <div key={q.q}>
              <h3>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  className="flex w-full items-center justify-between gap-4 py-4 text-left font-bold"
                >
                  {q.q}
                  {isOpen ? (
                    <Minus size={18} className="shrink-0 text-brand" />
                  ) : (
                    <Plus size={18} className="shrink-0" />
                  )}
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`faq-${i}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <p className="pb-4 text-sm text-black/70 dark:text-white/70">
                      {q.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </AnimatedContent>
    </section>
  )
}
