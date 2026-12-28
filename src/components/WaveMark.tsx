export type WaveTone = 'blue' | 'emerald' | 'cream' | 'white'

interface WaveMarkProps {
  tone: WaveTone
  className?: string
  /** Rotation in degrees */
  rotate?: number
  /** Flip horizontally for organic variety across sections */
  flip?: boolean
}

const toneSrc: Record<WaveTone, string> = {
  blue: '/assets/nilora-mark-blue.png',
  emerald: '/assets/nilora-mark-emerald.png',
  cream: '/assets/nilora-mark-cream.png',
  white: '/assets/nilora-mark-white.png',
}

/**
 * Blended decorative Nilora N-wave brand mark.
 * Positioned behind section content with unique angle, scale, and color per background.
 */
export function WaveMark({
  tone,
  className = '',
  rotate = 0,
  flip = false,
}: WaveMarkProps) {
  return (
    <img
      src={toneSrc[tone]}
      alt=""
      aria-hidden="true"
      draggable={false}
      style={{
        transform: `rotate(${rotate}deg)${flip ? ' scaleX(-1)' : ''}`,
      }}
      className={`pointer-events-none select-none will-change-transform ${className}`}
    />
  )
}
