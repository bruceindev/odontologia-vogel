import { Phone } from 'lucide-react'
import { CLINIC } from '@/lib/data'

export default function Footer() {
  const whatsappUrl = `https://wa.me/${CLINIC.whatsapp}`

  return (
    <footer className="bg-white border-t border-vogel-border py-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pb-8 border-b border-vogel-border">
          {/* Esquerda: Nome e Sócios */}
          <div className="max-w-md">
            <h3 className="font-bold text-vogel-deep text-lg">{CLINIC.name}</h3>
            <p className="text-sm text-vogel-gray mt-1">
              {CLINIC.doctors.join(' e ')}
            </p>
          </div>

          {/* Centro: Endereço Resumido */}
          <div className="max-w-xs">
            <p className="text-sm text-vogel-gray font-medium">Endereço</p>
            <p className="text-sm text-vogel-deep/80 mt-1 leading-relaxed">
              Av. Ipiranga, 919 — República / Centro<br />São Paulo - SP
            </p>
          </div>

          {/* Direita: Contato WhatsApp */}
          <div className="flex flex-col items-start md:items-end">
            <p className="text-sm text-vogel-gray font-medium">Fale conosco</p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-vogel-primary hover:text-vogel-primary/80 font-medium text-sm mt-1 transition-colors duration-200"
            >
              <Phone className="w-4 h-4 fill-vogel-primary" />
              {CLINIC.phone}
            </a>
          </div>
        </div>

        {/* Rodapé inferior */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pt-8 text-xs text-vogel-gray">
          <p>© {new Date().getFullYear()} {CLINIC.name}. Todos os direitos reservados.</p>
          <p className="flex gap-4">
            <span className="text-vogel-deep/40">Dr. Rafael Vogel · CRO-SP 123456</span>
            <span className="text-vogel-deep/40">Dr. Gustavo Vogel · CRO-SP 654321</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
