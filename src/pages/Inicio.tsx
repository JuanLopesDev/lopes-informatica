import { Link } from 'react-router'
import { PcInterativo } from '../components/pc/PcInterativo'
import { BotaoWhatsApp } from '../components/Contato'
import { Secao } from '../components/Secao'
import { Atendimento, ComoFunciona, ListaServicos, Problemas, QuemCuida } from '../components/Blocos'

export function Inicio() {
  return (
    <>
      <section className="capa">
        <div className="caixa">
          <div className="capa-texto">
            <h1>Seu computador, <em>bem cuidado.</em></h1>
            <div>
              <p className="text-lg text-suave">Manutenção, upgrades e montagem de PCs e notebooks em Volta Redonda e Barra Mansa.</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <BotaoWhatsApp>Solicitar orçamento</BotaoWhatsApp>
                <Link to="/servicos" className="btn btn-contorno">Ver serviços</Link>
              </div>
            </div>
          </div>
          <PcInterativo />
        </div>
      </section>
      <Secao titulo="Serviços"><ListaServicos /></Secao>
      <Problemas />
      <QuemCuida />
      <ComoFunciona />
      <Atendimento />
    </>
  )
}
