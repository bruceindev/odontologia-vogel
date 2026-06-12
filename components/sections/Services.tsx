import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import * as Icons from 'lucide-react'
import { SERVICES } from '@/lib/data'

export default function Services() {
  return (
    <section id="especialidades" className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-widest text-vogel-primary uppercase block mb-3">
            Especialidades
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-vogel-deep">
            Tratamentos completos para toda a família
          </h2>
        </div>

        {/* Grid 3 colunas (lg) / 2 (md) / 1 (mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => {
            // Pegar dinamicamente o ícone do Lucide React
            const IconComponent = (Icons as any)[service.icon] || Icons.HelpCircle

            return (
              <Card 
                key={index}
                className="bg-vogel-bg border-vogel-border rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 text-left flex flex-col h-full"
              >
                <CardHeader className="p-6 pb-2">
                  <div className="w-12 h-12 rounded-full bg-vogel-accent/10 flex items-center justify-center mb-4">
                    <IconComponent className="w-6 h-6 text-vogel-primary" />
                  </div>
                  <CardTitle className="text-xl font-bold text-vogel-deep">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 pt-2 flex-grow">
                  <p className="text-sm sm:text-base text-vogel-gray leading-relaxed">
                    {service.desc}
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </div>

      </div>
    </section>
  )
}
