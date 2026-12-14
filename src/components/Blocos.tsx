import { Link } from 'react-router'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { motion } from 'motion/react'
import mascote from '../assets/mascote.webp'
import { empresa } from '../config/empresa'
import { servicos, sintomas } from '../data/servicos'
import { mensagem, mensagemPadrao } from '../lib/contato'
import { BotaoWhatsApp } from './Contato'
import { Secao } from './Secao'

export function ListaServicos() {
  return (
    <ul className="linhas">
      {servicos.map((s) => {
        const Icone = s.icone
        return (
          <li key={s.slug}>
            <Link to={`/servicos/${s.slug}`} className="linha">
              <Icone size={26} strokeWidth={1.4} className="text-azul" aria-hidden="true" />
              <h3>{s.nome}</h3>
              <p>{s.resumo}</p>
              <ArrowUpRight size={22} className="seta" aria-hidden="true" />
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

export function Problemas() {
  return (
    <Secao titulo="O que está acontecendo?" texto="Toque no seu caso. A mensagem para o WhatsApp já vai pronta." className="cinza">
      <ul className="flex flex-wrap gap-3">
        {sintomas.map((s) => (
          <li key={s.id}><BotaoWhatsApp mensagem={mensagem(s.assunto)} className="problema">{s.rotulo}</BotaoWhatsApp></li>
        ))}
      </ul>
    </Secao>
  )
}

export function QuemCuida() {
  return (
    <section className="secao">
      <div className="caixa grid items-center gap-12 lg:grid-cols-2">
        <motion.div className="retrato" initial={false} whileHover={{ y: -8 }}>
          <img src={mascote} width="900" height="750" loading="lazy" alt="Ilustração do mascote da Lopes Informática consertando um notebook" />
        </motion.div>
        <div className="min-w-0">
          <h2 className="titulo-secao">Quem cuida do seu computador</h2>
          <p className="mt-5 text-lg text-suave">Sou {empresa.responsavel}. Trabalho há mais de 4 anos com informática e manutenção de computadores, e já fui técnico de laboratório de informática do UGB, responsável por todos os laboratórios da instituição.</p>
          <dl className="numeros">
            <div><dt>anos de experiência</dt><dd>4+</dd></div>
            <div><dt>cidades atendidas</dt><dd>{1 + empresa.outrasCidades.length}</dd></div>
          </dl>
          <Link to="/sobre" className="seta-link">Conhecer a Lopes <ArrowRight size={16} /></Link>
        </div>
      </div>
    </section>
  )
}

const passos = [
  ['Você conta', 'Descreva o que está acontecendo, direto pelo WhatsApp.'],
  ['Diagnóstico', 'O equipamento é avaliado para achar a causa.'],
  ['Orçamento', 'Você entende o que será feito e aprova antes.'],
  ['Entrega', 'Serviço executado, testado e explicado.'],
]

export function ComoFunciona() {
  return (
    <Secao titulo="Simples e sem surpresa" className="cinza">
      <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {passos.map(([t, d], i) => (
          <li key={t} className="passo"><span>{i + 1}</span><h3>{t}</h3><p>{d}</p></li>
        ))}
      </ol>
    </Secao>
  )
}

export function Atendimento() {
  return (
    <Secao titulo="Perto de você" texto="Base no bairro Retiro, atendendo todos os bairros de Volta Redonda e também Barra Mansa.">
      <p className="cidades"><span>{empresa.cidade}</span><span>{empresa.outrasCidades[0]}</span></p>
      <div className="mt-8"><BotaoWhatsApp mensagem={`${mensagemPadrao} Meu bairro é: `}>Informar meu bairro</BotaoWhatsApp></div>
    </Secao>
  )
}
