'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'

type Axis = 'x' | 'y' | null

/** How far an edge is stretched: the outermost 0.25 % of the photo (a few pixels) fills each side. */
const STRETCH = '40000%'

/**
 * Fills the room around a photo shown whole (object-contain) by stretching the photo's own outer edge: a 3:4
 * studio shot in a 4:3 box gets its left and right edge carried out to the box's sides, row by row, so its
 * background simply goes on (Dec 2026, after a blurred copy looked muddy on the sides). A wide photo in a square
 * box gets its top and bottom edge instead. It finds the photo next to it in the same box, waits for it to load
 * (lazy photos stay lazy), and picks the sides from the photo's and the box's shapes (again when the box resizes).
 * Decorative and empty until then; the box clips it (overflow-hidden).
 */
export function PhotoBackdrop({ src }: { src: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [axis, setAxis] = useState<Axis>(null)

  useEffect(() => {
    const box = ref.current?.parentElement
    const img = box?.querySelector('img')
    if (!box || !img) return
    const measure = () => {
      if (!img.naturalWidth || !img.naturalHeight || !box.clientWidth || !box.clientHeight) return
      const photo = img.naturalWidth / img.naturalHeight
      const frame = box.clientWidth / box.clientHeight
      const next: Axis = photo < frame * 0.99 ? 'x' : photo > frame * 1.01 ? 'y' : null
      setAxis(next)
      // The photo's own outer edge fades into the fill over a few pixels, so no seam shows where they meet.
      const share = next === 'x' ? photo / frame : next === 'y' ? frame / photo : 1
      const start = ((1 - share) / 2) * 100
      const end = 100 - start
      const feather = Math.min(2.5, share * 3)
      const mask = next
        ? `linear-gradient(${next === 'x' ? 'to right' : 'to bottom'}, transparent ${start}%, black ${start + feather}%, black ${end - feather}%, transparent ${end}%)`
        : ''
      img.style.maskImage = mask
      img.style.setProperty('-webkit-mask-image', mask)
    }
    if (img.complete) measure()
    img.addEventListener('load', measure)
    const observer = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(measure)
    observer?.observe(box)
    return () => {
      img.removeEventListener('load', measure)
      observer?.disconnect()
      img.style.maskImage = ''
      img.style.removeProperty('-webkit-mask-image')
    }
  }, [src])

  const image = `url(${JSON.stringify(src)})`
  const side = (position: string): CSSProperties => ({
    backgroundImage: image,
    backgroundRepeat: 'no-repeat',
    backgroundSize: axis === 'x' ? `${STRETCH} 100%` : `100% ${STRETCH}`,
    backgroundPosition: position,
  })

  return (
    <span ref={ref} aria-hidden className="absolute inset-0">
      {/* A soft blur hides the lines a branch touching the edge would draw; the halves reach past the box so the
          blur never fades at its sides. */}
      {axis === 'x' && (
        <>
          <span className="absolute -inset-y-3 -left-3 w-[calc(50%+12px)] blur-[10px]" style={side('left center')} />
          <span className="absolute -inset-y-3 -right-3 w-[calc(50%+12px)] blur-[10px]" style={side('right center')} />
        </>
      )}
      {axis === 'y' && (
        <>
          <span className="absolute -inset-x-3 -top-3 h-[calc(50%+12px)] blur-[10px]" style={side('center top')} />
          <span className="absolute -inset-x-3 -bottom-3 h-[calc(50%+12px)] blur-[10px]" style={side('center bottom')} />
        </>
      )}
    </span>
  )
}
