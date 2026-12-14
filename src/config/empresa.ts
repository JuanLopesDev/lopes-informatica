/**
 * DADOS DA EMPRESA
 * É o único arquivo que você precisa editar para publicar seus contatos.
 * Campo vazio ('') = o site mostra "em breve" ou esconde o item.
 */
export const empresa = {
  nome: 'Lopes Informática',
  responsavel: 'Juan Lopes',

  /** DDI + DDD + número, só dígitos. Ex.: '5524999999999' */
  whatsapp: '5524999357885',
  /** Só o usuário, sem @. Ex.: 'lopesinformatica' */
  instagram: '',
  email: 'juan.lopes.silverio@ugb.edu.br',
  /** Ex.: 'Segunda a sexta, das 9h às 18h' */
  horario: '',
  /** Domínio final, sem barra no fim. Ex.: 'https://lopesinformatica.com.br' (usado no SEO) */
  siteUrl: 'https://juanlopesdev.github.io/lopes-informatica',

  bairro: 'Retiro',
  cidade: 'Volta Redonda',
  uf: 'RJ',
  outrasCidades: ['Barra Mansa'],
}

/** WhatsApp formatado para exibição: (24) 99999-9999 */
export const telefone = empresa.whatsapp.replace(/^55(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3')
