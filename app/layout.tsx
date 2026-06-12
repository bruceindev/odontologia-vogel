import type { Metadata } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import { LenisProvider } from '@/lib/lenis'
import './globals.css'

const font = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
})

export const metadata: Metadata = {
  title: 'Vogel Odontologia | Dr. Rafael Vogel e Dr. Gustavo Vogel',
  description: 'Clínica odontológica no centro de São Paulo. Atendimento humanizado, equipamentos modernos e excelência em odontologia geral, estética e infantil.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className={`${font.variable} h-full`}>
      <body className="bg-vogel-bg text-vogel-deep antialiased font-sans min-h-full flex flex-col">
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  )
}
