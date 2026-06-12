import { Star, Quote } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { CLINIC, TESTIMONIALS } from '@/lib/data'

export default function Testimonials() {
  return (
    <section id="depoimentos" className="py-20 lg:py-28 bg-white border-y border-vogel-border">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center">
          <span className="text-xs font-semibold tracking-widest text-vogel-primary uppercase block mb-3">
            Depoimentos
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-vogel-deep mb-4">
            O que nossos pacientes dizem
          </h2>
          <Badge variant="secondary" className="bg-vogel-bg border border-vogel-border text-vogel-deep px-4 py-2 rounded-full flex items-center gap-2">
            <div className="flex text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
              ))}
            </div>
            <span className="text-xs font-semibold tracking-wide">
              {CLINIC.rating.toFixed(1)} — baseado em {CLINIC.reviewCount} avaliações no Google
            </span>
          </Badge>
        </div>

        {/* Grid 3 colunas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, index) => (
            <Card 
              key={index}
              className="bg-vogel-bg border-vogel-border rounded-2xl shadow-sm flex flex-col justify-between h-full relative p-6 sm:p-8 hover:shadow-md transition-all duration-300"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-vogel-accent/30 pointer-events-none" />
              
              <CardContent className="p-0 flex flex-col justify-between h-full text-left">
                {/* Estrelas */}
                <div className="flex text-amber-500 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                  ))}
                </div>

                {/* Texto em Itálico */}
                <p className="text-sm sm:text-base italic text-vogel-gray leading-relaxed mb-6 flex-grow">
                  "{testimonial.text}"
                </p>

                {/* Autor */}
                <div className="mt-auto">
                  <p className="text-sm font-bold text-vogel-deep">
                    {testimonial.author}
                  </p>
                  <p className="text-xs text-vogel-primary font-semibold mt-0.5">
                    Paciente Verificado
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

      </div>
    </section>
  )
}
