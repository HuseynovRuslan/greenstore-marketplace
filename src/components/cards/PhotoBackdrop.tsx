import { cn } from '@/lib/format'

/**
 * The photo itself, blurred, behind a photo shown whole (object-contain). Sellers' photos come in every shape (studio
 * shots are often 3:4 portrait, the boxes are 4:3 or square): the plant is never cut, and the space around it takes
 * the photo's own colours instead of empty bars. Decorative; the box around it clips the blur (overflow-hidden).
 */
export function PhotoBackdrop({ src, className }: { src: string; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn('absolute inset-0 scale-125 bg-cover bg-center blur-xl', className)}
      style={{ backgroundImage: `url(${JSON.stringify(src)})` }}
    />
  )
}
