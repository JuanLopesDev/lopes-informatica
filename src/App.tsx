import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router'
import { MotionConfig } from 'motion/react'
import { Cabecalho } from './components/Cabecalho'
import { Rodape } from './components/Rodape'
import { BotaoFlutuante, ContatoProvider } from './components/Contato'
import { Inicio } from './pages/Inicio'
import { Servicos } from './pages/Servicos'
import { ServicoDetalhe } from './pages/ServicoDetalhe'
import { Sobre } from './pages/Sobre'
import { Contato } from './pages/Contato'
import { NaoEncontrada } from './pages/NaoEncontrada'
import { seoDaRota } from './data/seo'

export default function App() {
  const { pathname } = useLocation()

  useEffect(() => {
    const caminho = pathname.replace(/(.)\/$/, '$1')
    const { titulo, descricao } = seoDaRota(caminho)
    document.title = titulo
    document.querySelector('meta[name="description"]')?.setAttribute('content', descricao)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return (
    <MotionConfig reducedMotion="user">
      <ContatoProvider>
        <a href="#conteudo" className="pular" onClick={(e) => { e.preventDefault(); document.getElementById('conteudo')?.focus() }}>
          Pular para o conteúdo
        </a>
        <Cabecalho />
        <main id="conteudo" tabIndex={-1}>
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/servicos" element={<Servicos />} />
            <Route path="/servicos/:slug" element={<ServicoDetalhe />} />
            <Route path="/sobre" element={<Sobre />} />
            <Route path="/contato" element={<Contato />} />
            <Route path="*" element={<NaoEncontrada />} />
          </Routes>
        </main>
        <Rodape />
        <BotaoFlutuante />
      </ContatoProvider>
    </MotionConfig>
  )
}
