import type { ReactNode } from 'react'

export function Secao({ titulo, texto, children, className = '' }: { titulo: string; texto?: string; children: ReactNode; className?: string }) {
  return (
    <section className={`secao ${className}`}>
      <div className="caixa">
        <div className="mb-12 max-w-2xl">
          <h2 className="titulo-secao">{titulo}</h2>
          {texto && <p className="mt-4 text-lg text-suave">{texto}</p>}
        </div>
        {children}
      </div>
    </section>
  )
}
