import { MapPin, Clock, Phone } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { ImagePlaceholder } from '@/components/ui/image-placeholder'
import { CLINIC } from '@/lib/data'

export default function Location() {
  const whatsappUrl = `https://wa.me/${CLINIC.whatsapp}`

  return (
    <section id="localizacao" className="py-20 lg:py-28 bg-vogel-bg">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Esquerda: Informações */}
          <div className="flex flex-col space-y-6 text-left">
            <div>
              <span className="text-xs font-semibold tracking-widest text-vogel-primary uppercase block mb-3">
                Localização e Horários
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-vogel-deep">
                Estamos no centro de São Paulo
              </h2>
            </div>

            <div className="space-y-4">
              
              {/* Card de Endereço */}
              <Card className="bg-white border-vogel-border rounded-2xl shadow-sm hover:shadow-md transition-all duration-300">
                <CardContent className="p-5 flex items-start gap-4">
                  <div className="p-2.5 rounded-full bg-vogel-accent/10 flex-shrink-0">
                    <MapPin className="w-5 h-5 text-vogel-primary" />
                  </div>
                  <div className="text-left">
                    <h4 className="text-sm font-bold text-vogel-deep">Endereço</h4>
                    <p className="text-sm text-vogel-gray mt-1 leading-relaxed">
                      Av. Ipiranga, 919 — 13º andar, salas 1301/1302<br />
                      República, Centro — São Paulo/SP
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Card de Horário */}
              <Card className="bg-white border-vogel-border rounded-2xl shadow-sm hover:shadow-md transition-all duration-300">
                <CardContent className="p-5 flex items-start gap-4">
                  <div className="p-2.5 rounded-full bg-vogel-accent/10 flex-shrink-0">
                    <Clock className="w-5 h-5 text-vogel-primary" />
                  </div>
                  <div className="text-left">
                    <h4 className="text-sm font-bold text-vogel-deep">Horário de Funcionamento</h4>
                    <div className="text-sm text-vogel-gray mt-1 space-y-1">
                      <p>{CLINIC.hours.weekdays}</p>
                      <p>{CLINIC.hours.saturday}</p>
                      <p className="text-rose-500 font-medium">{CLINIC.hours.sunday}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Card de Contato */}
              <Card className="bg-white border-vogel-border rounded-2xl shadow-sm hover:shadow-md transition-all duration-300">
                <CardContent className="p-5 flex items-start gap-4">
                  <div className="p-2.5 rounded-full bg-vogel-accent/10 flex-shrink-0">
                    <Phone className="w-5 h-5 text-vogel-primary" />
                  </div>
                  <div className="text-left">
                    <h4 className="text-sm font-bold text-vogel-deep">WhatsApp / Telefone</h4>
                    <a 
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block text-sm text-vogel-primary hover:text-vogel-primary/80 font-bold mt-1 transition-colors duration-200"
                    >
                      {CLINIC.phone}
                    </a>
                  </div>
                </CardContent>
              </Card>

            </div>
          </div>

          {/* Direita: Mapa */}
          <div className="w-full max-w-md lg:max-w-none mx-auto">
            <div className="relative group">
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-vogel-primary to-vogel-accent opacity-10 blur-xl group-hover:opacity-20 transition duration-500"></div>
              <div className="relative">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.4429988185567!2d-46.6416629!3d-23.5435345!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce58444a7ecf31%3A0xe54e604f3237ad!2sAv.%20Ipiranga%2C%20919%20-%20Rep%C3%BAblica%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2001039-000!5e0!3m2!1spt-BR!2sbr!4v1718291000000!5m2!1spt-BR!2sbr" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-2xl shadow-sm border border-vogel-border aspect-square w-full transform group-hover:scale-[1.01] transition-all duration-300"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
