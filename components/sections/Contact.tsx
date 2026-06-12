import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Phone } from 'lucide-react'
import { CLINIC } from '@/lib/data'

export default function Contact() {
  const whatsappUrl = `https://wa.me/${CLINIC.whatsapp}`

  return (
    <section className="bg-vogel-deep text-white py-20 lg:py-24 relative overflow-hidden">
      {/* Elemento decorativo de fundo sutil */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-vogel-primary/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <div className="max-w-2xl mx-auto space-y-8">
          
          {/* H2 */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
            Pronto para cuidar do seu sorriso?
          </h2>

          {/* Paragraph */}
          <p className="text-base sm:text-lg text-white/80 leading-relaxed">
            Agende sua consulta com o Dr. Rafael Vogel ou Dr. Gustavo Vogel e descubra um atendimento odontológico diferenciado.
          </p>

          {/* CTA */}
          <div className="flex flex-col items-center justify-center space-y-4 pt-4">
            <a 
              href={whatsappUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: 'default', size: 'lg' }),
                "bg-vogel-accent hover:bg-vogel-accent/90 text-vogel-deep font-bold px-10 py-7 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 text-lg gap-3 justify-center cursor-pointer"
              )}
            >
              <Phone className="w-5 h-5 fill-vogel-deep text-vogel-deep" />
              Falar no WhatsApp
            </a>
            
            {/* Texto pequeno abaixo */}
            <p className="text-xs sm:text-sm text-white/60 tracking-wider font-semibold uppercase">
              Atendimento de Segunda a Sábado
            </p>
          </div>

        </div>
      </div>
    </section>
  )
}
