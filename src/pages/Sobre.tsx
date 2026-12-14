import { empresa } from '../config/empresa'
import { Atendimento, ComoFunciona, QuemCuida } from '../components/Blocos'

export function Sobre() {
  return (
    <>
      <section className="topo"><div className="caixa">
        <h1 className="titulo-pagina">Explicar antes de mexer.</h1>
        <p className="mt-6 max-w-2xl text-xl text-suave">A {empresa.nome} nasceu no {empresa.bairro} para cuidar de cada computador com atenção e ser transparente com quem depende dele. A empresa está começando, e cada atendimento é o cartão de visitas dela.</p>
      </div></section>
      <QuemCuida />
      <ComoFunciona />
      <Atendimento />
    </>
  )
}
