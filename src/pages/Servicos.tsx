import { ListaServicos, ComoFunciona, Problemas } from '../components/Blocos'

export function Servicos() {
  return (
    <>
      <section className="topo"><div className="caixa">
        <h1 className="titulo-pagina">Serviços</h1>
        <p className="mt-4 mb-12 max-w-2xl text-lg text-suave">Para computadores e notebooks, em Volta Redonda e Barra Mansa.</p>
        <h2 className="sr-only">Lista de serviços</h2>
        <ListaServicos />
      </div></section>
      <Problemas />
      <ComoFunciona />
    </>
  )
}
