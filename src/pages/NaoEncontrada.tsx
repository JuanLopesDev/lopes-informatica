import { Link } from 'react-router'

export function NaoEncontrada() {
  return (
    <section className="topo"><div className="caixa pb-24">
      <p className="text-suave">ERRO 404</p>
      <h1 className="titulo-pagina mt-3">Esta página não foi encontrada</h1>
      <Link to="/" className="btn btn-primario mt-8">Voltar ao início</Link>
    </div></section>
  )
}
