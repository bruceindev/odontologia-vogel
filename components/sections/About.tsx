import { Check } from 'lucide-react'
import { ImagePlaceholder } from '@/components/ui/image-placeholder'

export default function About() {
  const points = [
    'Ambiente moderno e equipamentos de última geração',
    'Atendimento que reduz o medo de dentista, especialmente em crianças',
    'Planejamento de tratamento claro e transparente',
  ]

  return (
    <section id="sobre" className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Esquerda: Imagem */}
          <div className="w-full max-w-md lg:max-w-none mx-auto order-2 lg:order-1">
            <div className="relative group">
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-vogel-primary to-vogel-accent opacity-10 blur-xl group-hover:opacity-20 transition duration-500"></div>
              <div className="relative">
                <ImagePlaceholder 
                  label="Foto: consultório / equipamento odontológico" 
                  src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=1200"
                  aspect="aspect-[4/3]" 
                  className="shadow-sm group-hover:shadow-md transition-all duration-300 transform group-hover:scale-[1.01]" 
                />
              </div>
            </div>
          </div>

          {/* Direita: Texto */}
          <div className="flex flex-col space-y-6 text-left order-1 lg:order-2">
            <div>
              <span className="text-xs font-semibold tracking-widest text-vogel-primary uppercase block mb-3">
                Sobre a Clínica
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-vogel-deep">
                Tradição, ciência e cuidado em cada atendimento
              </h2>
            </div>
            
            <p className="text-base sm:text-lg text-vogel-gray leading-relaxed">
              A Vogel Odontologia é conduzida pelos doutores Rafael e Gustavo Vogel, que unem experiência clínica e atualização constante para oferecer tratamentos seguros, modernos e personalizados.
            </p>
            
            <p className="text-base sm:text-lg text-vogel-gray leading-relaxed">
              Localizada no centro de São Paulo, a clínica foi pensada para que cada paciente — da primeira consulta infantil ao tratamento estético adulto — se sinta acolhido e bem cuidado em um ambiente tranquilo e equipado.
            </p>

            {/* Bullets */}
            <ul className="space-y-4 pt-2">
              {points.map((point, index) => (
                <li key={index} className="flex items-start gap-3 text-left">
                  <div className="flex-shrink-0 mt-1 p-0.5 rounded-full bg-vogel-accent/15">
                    <Check className="w-4 h-4 text-vogel-primary" />
                  </div>
                  <span className="text-sm sm:text-base font-medium text-vogel-deep/90 leading-tight">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  )
}
