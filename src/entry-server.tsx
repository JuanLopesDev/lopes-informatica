import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App from './App'

export { rotas, seoDaRota, jsonLd } from './data/seo'
export { empresa } from './config/empresa'
const basename = import.meta.env.BASE_URL.replace(/\/$/, '')

export const render = (url: string) =>
  renderToString(<StaticRouter basename={basename} location={`${basename}${url}`}><App /></StaticRouter>)
