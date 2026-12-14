// Gera um HTML por rota, com título, descrição e conteúdo próprios (SEO local).
import { mkdir, readFile, writeFile, rm } from 'node:fs/promises'
import { rotas, seoDaRota, jsonLd, render, empresa } from '../dist-ssr/entry-server.js'

const modelo = await readFile('dist/index.html', 'utf8')
const esc = (t) => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

for (const rota of [...rotas, '/404']) {
  const { titulo, descricao } = seoDaRota(rota)
  const extra = [
    `<meta property="og:title" content="${esc(titulo)}" />`,
    `<meta property="og:description" content="${esc(descricao)}" />`,
    `<meta property="og:locale" content="pt_BR" />`,
    empresa.siteUrl && `<link rel="canonical" href="${empresa.siteUrl}${rota}" />`,
    `<script type="application/ld+json">${JSON.stringify(jsonLd()).replace(/</g, '\\u003c')}</script>`,
  ].filter(Boolean).join('\n    ')
  const html = modelo
    .replace(/<title>.*?<\/title>/, () => `<title>${esc(titulo)}</title>`)
    .replace(/<meta name="description"[^>]*>/, () => `<meta name="description" content="${esc(descricao)}" />`)
    .replace('</head>', () => `    ${extra}\n  </head>`)
    .replace('<!--app-->', () => render(rota))
  const destino = rota === '/' ? 'dist/index.html' : rota === '/404' ? 'dist/404.html' : `dist${rota}/index.html`
  await mkdir(destino.slice(0, destino.lastIndexOf('/')), { recursive: true })
  await writeFile(destino, html)
}

if (empresa.siteUrl) {
  const urls = rotas.map((r) => `  <url><loc>${empresa.siteUrl}${r}</loc></url>`).join('\n')
  await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
  await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${empresa.siteUrl}/sitemap.xml\n`)
}
await rm('dist-ssr', { recursive: true, force: true })
console.log(`Pré-renderizadas ${rotas.length} rotas.`)
