export type Service = { id: string; title: string; desc: string; price: number }
export const WHATSAPP = '5524999357885'
export const services: Service[] = [
  {
    id: 'manutencao',
    title: 'Manutenção de computadores e notebooks',
    desc: 'Conserto de hardware e software, com explicação clara do que foi feito.',
    price: 80,
  },
  {
    id: 'montagem',
    title: 'Montagem de PC gamer ou profissional',
    desc: 'Escolha de peças, montagem, cabeamento organizado e testes.',
    price: 150,
  },
  {
    id: 'formatacao',
    title: 'Formatação e reinstalação do sistema',
    desc: 'Windows ou Linux limpo, drivers e programas essenciais.',
    price: 90,
  },
  {
    id: 'limpeza',
    title: 'Limpeza interna e manutenção preventiva',
    desc: 'Remoção de poeira, troca de pasta térmica e revisão de ventilação.',
    price: 100,
  },
  {
    id: 'upgrades',
    title: 'Upgrades: SSD, memória RAM e peças',
    desc: 'Deixe a máquina rápida sem trocar tudo. Mão de obra de instalação.',
    price: 70,
  },
  {
    id: 'diagnostico',
    title: 'Diagnóstico de hardware e software',
    desc: 'Testes para achar a causa real antes de qualquer troca.',
    price: 50,
  },
  {
    id: 'otimizacao',
    title: 'Programas e otimização de desempenho',
    desc: 'Instalação de programas, limpeza de inicialização e ajustes.',
    price: 60,
  },
  {
    id: 'impressoras',
    title: 'Instalação e configuração de impressoras',
    desc: 'Conexão por USB ou Wi-Fi, instalação de drivers e teste de impressão.',
    price: 50,
  },
]
export type Part = {
  id: string
  name: string
  chip: string
  function: string
  signs: string
}
export const parts: Part[] = [
  {
    id: 'mobo',
    name: 'Placa-mãe',
    chip: 'Placa-mãe',
    function: 'Conecta todos os componentes e distribui energia e dados.',
    signs:
      'PC que não liga, não dá vídeo, portas USB mortas ou capacitores estufados.',
  },
  {
    id: 'cpu',
    name: 'Processador',
    chip: 'Processador',
    function: 'Executa as instruções do sistema e dos programas.',
    signs:
      'Travamentos, temperatura alta e lentidão em tarefas básicas pedem revisão ou upgrade.',
  },
  {
    id: 'cooler',
    name: 'Cooler do processador',
    chip: 'Cooler do processador',
    function: 'Dissipa o calor do processador com dissipador e ventoinha.',
    signs:
      'Desligamentos sozinhos, lentidão sob carga, pasta térmica ressecada.',
  },
  {
    id: 'ram',
    name: 'Memória RAM',
    chip: 'Memória RAM',
    function:
      'Guarda os dados em uso. Mais RAM, mais programas abertos ao mesmo tempo.',
    signs:
      'Lentidão com vários programas abertos, tela azul, uso de memória sempre perto de 100%.',
  },
  {
    id: 'm2',
    name: 'SSD M.2',
    chip: 'SSD M.2',
    function: 'Armazenamento muito rápido, instalado direto na placa-mãe.',
    signs:
      'Boot demorado, erros de leitura, sistema que congela ao abrir arquivos.',
  },
  {
    id: 'gpu',
    name: 'Placa de vídeo',
    chip: 'Placa de vídeo',
    function: 'Processa imagens, jogos, edição de vídeo e renderização 3D.',
    signs: 'Artefatos na tela, quedas de FPS, ventoinhas barulhentas.',
  },
  {
    id: 'psu',
    name: 'Fonte de alimentação',
    chip: 'Fonte de alimentação',
    function: 'Converte a energia da tomada para os componentes.',
    signs: 'Reinicializações aleatórias, cheiro de queimado, PC que não liga.',
  },
  {
    id: 'hdd',
    name: 'SSD SATA ou HD',
    chip: 'SSD SATA ou HD',
    function: 'Armazenamento para arquivos e programas.',
    signs:
      'Cliques, travamentos, arquivos corrompidos. Hora de trocar por SSD.',
  },
  {
    id: 'case',
    name: 'Ventoinhas do gabinete',
    chip: 'Ventoinhas do gabinete',
    function: 'Movem o ar frio para dentro e o quente para fora.',
    signs: 'Barulho, vibração ou temperatura alta mesmo com o PC ocioso.',
  },
]
export const brands = [
  'Intel',
  'AMD',
  'NVIDIA',
  'ASUS',
  'Gigabyte',
  'Kingston',
  'Corsair',
  'Samsung',
  'Windows',
  'Linux',
]
export const steps = [
  { t: 'Você conta', d: 'Descreva o problema pelo formulário ou WhatsApp.' },
  { t: 'Diagnóstico', d: 'Testo o equipamento e explico o que encontrei.' },
  {
    t: 'Orçamento',
    d: 'Você aprova valores e prazo antes de qualquer reparo.',
  },
  { t: 'Entrega', d: 'Equipamento testado, com explicação do serviço feito.' },
]
export const faq = [
  {
    q: 'Quanto tempo leva o serviço?',
    a: 'Formatações e limpezas costumam ficar prontas no mesmo dia ou no seguinte. Reparos com peças dependem da compra.',
  },
  {
    q: 'Vocês atendem em Barra Mansa?',
    a: 'Sim. A base é no Retiro, em Volta Redonda, e atendo também Barra Mansa.',
  },
  {
    q: 'Meus arquivos estão seguros?',
    a: 'Sempre aviso antes de qualquer procedimento que possa apagar dados e combinamos o backup.',
  },
  {
    q: 'Não sei o que está errado. E agora?',
    a: 'Marque a opção de diagnóstico no orçamento. O valor é informado depois da revisão do equipamento.',
  },
]
