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
