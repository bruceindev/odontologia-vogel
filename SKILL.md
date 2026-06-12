# SKILL: Vogel Odontologia — Protótipo Institucional
> Antigravity IDE · Next.js 15 + shadcn/ui + Lenis Smooth Scroll
> Código limpo, sem overengineering — protótipo de apresentação comercial

---

## 🎯 CONTEXTO DO PROJETO

**Clínica:** Vogel Clínica Odontológica — Dr. Rafael Vogel, Dr. Gustavo Vogel e equipe  
**Endereço:** Av. Ipiranga, 919 — 13º andar, salas 1301/1302, República, Centro — São Paulo/SP  
**Telefone/WhatsApp:** (11) 98326-4021  
**Avaliação:** ⭐ 5.0 (145 avaliações no Google)  
**Horário:**
```
Segunda a Sexta: 09:00 – 19:00
Sábado:          09:00 – 12:00
Domingo:         Fechado
```

**Posicionamento:** Clínica de dois sócios (pai/filho — Rafael e Gustavo), ambiente moderno,
equipamentos novos, atendimento humanizado, forte em odontopediatria e reabilitação estética.
Avaliações destacam: confiança, paciência, ambiente acolhedor para crianças, equipamentos de ponta.

**Objetivo do protótipo:** Apresentação "boquiaberto" — algo que comunique seriedade médica +
modernidade, para enviar via e-mail/WhatsApp ao Dr. Rafael Vogel.

---

## 🏗️ STACK OBRIGATÓRIA

```
Next.js 15 (App Router)
TypeScript
Tailwind CSS v4
shadcn/ui (componentes base)
Lenis (smooth scroll)
Lucide React (ícones)
```

**Regra de ouro: SEM OVERENGINEERING**
- Sem Framer Motion (Lenis + transições CSS já bastam)
- Sem state management (Zustand/Redux) — não há necessidade
- Sem CMS, sem banco de dados, sem API routes
- Componentes simples, props tipadas, zero abstração prematura
- Se uma seção pode ser um único arquivo `.tsx` de 80 linhas, não quebre em 5 arquivos

---

## 🎨 DESIGN SYSTEM

### Paleta de Cores
```css
/* Base — clínica = limpeza, confiança, saúde */
--vogel-white:    #FFFFFF;
--vogel-bg:       #F7FAFC;   /* off-white azulado, fundo principal */
--vogel-deep:     #0F2A3D;   /* azul petróleo escuro — headings, navbar */
--vogel-primary:  #2B6CB0;   /* azul médio — CTAs, links, ícones */
--vogel-accent:   #4FD1C5;   /* teal/menta suave — destaques, hover */
--vogel-gray:     #64748B;   /* texto secundário */
--vogel-border:   #E2E8F0;   /* bordas sutis */
```

### Tipografia
```
Font: "Plus Jakarta Sans" ou "Inter" (Google Fonts via next/font)
Headings: font-weight 700, letter-spacing -0.01em, cor --vogel-deep
Body: font-weight 400, line-height 1.7, cor --vogel-gray
Labels/tags: uppercase, text-xs, tracking-widest, font-semibold, cor --vogel-primary
```

### Estética Visual
- Fundo claro (`--vogel-bg`), NÃO dark mode — clínica = clareza, higiene, confiança
- Cards com `shadow-sm` suave + `border border-vogel-border` + `rounded-2xl`
- Ícones em círculos com fundo `--vogel-accent`/10 e ícone `--vogel-primary`
- Espaçamento generoso (`py-20 lg:py-28`) — sensação de "respiro", clínica premium
- Sem gradientes saturados — no máximo um gradiente sutil `--vogel-bg → white` no hero
- Transições simples: `transition-all duration-300 ease-out`, hover com leve `scale-[1.02]` ou `shadow-md`

---

## 🖼️ IMAGENS — INSTRUÇÕES IMPORTANTES

**Não gerar imagens.** Para cada seção que precisa de imagem, criar um componente
`<ImagePlaceholder />` reutilizável:

```tsx
// components/ui/image-placeholder.tsx
interface ImagePlaceholderProps {
  label: string
  aspect?: string // ex: "aspect-[4/3]", "aspect-square", "aspect-video"
  className?: string
}

export function ImagePlaceholder({ label, aspect = 'aspect-[4/3]', className = '' }: ImagePlaceholderProps) {
  return (
    <div className={`${aspect} ${className} rounded-2xl bg-gradient-to-br from-[#E2E8F0] to-[#F7FAFC] border border-dashed border-[#CBD5E0] flex items-center justify-center`}>
      <span className="text-sm text-[#94A3B8] font-medium px-4 text-center">{label}</span>
    </div>
  )
}
```

Usar com labels descritivos em todas as seções, por exemplo:
- `<ImagePlaceholder label="Foto: recepção da clínica" />`
- `<ImagePlaceholder label="Foto: Dr. Rafael Vogel" aspect="aspect-square" />`
- `<ImagePlaceholder label="Foto: consultório / equipamento" />`

Isso permite que o Ryan troque por `next/image` depois com fotos reais, sem refatorar layout.

---

## 📁 ESTRUTURA DE ARQUIVOS

```
vogel-odontologia/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   │
│   ├── ui/
│   │   └── image-placeholder.tsx
│   │
│   └── sections/
│       ├── Hero.tsx
│       ├── Trust.tsx          # selos de confiança (5.0 estrelas, etc)
│       ├── About.tsx          # apresentação da clínica
│       ├── Team.tsx           # Dr. Rafael + Dr. Gustavo
│       ├── Services.tsx       # especialidades
│       ├── Gallery.tsx        # fotos do espaço (placeholders)
│       ├── Testimonials.tsx   # depoimentos
│       ├── Location.tsx       # endereço + horário + mapa
│       └── Contact.tsx        # CTA WhatsApp
│
└── lib/
    ├── lenis.tsx
    └── data.ts
```

---

## 🔧 SETUP INICIAL

```bash
npx create-next-app@latest vogel-odontologia --typescript --tailwind --app --src-dir=false
cd vogel-odontologia
npm install lenis lucide-react
npx shadcn@latest init
npx shadcn@latest add button card badge
```

### Lenis Provider (`lib/lenis.tsx`)
```tsx
'use client'
import { createContext, useEffect, useRef } from 'react'
import Lenis from 'lenis'

export function LenisProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    lenisRef.current = lenis

    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)

    return () => lenis.destroy()
  }, [])

  return <>{children}</>
}
```

### Root Layout (`app/layout.tsx`)
```tsx
import type { Metadata } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import { LenisProvider } from '@/lib/lenis'
import './globals.css'

const font = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-sans' })

export const metadata: Metadata = {
  title: 'Vogel Odontologia | Dr. Rafael Vogel e Dr. Gustavo Vogel',
  description: 'Clínica odontológica no centro de São Paulo. Atendimento humanizado, equipamentos modernos e excelência em odontologia geral, estética e infantil.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={font.variable}>
      <body className="bg-[#F7FAFC] text-[#0F2A3D] antialiased font-sans">
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  )
}
```

---

## 📄 SEÇÕES — ESPECIFICAÇÃO DETALHADA

### NAVBAR
```
- Fixed top-0, z-50
- bg-white/80 backdrop-blur-md, border-b border-vogel-border ao scrollar
- Logo: "Vogel" (bold, --vogel-deep) + "Odontologia" (font-light, menor, ao lado)
- Links: Sobre · Especialidades · Equipe · Depoimentos · Localização
- CTA: "Agendar Consulta" (botão --vogel-primary, ícone WhatsApp, abre wa.me)
- Mobile: Sheet do shadcn com mesmo conteúdo
```

### HERO
```
- min-h-[90vh], flex centrado
- Background: --vogel-bg com leve gradiente para white
- Layout: 2 colunas em lg (texto esq | imagem dir), 1 coluna mobile

- Esquerda:
  [BADGE] "⭐ 5.0 — Avaliação de 145 pacientes no Google"
  [H1]    "Sorrisos cuidados com ciência, conforto e confiança"
  [P]     "Há anos cuidando da saúde bucal de famílias no centro de São Paulo, com equipamentos modernos e atendimento humanizado para todas as idades."
  [CTAs]  "Agendar pelo WhatsApp" (preenchido, --vogel-primary) 
          + "Conhecer Especialidades" (outline)

- Direita:
  <ImagePlaceholder label="Foto: fachada ou recepção da clínica" aspect="aspect-[4/5]" />
```

### TRUST (faixa de confiança)
```
- Faixa fina, bg-white, border-y border-vogel-border
- 4 itens em linha (grid 4 cols, wrap em mobile):
  · Star icon  → "5.0 estrelas — 145 avaliações"
  · ShieldCheck → "Equipamentos modernos"
  · HeartHandshake → "Atendimento humanizado"
  · Baby icon  → "Especialistas em odontopediatria"
- Texto pequeno, cor --vogel-gray, ícone --vogel-primary
```

### ABOUT
```
- Layout 2 colunas: imagem esq | texto dir

- <ImagePlaceholder label="Foto: consultório / equipamento odontológico" />

- Texto:
  [LABEL] "SOBRE A CLÍNICA"
  [H2]    "Tradição, ciência e cuidado em cada atendimento"
  [P]     "A Vogel Odontologia é conduzida pelos doutores Rafael e Gustavo Vogel, 
           que unem experiência clínica e atualização constante para oferecer 
           tratamentos seguros, modernos e personalizados."
  [P]     "Localizada no centro de São Paulo, a clínica foi pensada para que cada 
           paciente — da primeira consulta infantil ao tratamento estético adulto — 
           se sinta acolhido e bem cuidado em um ambiente tranquilo e equipado."

- 3 bullets com Check icon:
  · Ambiente moderno e equipamentos de última geração
  · Atendimento que reduz o medo de dentista, especialmente em crianças
  · Planejamento de tratamento claro e transparente
```

### TEAM
```
- Header centralizado:
  [LABEL] "NOSSA EQUIPE"
  [H2]    "Profissionais que você pode confiar"

- Grid 2 colunas (cards):

  Card 1:
    <ImagePlaceholder label="Foto: Dr. Rafael Vogel" aspect="aspect-square" />
    Nome: "Dr. Rafael Vogel"
    Especialidade: "Cirurgião-Dentista"
    Descrição: "Reconhecido pelos pacientes pela atenção, escuta e cuidado em 
                cada etapa do tratamento."

  Card 2:
    <ImagePlaceholder label="Foto: Dr. Gustavo Vogel" aspect="aspect-square" />
    Nome: "Dr. Gustavo Vogel"
    Especialidade: "Cirurgião-Dentista"
    Descrição: "Especializado em reabilitação estética e atendimento odontopediátrico, 
                com foco em resultados naturais e duradouros."

- Cards: rounded-2xl, shadow-sm, border vogel-border, padding generoso
```

### SERVICES (Especialidades)
```
- Header:
  [LABEL] "ESPECIALIDADES"
  [H2]    "Tratamentos completos para toda a família"

- Grid 3 colunas (lg) / 2 (md) / 1 (mobile) — shadcn Card

  1. Odontologia Geral
     Ícone: Stethoscope
     Desc: "Check-ups, limpeza, restaurações e prevenção para manter sua saúde bucal em dia."

  2. Odontopediatria
     Ícone: Baby
     Desc: "Atendimento especializado para crianças, com paciência e ambiente acolhedor."

  3. Estética Dental
     Ícone: Sparkles
     Desc: "Clareamento, lentes de contato dental e harmonização do sorriso."

  4. Ortodontia
     Ícone: Smile
     Desc: "Alinhamento dental com aparelhos modernos para todas as idades."

  5. Implantodontia
     Ícone: Activity
     Desc: "Reposição de dentes perdidos com implantes de alta qualidade e segurança."

  6. Reabilitação Oral
     Ícone: ShieldCheck
     Desc: "Tratamentos completos para restaurar função e estética do sorriso."

- Cada card: ícone em círculo (bg --vogel-accent/10, ícone --vogel-primary),
  título font-semibold, descrição --vogel-gray, hover: shadow-md + translateY(-2px)
```

### GALLERY
```
- Header:
  [LABEL] "NOSSO ESPAÇO"
  [H2]    "Um ambiente pensado para o seu conforto"

- Grid de 4 placeholders (2x2 em mobile, 4 em linha no lg):
  · <ImagePlaceholder label="Foto: sala de espera" />
  · <ImagePlaceholder label="Foto: consultório 1" />
  · <ImagePlaceholder label="Foto: consultório 2" />
  · <ImagePlaceholder label="Foto: equipamentos / raio-x digital" />

- Todos aspect-square, rounded-2xl, gap-4
```

### TESTIMONIALS
```
- bg-white, border-y border-vogel-border

- Header:
  [LABEL] "DEPOIMENTOS"
  [H2]    "O que nossos pacientes dizem"
  [BADGE] "⭐⭐⭐⭐⭐ 5.0 — baseado em 145 avaliações no Google"

- Grid 3 colunas com cards de depoimento (paráfrase das avaliações reais, SEM citação literal):

  1. "Paciente elogiou o profissionalismo da equipe e destacou o ambiente 
      moderno, organizado e com equipamentos de alta qualidade."
     — Avaliação Google ⭐⭐⭐⭐⭐

  2. "Mãe relatou que o filho de 9 anos se sentiu à vontade durante o 
      tratamento, destacando a paciência e segurança transmitidas pelo 
      profissional."
     — Avaliação Google ⭐⭐⭐⭐⭐

  3. "Paciente destacou ter perdido o medo de dentista após o atendimento, 
      elogiando o ambiente agradável e a higiene do local."
     — Avaliação Google ⭐⭐⭐⭐⭐

- Cada card: ícone Quote (--vogel-accent), texto itálico --vogel-gray, 
  estrelas no topo, rounded-2xl, shadow-sm
```

### LOCATION
```
- Layout 2 colunas: informações esq | mapa dir

- Esquerda:
  [LABEL] "LOCALIZAÇÃO E HORÁRIOS"
  [H2]    "Estamos no centro de São Paulo"

  Card de endereço (ícone MapPin):
    "Av. Ipiranga, 919 — 13º andar, salas 1301/1302
     República, Centro — São Paulo/SP"

  Card de horário (ícone Clock):
    Segunda a Sexta: 09:00 – 19:00
    Sábado: 09:00 – 12:00
    Domingo: Fechado

  Card de contato (ícone Phone):
    (11) 98326-4021

- Direita:
  <ImagePlaceholder label="Mapa: Google Maps embed (Av. Ipiranga, 919)" aspect="aspect-square" />
  
  → Comentário no código: substituir por <iframe> do Google Maps embed
    quando for usar em produção.
```

### CONTACT (CTA Final)
```
- bg-vogel-deep (#0F2A3D), texto branco
- Centralizado, py-20

  [H2]    "Pronto para cuidar do seu sorriso?"
  [P]     "Agende sua consulta com o Dr. Rafael Vogel ou Dr. Gustavo Vogel 
           e descubra um atendimento odontológico diferenciado."
  [CTA]   "Falar no WhatsApp" 
          → href="https://wa.me/5511983264021" 
          → botão grande, bg --vogel-accent, texto --vogel-deep, ícone WhatsApp

  [Texto pequeno abaixo] "Atendimento de Segunda a Sábado"
```

### FOOTER
```
- bg-white, border-t border-vogel-border, py-10
- Layout simples, 1 linha em desktop:
  · Esquerda: "Vogel Odontologia — Dr. Rafael Vogel e Dr. Gustavo Vogel"
  · Centro: endereço resumido
  · Direita: telefone + ícone WhatsApp

- Bottom: "© 2026 Vogel Odontologia. Todos os direitos reservados."
```

---

## ⚙️ DADOS ESTÁTICOS (`lib/data.ts`)

```ts
export const CLINIC = {
  name: 'Vogel Odontologia',
  doctors: ['Dr. Rafael Vogel', 'Dr. Gustavo Vogel'],
  phone: '(11) 98326-4021',
  whatsapp: '5511983264021',
  rating: 5.0,
  reviewCount: 145,
  address: 'Av. Ipiranga, 919 — 13º andar, salas 1301/1302, República, Centro, São Paulo - SP',
  hours: {
    weekdays: '09:00 – 19:00',
    saturday: '09:00 – 12:00',
    sunday: 'Fechado',
  },
}

export const SERVICES = [
  { icon: 'Stethoscope', title: 'Odontologia Geral', desc: '...' },
  { icon: 'Baby',        title: 'Odontopediatria',    desc: '...' },
  { icon: 'Sparkles',    title: 'Estética Dental',    desc: '...' },
  { icon: 'Smile',       title: 'Ortodontia',         desc: '...' },
  { icon: 'Activity',    title: 'Implantodontia',     desc: '...' },
  { icon: 'ShieldCheck', title: 'Reabilitação Oral',  desc: '...' },
]
```

---

## 🚫 REGRAS INVIOLÁVEIS

1. **Light mode apenas** — clínica = limpeza, claridade, confiança médica
2. **Sem Framer Motion / animações complexas** — Lenis + `transition-all` do Tailwind bastam
3. **Sem dados fictícios de prêmios/certificações** que não foram fornecidos
4. **Depoimentos: sempre paráfrase**, nunca cópia literal das reviews do Google
5. **Todas as imagens via `<ImagePlaceholder />`** — nenhuma imagem real ou gerada
6. **WhatsApp real:** `https://wa.me/5511983264021` em todos os CTAs
7. **Código simples e direto** — se parece complexo demais para um protótipo, simplifique
8. **Mobile-first**, breakpoints padrão Tailwind (`sm md lg xl`)
9. **TypeScript estrito** — sem `any`

---

## ✅ CHECKLIST DE ENTREGA

- [ ] Lenis funcionando (scroll suave perceptível)
- [ ] Navbar fixa com blur ao scrollar
- [ ] Todas as 9 seções implementadas (Hero → Footer)
- [ ] `<ImagePlaceholder />` usado em todos os espaços de imagem, com labels claros
- [ ] CTA WhatsApp funcional em Navbar, Hero e Contact
- [ ] Depoimentos em paráfrase (não cópia literal)
- [ ] Responsivo em 375px / 768px / 1280px
- [ ] `tsc --noEmit` sem erros
- [ ] `next build` sem warnings

---

## 💬 OBSERVAÇÃO FINAL PARA O IDE

Protótipo para apresentação direta ao Dr. Rafael Vogel via WhatsApp/e-mail.
A primeira impressão precisa comunicar **seriedade médica + modernidade visual**
em poucos segundos de scroll. Priorize: legibilidade, espaçamento generoso,
hierarquia clara de informação. Evite qualquer elemento que pareça "site genérico
de template" — o badge de 5.0 estrelas e os depoimentos reais (parafraseados)
são o maior diferencial de credibilidade e devem ter destaque visual.