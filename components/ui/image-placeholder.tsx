interface ImagePlaceholderProps {
  label: string
  aspect?: string // ex: "aspect-[4/3]", "aspect-square", "aspect-video"
  className?: string
  src?: string
}

export function ImagePlaceholder({ label, aspect = 'aspect-[4/3]', className = '', src }: ImagePlaceholderProps) {
  if (src) {
    return (
      <div className={`${aspect} ${className} relative overflow-hidden rounded-2xl bg-vogel-bg border border-vogel-border`}>
        <img
          src={src}
          alt={label}
          className="w-full h-full object-cover select-none"
          loading="lazy"
        />
      </div>
    )
  }

  return (
    <div className={`${aspect} ${className} rounded-2xl bg-gradient-to-br from-[#E2E8F0] to-[#F7FAFC] border border-dashed border-[#CBD5E0] flex items-center justify-center`}>
      <span className="text-sm text-[#94A3B8] font-medium px-4 text-center">{label}</span>
    </div>
  )
}
