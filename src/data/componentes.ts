export type Vec = [number, number, number]

export interface Componente {
  id: string
  nome: string
  texto: string
  slug: string
  pos: Vec
  /** deslocamento na vista explodida */
  abre: Vec
  /** altura do rótulo acima da peça */
  topo: number
}

export const componentes: Componente[] = [
  { id: 'placa', nome: 'Placa-mãe', texto: 'Liga todas as peças. Define o que pode ser trocado ou ampliado.', slug: 'diagnostico', pos: [-0.45, 0.45, -0.86], abre: [0, 0, 0], topo: 1.75 },
  { id: 'cpu', nome: 'Processador', texto: 'Executa os programas. Fica sob o cooler: use a vista explodida para vê-lo.', slug: 'montagem-de-pc', pos: [-0.65, 1.05, -0.77], abre: [0, 0.1, 1.1], topo: 0.5 },
  { id: 'cooler', nome: 'Cooler do processador', texto: 'Retira o calor. Com poeira ou pasta térmica ressecada, o PC esquenta.', slug: 'limpeza-de-computadores', pos: [-0.65, 1.05, -0.4], abre: [-1.75, 0.45, 1.5], topo: 0.75 },
  { id: 'ram', nome: 'Memória RAM', texto: 'Segura o que está aberto. Pouca memória deixa tudo travando.', slug: 'upgrade-ssd-memoria', pos: [0.35, 1.0, -0.65], abre: [0.55, 0.3, 1.3], topo: 0.8 },
  { id: 'm2', nome: 'SSD M.2', texto: 'Armazenamento rápido. O sistema e os programas abrem muito antes.', slug: 'upgrade-ssd-memoria', pos: [-0.45, 0.1, -0.77], abre: [0.9, 0.05, 1.7], topo: 0.3 },
  { id: 'gpu', nome: 'Placa de vídeo', texto: 'Gera a imagem em jogos, edição e projetos gráficos.', slug: 'montagem-de-pc', pos: [-0.4, -0.65, -0.3], abre: [0, -0.1, 1.9], topo: 0.45 },
  { id: 'fonte', nome: 'Fonte de alimentação', texto: 'Distribui energia. Fonte com defeito pode impedir o PC de ligar.', slug: 'manutencao-de-computadores', pos: [-1.05, -1.72, -0.15], abre: [-0.8, -0.25, 1.0], topo: 0.6 },
  { id: 'sata', nome: 'SSD SATA ou HD', texto: 'Guarda os seus arquivos. Trocar um HD antigo por SSD muda a experiência.', slug: 'upgrade-ssd-memoria', pos: [0.75, -1.7, 0.1], abre: [0.7, -0.3, 1.3], topo: 0.55 },
  { id: 'fans', nome: 'Ventoinhas do gabinete', texto: 'Fazem o ar circular. Barulho e calor costumam começar aqui.', slug: 'limpeza-de-computadores', pos: [1.55, 0.35, -0.05], abre: [1.0, 0, 0.4], topo: 1.45 },
]
