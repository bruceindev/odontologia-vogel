import { Star, ShieldCheck, HeartHandshake, Baby } from 'lucide-react'
import { CLINIC } from '@/lib/data'

export default function Trust() {
  const items = [
    {
      icon: Star,
      text: `${CLINIC.rating.toFixed(1)} estrelas — ${CLINIC.reviewCount} avaliações`,
    },
    {
      icon: ShieldCheck,
      text: 'Equipamentos modernos',
    },
    {
      icon: HeartHandshake,
      text: 'Atendimento humanizado',
    },
    {
      icon: Baby,
      text: 'Especialistas em odontopediatria',
    },
  ]

  return (
    <section className="bg-white border-y border-vogel-border py-8 md:py-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 justify-items-center">
          {items.map((item, index) => {
            const IconComponent = item.icon
            return (
              <div
                key={index}
                className="flex items-center gap-3 text-left w-full max-w-[280px]"
              >
                <div className="flex-shrink-0 p-2.5 rounded-full bg-vogel-accent/10">
                  <IconComponent className="w-5 h-5 text-vogel-primary" />
                </div>
                <span className="text-sm font-semibold text-vogel-deep leading-tight">
                  {item.text}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
