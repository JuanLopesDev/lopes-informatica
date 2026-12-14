import { empresa } from '../config/empresa'

export const temWhatsApp = empresa.whatsapp.replace(/\D/g, '').length >= 12

export const linkWhatsApp = (mensagem: string) =>
  `https://wa.me/${empresa.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(mensagem)}`

export const linkEmail = (mensagem: string, assunto = 'Pedido de orçamento pelo site') =>
  `mailto:${empresa.email}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(mensagem)}`

export const mensagemPadrao =
  'Olá! Encontrei a Lopes Informática pelo site e gostaria de solicitar um orçamento.'

export const mensagem = (assunto: string) =>
  `Olá! Encontrei a Lopes Informática pelo site e gostaria de solicitar um orçamento para ${assunto}.`

export async function copiar(texto: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(texto)
    return true
  } catch {
    return false
  }
}
