import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { ImagePlaceholder } from '@/components/ui/image-placeholder'
import { TEAM } from '@/lib/data'

export default function Team() {
  return (
    <section id="equipe" className="py-20 lg:py-28 bg-vogel-bg">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Header Centralizado */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-widest text-vogel-primary uppercase block mb-3">
            Nossa Equipe
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-vogel-deep">
            Profissionais em quem você pode confiar
          </h2>
        </div>

        {/* Grid 2 colunas */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {TEAM.map((doctor, index) => (
            <Card 
              key={index}
              className="bg-white border-vogel-border rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col h-full"
            >
              <CardHeader className="p-6 pb-4">
                <div className="relative group">
                  <ImagePlaceholder 
                    label={doctor.imageLabel} 
                    src={doctor.image}
                    aspect="aspect-square" 
                    className="shadow-sm group-hover:shadow transition duration-300"
                  />
                </div>
              </CardHeader>
              <CardContent className="p-6 pt-0 flex-grow text-left">
                <h3 className="text-xl font-bold text-vogel-deep">{doctor.name}</h3>
                <span className="text-xs font-semibold tracking-wider text-vogel-primary uppercase block mt-1 mb-3">
                  {doctor.role}
                </span>
                <p className="text-sm sm:text-base text-vogel-gray leading-relaxed">
                  {doctor.desc}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

      </div>
    </section>
  )
}
