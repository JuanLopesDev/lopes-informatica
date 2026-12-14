// Converte o build de arquivo único em fragmento para a página de demonstração.
import { readFileSync, writeFileSync } from 'node:fs'
const h = readFileSync('dist-preview/index.html', 'utf8')
const pega = (re) => (h.match(re) || [''])[0]
const js = h.slice(h.indexOf('<script type="module"'), h.indexOf('</script>', h.indexOf('<script type="module"')) + 9)
const resto = h.replace(js, '')
const css = resto.slice(resto.indexOf('<style'), resto.lastIndexOf('</style>') + 8)
writeFileSync(process.argv[2], `<title>Lopes Informática</title>\n${pega(/<meta name="description"[^>]*>/)}\n${css}\n<div id="root"></div>\n${js}\n`)
