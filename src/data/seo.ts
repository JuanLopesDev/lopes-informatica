import { empresa } from '../config/empresa'
import { servicos, porSlug } from './servicos'

export interface Seo { titulo: string; descricao: string }

export const rotas = ['/', '/servicos', ...servicos.map((s) => `/servicos/${s.slug}`), '/sobre', '/contato']

export function seoDaRota(caminho: string): Seo {
  const local = 'Volta Redonda e Barra Mansa'
  if (caminho === '/')
    return { titulo: `Assistência técnica de informática em Volta Redonda | ${empresa.nome}`, descricao: `Manutenção de computadores e notebooks, formatação, limpeza, upgrades e montagem de PCs. No bairro Retiro, atendendo ${local}.` }
  if (caminho === '/servicos')
    return { titulo: `Serviços de informática em Volta Redonda | ${empresa.nome}`, descricao: `Todos os serviços da ${empresa.nome} para computadores e notebooks em ${local}.` }
  if (caminho === '/sobre')
    return { titulo: `Sobre a ${empresa.nome} | Retiro, Volta Redonda`, descricao: `Quem cuida do seu computador: ${empresa.responsavel}, com mais de 4 anos de atuação em informática e manutenção.` }
  if (caminho === '/contato')
    return { titulo: `Solicitar orçamento | ${empresa.nome}`, descricao: `Peça o orçamento para o seu computador ou notebook em ${local}.` }
  const s = porSlug(caminho.replace('/servicos/', ''))
  if (s) return { titulo: `${s.seoTitulo} | ${empresa.nome}`, descricao: `${s.resumo} Atendimento em ${local}.` }
  return { titulo: `Página não encontrada | ${empresa.nome}`, descricao: 'Esta página não existe.' }
}

export const jsonLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: empresa.nome,
  description: 'Assistência técnica de informática: manutenção, montagem e upgrade de computadores e notebooks.',
  email: empresa.email,
  address: { '@type': 'PostalAddress', addressLocality: empresa.cidade, addressRegion: empresa.uf, addressCountry: 'BR' },
  areaServed: [empresa.cidade, ...empresa.outrasCidades].map((name) => ({ '@type': 'City', name })),
  ...(empresa.whatsapp && { telephone: `+${empresa.whatsapp}` }),
  ...(empresa.siteUrl && { url: empresa.siteUrl }),
  ...(empresa.instagram && { sameAs: [`https://instagram.com/${empresa.instagram}`] }),
})
