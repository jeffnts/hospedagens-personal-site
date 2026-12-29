// Adaptado de https://ui.aceternity.com/components/text-hover-effect
import { useId, useRef } from 'react'

export function TextHoverEffect({ text }: { text: string }) {
  const id = useId()
  const mask = useRef<SVGRadialGradientElement>(null)

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1000 124"
      className="group mx-auto mt-14 w-full max-w-[1200px] select-none"
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect()
        mask.current?.setAttribute('cx', `${100 * (event.clientX - rect.left) / rect.width}%`)
        mask.current?.setAttribute('cy', `${100 * (event.clientY - rect.top) / rect.height}%`)
      }}
    >
      <defs>
        <linearGradient id={id + '-color'}>
          <stop stopColor="#5ce2c6" />
          <stop offset=".5" stopColor="#a5b4fc" />
          <stop offset="1" stopColor="#38bdf8" />
        </linearGradient>
        <radialGradient id={id + '-light'} ref={mask} gradientUnits="userSpaceOnUse" r="34%">
          <stop stopColor="white" />
          <stop offset="1" stopColor="black" />
        </radialGradient>
        <mask id={id + '-mask'}>
          <rect width="100%" height="100%" fill={`url(#${id}-light)`} />
        </mask>
        <text id={id} x="4" y="104" textLength="992" lengthAdjust="spacingAndGlyphs" fontSize="134" fontWeight="850" letterSpacing="-5">{text}</text>
      </defs>
      <use href={'#' + id} fill="none" stroke="#a5b4fc" strokeOpacity=".36" strokeWidth="1.4" />
      <use
        href={'#' + id}
        fill={`url(#${id}-color)`}
        mask={`url(#${id}-mask)`}
        className="opacity-0 motion-safe:transition-opacity motion-safe:group-hover:opacity-100"
      />
    </svg>
  )
}
