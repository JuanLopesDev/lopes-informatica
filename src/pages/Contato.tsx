import { useContext, useState, type FormEvent } from 'react'
import { Send } from 'lucide-react'
import { servicos } from '../data/servicos'
import { AbrirContato } from '../components/Contato'
import { Contatos } from '../components/Rodape'

export function Contato() {
  const abrir = useContext(AbrirContato)
  const [f, setF] = useState({ nome: '', bairro: '', servico: '', detalhe: '' })
  const [erro, setErro] = useState('')
  const campo = (k: keyof typeof f) => ({
    id: k, name: k, value: f[k], className: 'campo',
    onChange: (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value }),
  })

  const enviar = (e: FormEvent) => {
    e.preventDefault()
    if (!f.nome.trim() || !f.detalhe.trim()) return setErro('Preencha seu nome e descreva o problema para montar o pedido.')
    setErro('')
    const texto = [
      `Olá! Sou ${f.nome.trim()} e encontrei a Lopes Informática pelo site.`,
      f.servico && `Serviço: ${f.servico}.`,
      f.bairro && `Bairro/cidade: ${f.bairro.trim()}.`,
      `Situação: ${f.detalhe.trim()}`,
    ].filter(Boolean).join('\n')
    abrir(texto)
  }

  return (
    <section className="topo"><div className="caixa grid gap-12 pb-16 lg:grid-cols-[1fr_1.1fr]">
      <div className="min-w-0">
        <h1 className="titulo-pagina">Peça seu orçamento</h1>
        <p className="mt-4 mb-10 max-w-md text-lg text-suave">Conte o que está acontecendo. O site monta a mensagem e você só precisa enviar.</p>
        <Contatos />
      </div>
      <form onSubmit={enviar} noValidate className="painel flex flex-col gap-4">
        <label htmlFor="nome">Seu nome<input {...campo('nome')} autoComplete="name" /></label>
        <label htmlFor="bairro">Bairro e cidade (opcional)<input {...campo('bairro')} /></label>
        <label htmlFor="servico">Serviço (opcional)
          <select {...campo('servico')}>
            <option value="">Não sei dizer</option>
            {servicos.map((s) => <option key={s.slug}>{s.curto}</option>)}
          </select>
        </label>
        <label htmlFor="detalhe">O que está acontecendo?<textarea {...campo('detalhe')} rows={4} placeholder="Ex.: meu notebook esquenta e desliga sozinho" /></label>
        {erro && <p role="alert" className="erro">{erro}</p>}
        <button type="submit" className="btn btn-primario self-start"><Send size={18} /> Montar mensagem</button>
      </form>
    </div></section>
  )
}
