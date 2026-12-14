import { Cpu, HardDrive, MonitorCog, Sparkles, Stethoscope, Wrench, AppWindow, type LucideIcon } from 'lucide-react'

export interface Servico {
  slug: string
  nome: string
  curto: string
  resumo: string
  icone: LucideIcon
  /** completa a frase "gostaria de solicitar um orçamento para ..." */
  assunto: string
  seoTitulo: string
  intro: string
  problemas: string[]
  inclui: string[]
  etapas: { titulo: string; texto: string }[]
}

export const servicos: Servico[] = [
  {
    slug: 'manutencao-de-computadores',
    nome: 'Manutenção de computadores e notebooks',
    curto: 'Manutenção',
    resumo: 'Conserto e troca de componentes em desktops e notebooks que falham, travam ou não ligam.',
    icone: Wrench,
    assunto: 'a manutenção do meu computador',
    seoTitulo: 'Manutenção de computadores em Volta Redonda',
    intro: 'Quando o computador para de cumprir o papel dele, o primeiro passo é descobrir a causa. Depois você decide, já sabendo o que precisa ser feito e quanto custa.',
    problemas: ['Computador que não liga', 'Travamentos e reinicializações', 'Tela azul', 'Bateria, fonte, teclado ou tela com defeito'],
    inclui: ['Análise de hardware e software', 'Troca e instalação de componentes', 'Testes antes da devolução'],
    etapas: [
      { titulo: 'Relato', texto: 'Você conta o que está acontecendo e desde quando.' },
      { titulo: 'Diagnóstico', texto: 'O equipamento é testado para isolar a origem da falha.' },
      { titulo: 'Orçamento', texto: 'Você recebe a explicação e o valor. O serviço só começa com a sua aprovação.' },
      { titulo: 'Execução e testes', texto: 'O reparo é feito e o computador é testado antes de voltar para você.' },
    ],
  },
  {
    slug: 'montagem-de-pc',
    nome: 'Montagem de PC gamer ou profissional',
    curto: 'Montagem de PC',
    resumo: 'Computador montado sob medida para jogar, estudar, editar ou trabalhar.',
    icone: Cpu,
    assunto: 'a montagem de um computador personalizado',
    seoTitulo: 'Montagem de computadores em Volta Redonda',
    intro: 'A melhor configuração é a que combina com o seu uso e o seu orçamento. A montagem começa por essa conversa, antes de qualquer peça ser comprada.',
    problemas: ['Dúvida sobre quais peças combinam', 'Medo de gastar no componente errado', 'PC pronto que não atende ao seu uso', 'Peças já compradas esperando montagem'],
    inclui: ['Orientação na escolha das peças', 'Montagem e organização de cabos', 'Instalação do sistema e dos drivers', 'Testes de estabilidade e temperatura'],
    etapas: [
      { titulo: 'Seu uso', texto: 'Jogos, programas, quantidade de monitores e quanto pretende investir.' },
      { titulo: 'Configuração', texto: 'Uma lista de peças compatíveis, explicada item por item.' },
      { titulo: 'Montagem', texto: 'Montagem cuidadosa, com cabos organizados para o ar circular.' },
      { titulo: 'Entrega', texto: 'Sistema instalado e testado, pronto para uso.' },
    ],
  },
  {
    slug: 'formatacao-de-notebooks',
    nome: 'Formatação e reinstalação do sistema',
    curto: 'Formatação',
    resumo: 'Sistema operacional reinstalado, com drivers e programas configurados.',
    icone: MonitorCog,
    assunto: 'a formatação do meu computador',
    seoTitulo: 'Formatação de notebooks em Volta Redonda',
    intro: 'Formatar resolve muitos problemas de software, mas apaga dados. Por isso os seus arquivos são assunto da primeira conversa.',
    problemas: ['Sistema que não inicia', 'Vírus e programas indesejados', 'Lentidão acumulada', 'Erros depois de atualizações'],
    inclui: ['Conversa sobre os arquivos que precisam ser preservados', 'Instalação do sistema operacional', 'Drivers e atualizações', 'Configuração dos programas essenciais'],
    etapas: [
      { titulo: 'Arquivos', texto: 'Definimos o que precisa de cópia de segurança antes de apagar qualquer coisa.' },
      { titulo: 'Orçamento', texto: 'Você aprova o serviço e o que será instalado.' },
      { titulo: 'Reinstalação', texto: 'Sistema, drivers e atualizações.' },
      { titulo: 'Configuração', texto: 'Programas instalados e uma conferência geral.' },
    ],
  },
  {
    slug: 'limpeza-de-computadores',
    nome: 'Limpeza interna e manutenção preventiva',
    curto: 'Limpeza',
    resumo: 'Remoção de poeira e revisão térmica para reduzir calor, ruído e desgaste.',
    icone: Sparkles,
    assunto: 'a limpeza do meu computador',
    seoTitulo: 'Limpeza de computadores em Volta Redonda',
    intro: 'Poeira bloqueia a passagem de ar, e calor encurta a vida das peças. A limpeza preventiva cuida disso antes de virar defeito.',
    problemas: ['Notebook esquentando', 'Ventoinha barulhenta', 'Desligamento sozinho sob esforço', 'Muito tempo sem abrir o equipamento'],
    inclui: ['Limpeza interna e das ventoinhas', 'Avaliação da pasta térmica e troca quando necessário', 'Inspeção visual dos componentes', 'Conferência de temperatura'],
    etapas: [
      { titulo: 'Avaliação', texto: 'Verificação do estado e das temperaturas.' },
      { titulo: 'Orçamento', texto: 'Você sabe o que será feito antes de o equipamento ser aberto para o serviço.' },
      { titulo: 'Limpeza', texto: 'Desmontagem cuidadosa e limpeza das partes internas.' },
      { titulo: 'Conferência', texto: 'Remontagem e teste de temperatura e ruído.' },
    ],
  },
  {
    slug: 'upgrade-ssd-memoria',
    nome: 'Upgrades: SSD, memória RAM e peças',
    curto: 'Upgrades',
    resumo: 'Instalação de SSD, memória e outros componentes para dar novo fôlego ao equipamento.',
    icone: HardDrive,
    assunto: 'um upgrade (SSD, memória ou outra peça) no meu computador',
    seoTitulo: 'Instalação de SSD e memória RAM em Volta Redonda',
    intro: 'Muitas vezes o computador não precisa ser trocado. Um SSD ou mais memória pode mudar bastante a experiência, desde que a peça seja compatível.',
    problemas: ['Computador lento para ligar', 'Programas demorando a abrir', 'Falta de espaço', 'Travamento com várias abas abertas'],
    inclui: ['Verificação de compatibilidade', 'Instalação de SSD, RAM e outras peças', 'Migração ou reinstalação do sistema, conforme o caso', 'Teste de reconhecimento e desempenho'],
    etapas: [
      { titulo: 'Análise', texto: 'O que o seu equipamento aceita e onde está o gargalo.' },
      { titulo: 'Orçamento', texto: 'Peças e serviço explicados antes da compra.' },
      { titulo: 'Instalação', texto: 'Peça instalada e sistema ajustado.' },
      { titulo: 'Teste', texto: 'Conferência de que tudo foi reconhecido e está estável.' },
    ],
  },
  {
    slug: 'diagnostico',
    nome: 'Diagnóstico de hardware e software',
    curto: 'Diagnóstico',
    resumo: 'Para quando algo está errado e você não sabe se é peça ou sistema.',
    icone: Stethoscope,
    assunto: 'o diagnóstico de um problema no meu computador',
    seoTitulo: 'Diagnóstico de computadores em Volta Redonda',
    intro: 'Trocar peça no palpite custa caro. O diagnóstico separa o que é defeito físico do que é problema de sistema.',
    problemas: ['Falha intermitente', 'Computador liga mas não dá imagem', 'Bipes ao ligar', 'Internet, áudio ou USB sem funcionar'],
    inclui: ['Testes de componentes', 'Análise do sistema e dos drivers', 'Explicação do que foi encontrado', 'Indicação do caminho mais sensato'],
    etapas: [
      { titulo: 'Sintomas', texto: 'Quando acontece, o que mudou e o que já foi tentado.' },
      { titulo: 'Testes', texto: 'Hardware e software são verificados separadamente.' },
      { titulo: 'Explicação', texto: 'O que causa o problema, em linguagem clara.' },
      { titulo: 'Decisão', texto: 'Você recebe o orçamento e escolhe se quer seguir.' },
    ],
  },
  {
    slug: 'programas-e-otimizacao',
    nome: 'Programas e otimização de desempenho',
    curto: 'Programas e otimização',
    resumo: 'Instalação, configuração e ajustes para o sistema responder melhor.',
    icone: AppWindow,
    assunto: 'instalação de programas e otimização do meu computador',
    seoTitulo: 'Otimização de computadores em Volta Redonda',
    intro: 'Um sistema bem configurado liga mais rápido e atrapalha menos. Aqui o foco é deixar o computador pronto para a sua rotina.',
    problemas: ['Programas abrindo junto com o sistema', 'Disco cheio', 'Configuração de programas e impressora', 'Propagandas e janelas indesejadas'],
    inclui: ['Instalação e configuração de programas com licença válida', 'Limpeza de itens desnecessários', 'Ajuste da inicialização', 'Atualizações'],
    etapas: [
      { titulo: 'Rotina', texto: 'O que você usa e o que incomoda.' },
      { titulo: 'Orçamento', texto: 'Ajustes e instalações combinados antes.' },
      { titulo: 'Configuração', texto: 'Instalação, limpeza e ajustes.' },
      { titulo: 'Conferência', texto: 'Teste dos programas que você mais usa.' },
    ],
  },
]

export interface Sintoma {
  id: string
  rotulo: string
  /** peça destacada no desenho do notebook */
  zona: 'disco' | 'cooler' | 'fonte' | 'sistema' | 'placa'
  causas: string[]
  slug: string
  assunto: string
}

export const sintomas: Sintoma[] = [
  { id: 'lento', rotulo: 'Computador lento', zona: 'disco', causas: ['Disco antigo (HD)', 'Pouca memória', 'Excesso de programas'], slug: 'upgrade-ssd-memoria', assunto: 'um computador que está lento' },
  { id: 'quente', rotulo: 'Notebook esquentando', zona: 'cooler', causas: ['Poeira acumulada', 'Pasta térmica ressecada', 'Ventoinha com desgaste'], slug: 'limpeza-de-computadores', assunto: 'um notebook que está esquentando' },
  { id: 'nao-liga', rotulo: 'Não liga', zona: 'fonte', causas: ['Fonte ou carregador', 'Bateria', 'Placa ou memória'], slug: 'diagnostico', assunto: 'um computador que não liga' },
  { id: 'formatar', rotulo: 'Preciso formatar', zona: 'sistema', causas: ['Sistema corrompido', 'Vírus', 'Lentidão acumulada'], slug: 'formatacao-de-notebooks', assunto: 'a formatação do meu computador' },
  { id: 'ssd', rotulo: 'Quero instalar um SSD', zona: 'disco', causas: ['Ligar mais rápido', 'Abrir programas mais rápido', 'Mais espaço'], slug: 'upgrade-ssd-memoria', assunto: 'a instalação de um SSD' },
  { id: 'limpeza', rotulo: 'Limpeza preventiva', zona: 'cooler', causas: ['Menos calor', 'Menos ruído', 'Menos desgaste'], slug: 'limpeza-de-computadores', assunto: 'a limpeza preventiva do meu computador' },
  { id: 'montar', rotulo: 'Montar um PC', zona: 'placa', causas: ['Gamer', 'Trabalho e edição', 'Estudo'], slug: 'montagem-de-pc', assunto: 'a montagem de um PC' },
]

export const porSlug = (slug?: string) => servicos.find((s) => s.slug === slug)
