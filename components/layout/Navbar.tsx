'use client'
import { useState, useEffect } from 'react'
import { Button, buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet'
import { Menu, Phone } from 'lucide-react'
import { CLINIC } from '@/lib/data'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'Sobre', href: '#sobre' },
    { label: 'Especialidades', href: '#especialidades' },
    { label: 'Equipe', href: '#equipe' },
    { label: 'Depoimentos', href: '#depoimentos' },
    { label: 'Localização', href: '#localizacao' },
  ]

  const whatsappUrl = `https://wa.me/${CLINIC.whatsapp}`

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md border-b border-vogel-border py-4 shadow-sm' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-baseline gap-1 group">
          <span className="text-2xl font-bold text-vogel-deep tracking-tight">{CLINIC.name.split(' ')[0]}</span>
          <span className="text-sm font-light text-vogel-primary tracking-wide">{CLINIC.name.split(' ')[1]}</span>
        </a>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-vogel-deep/80 hover:text-vogel-primary transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-4">
          <a 
            href={whatsappUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ variant: 'default' }),
              "bg-vogel-primary hover:bg-vogel-primary/95 text-white gap-2 font-medium rounded-full shadow-sm hover:shadow transition-all duration-200 cursor-pointer h-10 px-6"
            )}
          >
            <Phone className="w-4 h-4 fill-white" />
            Agendar Consulta
          </a>
        </div>

        {/* Mobile Menu (Sheet) */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger render={<Button variant="ghost" size="icon" className="text-vogel-deep hover:bg-vogel-border/50" />}>
              <Menu className="w-6 h-6" />
              <span className="sr-only">Abrir menu</span>
            </SheetTrigger>
            <SheetContent side="right" className="bg-white border-l border-vogel-border flex flex-col justify-between py-12">
              <div className="flex flex-col gap-8">
                <SheetTitle className="text-xl font-bold text-vogel-deep text-left">
                  {CLINIC.name}
                </SheetTitle>
                <nav className="flex flex-col gap-6 text-left">
                  {navLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      className="text-lg font-medium text-vogel-deep hover:text-vogel-primary transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  ))}
                </nav>
              </div>
              <div className="flex flex-col gap-4">
                <a 
                  href={whatsappUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ variant: 'default' }),
                    "bg-vogel-primary hover:bg-vogel-primary/95 text-white gap-2 font-medium w-full py-6 rounded-full shadow-sm hover:shadow transition-all duration-200 justify-center cursor-pointer"
                  )}
                >
                  <Phone className="w-4 h-4 fill-white" />
                  Agendar pelo WhatsApp
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
