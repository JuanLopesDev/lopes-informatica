import { Link, useParams } from 'react-router'
import { ArrowLeft, Check } from 'lucide-react'
import { porSlug, servicos } from '../data/servicos'
import { mensagem } from '../lib/contato'
import { BotaoWhatsApp } from '../components/Contato'
import { Secao } from '../components/Secao'
import { NaoEncontrada } from './NaoEncontrada'

export function ServicoDetalhe() {
  const s = porSlug(useParams().slug)
  if (!s) return <NaoEncontrada />
  const Icone = s.icone
  return (
    <>
      <section className="topo"><div className="caixa">
        <Link to="/servicos" className="link inline-flex items-center gap-1"><ArrowLeft size={16} /> Todos os serviços</Link>
        <Icone size={52} strokeWidth={1.3} className="mt-8 text-azul" aria-hidden="true" />
        <h1 className="titulo-pagina mt-5">{s.nome}</h1>
        <p className="mt-5 max-w-2xl text-lg text-suave">{s.intro}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <BotaoWhatsApp mensagem={mensagem(s.assunto)}>Solicitar orçamento</BotaoWhatsApp>
          <Link to="/contato" className="btn btn-contorno">Descrever meu problema</Link>
        </div>
      </div></section>

      <section className="pb-8"><div className="caixa grid gap-6 md:grid-cols-2">
        {([['Problemas que ajuda a resolver', s.problemas], ['O que pode fazer parte', s.inclui]] as const).map(([titulo, itens]) => (
          <div key={titulo} className="cartao">
            <h2 className="text-2xl font-semibold">{titulo}</h2>
            <ul className="mt-5 flex flex-col gap-3">
              {itens.map((i) => <li key={i} className="item"><Check size={18} className="icone" /> <span>{i}</span></li>)}
            </ul>
          </div>
        ))}
      </div></section>

      <Secao titulo="Etapas do atendimento" className="cinza">
        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {s.etapas.map((e, i) => (
            <li key={e.titulo} className="passo">
              <span>{i + 1}</span>
              <h3 className="mt-2 text-xl font-semibold">{e.titulo}</h3>
              <p className="mt-2 text-suave">{e.texto}</p>
            </li>
          ))}
        </ol>
      </Secao>

      <Secao titulo="Outros serviços">
        <ul className="flex flex-wrap gap-3">
          {servicos.filter((o) => o.slug !== s.slug).map((o) => <li key={o.slug}><Link to={`/servicos/${o.slug}`} className="btn btn-contorno">{o.curto}</Link></li>)}
        </ul>
      </Secao>
    </>
  )
}
