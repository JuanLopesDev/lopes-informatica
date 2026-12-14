import { Component, lazy, Suspense, useEffect, useState, type ReactNode } from 'react'
import { Link } from 'react-router'
import { ArrowRight, Expand, Shrink } from 'lucide-react'
import { componentes } from '../../data/componentes'
import { mensagem } from '../../lib/contato'
import { BotaoWhatsApp } from '../Contato'

const Cena = lazy(() => import('./Cena'))

const aviso = <p className="palco-aviso">A visualização 3D não está disponível neste aparelho. Escolha um componente na lista.</p>

class Protecao extends Component<{ children: ReactNode }, { erro: boolean }> {
  state = { erro: false }
  static getDerivedStateFromError() { return { erro: true } }
  render() { return this.state.erro ? aviso : this.props.children }
}

export function PcInterativo() {
  const [pronto, setPronto] = useState(false)
  const [ativo, setAtivo] = useState<string | null>(null)
  const [aberto, setAberto] = useState(false)
  useEffect(() => setPronto(true), [])
  const c = componentes.find((x) => x.id === ativo)

  return (
    <div className="pc">
      <div className="palco">
        <Protecao>
          <Suspense fallback={<p className="palco-aviso">Carregando o computador…</p>}>
            {pronto && <Cena ativo={ativo} aberto={aberto} selecionar={setAtivo} />}
          </Suspense>
        </Protecao>
        <button type="button" className="explodir" aria-pressed={aberto} onClick={() => setAberto(!aberto)}>
          {aberto ? <Shrink size={16} /> : <Expand size={16} />} {aberto ? 'Montar' : 'Vista explodida'}
        </button>
      </div>

      <div className="pecas" role="group" aria-label="Componentes do computador">
        {componentes.map((x) => (
          <button key={x.id} type="button" className="peca-btn" aria-pressed={ativo === x.id} onClick={() => setAtivo(x.id)} onMouseEnter={() => setAtivo(x.id)}>
            {x.nome}
          </button>
        ))}
      </div>

      <div className="ficha" aria-live="polite">
        {c ? (
          <>
            <div className="min-w-0 flex-1 basis-64">
              <h2 className="text-lg font-semibold">{c.nome}</h2>
              <p className="text-suave">{c.texto}</p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Link to={`/servicos/${c.slug}`} className="seta-link">Ver serviço <ArrowRight size={16} /></Link>
              <BotaoWhatsApp mensagem={mensagem(`um serviço relacionado a: ${c.nome}`)} className="btn btn-contorno">Orçamento</BotaoWhatsApp>
            </div>
          </>
        ) : (
          <p className="text-suave">Passe o mouse ou toque em uma peça para saber o nome e o que ela faz. Arraste para girar.</p>
        )}
      </div>
    </div>
  )
}
