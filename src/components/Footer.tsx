import { Mail, MapPin, MessageCircle } from 'lucide-react'

const email = 'juan.lopes.silverio@gmail.com'

export default function Footer() {
  return (
    <footer id="contato" className="bg-ink text-ice">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1fr_auto] md:gap-16 md:px-10 md:py-20">
        <div>
          <p className="font-display text-2xl font-black tracking-tight">LOPES INFORMÁTICA</p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-white/65">
            Assistência técnica no Retiro, com atendimento em Volta Redonda e Barra Mansa.
          </p>
          <p className="mt-6 text-sm text-white/75">
            Manutenção de computadores · Montagem de PCs · Impressoras
          </p>
        </div>

        <div className="min-w-0 md:w-80">
          <h2 className="text-sm font-bold uppercase tracking-widest text-white/55">Entre em contato</h2>
          <div className="mt-5 space-y-4">
            <a href="https://wa.me/5524999357885" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm transition-colors hover:text-blue-300 sm:text-base">
              <MessageCircle size={19} className="shrink-0 text-blue-400" aria-hidden="true" />
              WhatsApp: (24) 99935-7885
            </a>
            <a href={`mailto:${email}`} className="flex min-w-0 items-center gap-3 text-sm transition-colors hover:text-blue-300 sm:text-base">
              <Mail size={19} className="shrink-0 text-blue-400" aria-hidden="true" />
              <span className="min-w-0 break-all">{email}</span>
            </a>
            <p className="flex items-center gap-3 text-sm text-white/75 sm:text-base">
              <MapPin size={19} className="shrink-0 text-blue-400" aria-hidden="true" />
              Retiro, Volta Redonda - RJ
            </p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-5 py-5 text-xs text-white/45 md:px-10">
          <span>© {new Date().getFullYear()} Lopes Informática</span>
          <span>Volta Redonda e Barra Mansa, RJ</span>
        </div>
      </div>
    </footer>
  )
}
