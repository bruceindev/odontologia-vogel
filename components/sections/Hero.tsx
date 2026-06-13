import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { ImagePlaceholder } from '@/components/ui/image-placeholder'
import { Star, ArrowRight, Phone } from 'lucide-react'
import { CLINIC } from '@/lib/data'

export default function Hero() {
  const whatsappUrl = `https://wa.me/${CLINIC.whatsapp}`

  return (
    <section className="relative min-h-[90vh] flex items-center bg-gradient-to-b from-vogel-bg to-white pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Esquerda: Texto e Ações */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6 lg:space-y-8 max-w-2xl">
            
            {/* Google Rating Badge */}
            <Badge variant="secondary" className="bg-white/80 backdrop-blur border border-vogel-border text-vogel-deep px-4 py-2 rounded-full flex items-center gap-2 hover:bg-white transition-all duration-300">
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                ))}
              </div>
              <span className="text-xs font-semibold tracking-wide">
                {CLINIC.rating.toFixed(1)} — {CLINIC.reviewCount} avaliações no Google
              </span>
            </Badge>

            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-vogel-deep leading-[1.1] md:leading-[1.15]">
              Sorrisos cuidados com <span className="text-vogel-primary">ciência</span>, conforto e confiança
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg text-vogel-gray leading-relaxed max-w-xl">
              Há anos cuidando da saúde bucal de famílias no centro de São Paulo, com equipamentos modernos e atendimento humanizado para todas as idades.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <a 
                href={whatsappUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: 'default', size: 'lg' }),
                  "bg-vogel-primary hover:bg-vogel-primary/95 text-white gap-2 font-medium px-8 py-6 rounded-full shadow-md hover:shadow-lg transition-all duration-300 text-base justify-center cursor-pointer"
                )}
              >
                <Phone className="w-5 h-5 fill-white" />
                Agendar pelo WhatsApp
              </a>
              <a 
                href="#especialidades"
                className={cn(
                  buttonVariants({ variant: 'outline', size: 'lg' }),
                  "border-vogel-border hover:bg-vogel-bg text-vogel-deep gap-2 font-medium px-8 py-6 rounded-full transition-all duration-300 text-base justify-center cursor-pointer"
                )}
              >
                Conhecer Especialidades
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

          </div>

          {/* Direita: Imagem de Destaque */}
          <div className="lg:col-span-5 w-full max-w-md lg:max-w-none mx-auto">
            <div className="relative group">
              {/* Moldura de fundo sutil */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-vogel-accent to-vogel-primary opacity-10 blur-xl group-hover:opacity-20 transition duration-500"></div>
              <div className="relative">
                <ImagePlaceholder 
                  label="Foto: fachada ou recepção da clínica" 
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1200"
                  aspect="aspect-[4/5]" 
                  className="shadow-md group-hover:shadow-lg transition-all duration-300 transform group-hover:scale-[1.01]" 
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
