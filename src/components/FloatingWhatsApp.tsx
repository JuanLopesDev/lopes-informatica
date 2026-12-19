import { MessageCircle } from 'lucide-react'
import { WHATSAPP } from '../data/servicesData'
export default function FloatingWhatsApp() {
  return (
    <a
      href={`https://wa.me/${WHATSAPP}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="fixed bottom-6 right-6 z-40 grid h-14 w-14 place-items-center rounded-full bg-brand text-white shadow-lg"
    >
      <MessageCircle size={26} />
    </a>
  )
}
