import { ImagePlaceholder } from '@/components/ui/image-placeholder'

export default function Gallery() {
  const images = [
    { 
      label: 'Foto: sala de espera',
      src: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800'
    },
    { 
      label: 'Foto: consultório 1',
      src: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&q=80&w=800'
    },
    { 
      label: 'Foto: consultório 2',
      src: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800'
    },
    { 
      label: 'Foto: equipamentos / raio-x digital',
      src: 'https://images.unsplash.com/photo-1579684389782-64d84b5e905d?auto=format&fit=crop&q=80&w=800'
    },
  ]

  return (
    <section className="py-20 lg:py-28 bg-vogel-bg">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-widest text-vogel-primary uppercase block mb-3">
            Nosso Espaço
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-vogel-deep">
            Um ambiente pensado para o seu conforto
          </h2>
        </div>

        {/* Grid de 4 placeholders (2x2 em mobile, 4 em linha no lg) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {images.map((img, index) => (
            <div key={index} className="relative group">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-vogel-accent to-vogel-primary opacity-0 blur-md group-hover:opacity-10 transition duration-300"></div>
              <div className="relative">
                <ImagePlaceholder 
                  label={img.label} 
                  src={img.src}
                  aspect="aspect-square" 
                  className="shadow-sm group-hover:shadow transition duration-300 transform group-hover:scale-[1.01]"
                />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
