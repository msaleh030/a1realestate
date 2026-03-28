import { cn } from '@/lib/utils'

interface BadgeProps {
  variant: 'rent' | 'sale' | 'featured' | 'type'
  children: React.ReactNode
  className?: string
}

export default function Badge({ variant, children, className }: BadgeProps) {
  const variants = {
    rent: 'bg-navy text-white',
    sale: 'bg-gold text-navy',
    featured: 'bg-green-600 text-white',
    type: 'bg-white/20 text-white backdrop-blur-sm',
  }

  return (
    <span
      className={cn(
        'text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wide',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  )
}
