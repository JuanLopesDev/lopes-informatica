import { Link } from 'react-router'
import { AtSign, Clock, Mail, MapPin } from 'lucide-react'
import { empresa, telefone } from '../config/empresa'
import { servicos } from '../data/servicos'
import { temWhatsApp } from '../lib/contato'
import { Logo } from './Logo'
import { BotaoWhatsApp } from './Contato'

export function Contatos() {
  return (
    <ul className="flex flex-col gap-3">
      {temWhatsApp && <li><BotaoWhatsApp className="link inline-flex items-center gap-2.5"><span className="select-all">{telefone}</span></BotaoWhatsApp></li>}
      <li className="item"><Mail size={18} /> <a className="link min-w-0 break-all" href={`mailto:${empresa.email}`}>{empresa.email}</a></li>
      {empresa.instagram && <li className="item"><AtSign size={18} /> <a className="link" href={`https://instagram.com/${empresa.instagram}`} target="_blank" rel="noopener noreferrer">{empresa.instagram} no Instagram</a></li>}
      <li className="item"><MapPin size={18} /> <span>{empresa.bairro}, {empresa.cidade} - {empresa.uf}</span></li>
      {empresa.horario && <li className="item"><Clock size={18} /> <span>{empresa.horario}</span></li>}
    </ul>
  )
}

export function Rodape() {
  return (
    <footer className="rodape">
      <div className="caixa">
        <div className="chamada">
          <p className="titulo-secao">Vamos resolver o seu computador?</p>
          <BotaoWhatsApp className="btn btn-claro">Chamar no WhatsApp</BotaoWhatsApp>
        </div>
        <div className="grid gap-10 py-14 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-suave">Assistência técnica no {empresa.bairro}, atendendo {empresa.cidade} e {empresa.outrasCidades.join(', ')}.</p>
          </div>
          <nav aria-label="Serviços">
            <ul className="flex flex-col gap-2">
              {servicos.map((s) => <li key={s.slug}><Link className="link" to={`/servicos/${s.slug}`}>{s.curto}</Link></li>)}
            </ul>
          </nav>
          <Contatos />
        </div>
        <p className="pb-10 text-sm text-suave">© {new Date().getFullYear()} {empresa.nome}</p>
      </div>
    </footer>
  )
}
