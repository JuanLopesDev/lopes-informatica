import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { Check, Copy, Mail, MessageCircle, X } from 'lucide-react'
import { empresa } from '../config/empresa'
import { linkEmail, linkWhatsApp, mensagemPadrao, temWhatsApp } from '../lib/contato'
import { useCopiar } from '../lib/useCopiar'

export const AbrirContato = createContext<(mensagem: string) => void>(() => {})

/** Enquanto não há número, os botões abrem esta janela com a mensagem pronta. */
export function ContatoProvider({ children }: { children: ReactNode }) {
  const [texto, setTexto] = useState('')
  const dialogo = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    if (texto) dialogo.current?.showModal()
  }, [texto])

  return (
    <AbrirContato.Provider value={setTexto}>
      {children}
      <dialog ref={dialogo} onClose={() => setTexto('')} aria-labelledby="dlg-titulo" className="dialogo">
        <button type="button" className="icone-btn absolute top-3 right-3" onClick={() => dialogo.current?.close()} aria-label="Fechar">
          <X size={18} />
        </button>
        <h2 id="dlg-titulo" className="pr-10 text-2xl font-semibold">{temWhatsApp ? 'Sua mensagem está pronta' : 'WhatsApp em breve'}</h2>
        <p className="mt-2 text-suave">{temWhatsApp ? 'Confira e envie pelo WhatsApp.' : 'Envie esta mensagem por e-mail.'}</p>
        <p className="mt-4 rounded-xl bg-cinza p-4 whitespace-pre-line">{texto}</p>
        {temWhatsApp && <a className="btn btn-primario mt-4" href={linkWhatsApp(texto)} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} /> Abrir no WhatsApp</a>}
        <Canais mensagem={texto} />
      </dialog>
    </AbrirContato.Provider>
  )
}

function Canais({ mensagem }: { mensagem: string }) {
  const msg = useCopiar()
  const email = useCopiar()
  return (
    <div className="mt-4 flex flex-col gap-3">
      <div className="flex flex-wrap gap-3">
        <a className="btn btn-contorno" href={linkEmail(mensagem)}><Mail size={18} /> Enviar por e-mail</a>
        <button type="button" className="btn btn-contorno" onClick={() => msg.copiar(mensagem)}>
          {msg.ok ? <Check size={18} /> : <Copy size={18} />} {msg.ok ? 'Mensagem copiada' : 'Copiar mensagem'}
        </button>
      </div>
      <p className="text-sm break-all select-all">{empresa.email}</p>
      <button type="button" className="link self-start text-sm" onClick={() => email.copiar(empresa.email)}>
        {email.ok ? 'E-mail copiado' : 'Copiar e-mail'}
      </button>
    </div>
  )
}

export function BotaoWhatsApp({ mensagem = mensagemPadrao, children = 'Falar pelo WhatsApp', className = 'btn btn-primario' }: { mensagem?: string; children?: ReactNode; className?: string }) {
  const abrir = useContext(AbrirContato)
  const conteudo = <><MessageCircle size={18} aria-hidden="true" /> {children}</>
  return temWhatsApp ? (
    <a className={className} href={linkWhatsApp(mensagem)} target="_blank" rel="noopener noreferrer">{conteudo}</a>
  ) : (
    <button type="button" className={className} onClick={() => abrir(mensagem)}>{conteudo}</button>
  )
}

export function BotaoFlutuante() {
  return (
    <div className="flutuante">
      <BotaoWhatsApp className="btn btn-primario shadow-xl"><span className="max-sm:sr-only">WhatsApp</span></BotaoWhatsApp>
    </div>
  )
}
