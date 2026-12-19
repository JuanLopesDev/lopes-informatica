import { Phone, Mail, MapPin } from 'lucide-react'
import { services } from '../data/servicesData'
export default function Footer() {
  return (
    <footer id="contato" className="bg-ink text-ice">
      <div className="px-5 md:px-10 pt-16 pb-24 max-w-7xl mx-auto grid gap-10 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl font-black">LOPES INFORMÁTICA</p>
          <p className="mt-3 text-sm text-white/65">
            Assistência técnica no Retiro, atendendo Volta Redonda e Barra Mansa
          </p>
        </div>
        <ul className="space-y-1.5 text-sm text-white/75">
          {services.map(s => (
            <li key={s.id}>{s.title}</li>
          ))}
        </ul>
        <ul className="space-y-3 text-sm">
          <li className="flex items-center gap-2">
            <Phone size={16} className="text-brand" />
            (24) 99935-7885
          </li>
          <li className="flex items-center gap-2 break-all">
            <Mail size={16} className="text-brand" />
            juan.lopes.silverio@ugb.edu.br
          </li>
          <li className="flex items-center gap-2">
            <MapPin size={16} className="text-brand" />
            Retiro, Volta Redonda - RJ
          </li>
        </ul>
      </div>
    </footer>
  )
}
