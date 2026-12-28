import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { Check } from 'lucide-react'
import { siteConfig } from '../data/content'
import { WaveMark } from './WaveMark'

export function DistributionSection() {
  const sectionRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const smooth = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 26,
    mass: 0.4,
  })

  // Left column enters from the left, settles, and drifts out left
  const leftX = useTransform(smooth, [0, 0.36, 0.68, 1], [-72, 0, 0, -40])
  const leftOpacity = useTransform(smooth, [0, 0.24, 0.78, 1], [0.15, 1, 1, 0.4])

  // Right images enter from the right with subtle staggered parallax
  const truckX = useTransform(smooth, [0, 0.36, 0.68, 1], [84, 0, 0, 42])
  const billboardX = useTransform(smooth, [0, 0.42, 0.68, 1], [116, 0, 0, 58])
  const rightOpacity = useTransform(smooth, [0, 0.26, 0.8, 1], [0.15, 1, 1, 0.45])

  // Subtle opposing drift on the background Blue N-wave mark
  const waveX = useTransform(smooth, [0, 1], [28, -28])

  return (
    <section
      ref={sectionRef}
      id="distribution"
      className="relative overflow-hidden border-t border-border-clean bg-surface-ice py-20 lg:py-28"
    >
      <motion.div
        style={{ x: waveX }}
        className="pointer-events-none absolute -right-14 -bottom-14 will-change-transform"
      >
        <WaveMark
          tone="blue"
          rotate={-14}
          flip
          className="h-64 w-auto opacity-[0.06] lg:h-80"
        />
      </motion.div>

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12 lg:px-8">
        {/* Left column — enters from LEFT */}
        <motion.div
          style={{ x: leftX, opacity: leftOpacity }}
          className="will-change-transform lg:col-span-5"
        >
          <p className="text-xs font-bold tracking-[0.16em] text-nila-emerald-dark uppercase">
            {siteConfig.distribution.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight text-nila-blue-dark sm:text-4xl">
            {siteConfig.distribution.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">
            {siteConfig.distribution.description}
          </p>

          <ul className="mt-7 space-y-3">
            {siteConfig.distribution.points.map((point, idx) => (
              <motion.li
                key={point}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex items-start gap-3 text-sm font-semibold text-ink"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-nila-emerald text-white">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <span>{point}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Right column — staggered images entering from RIGHT */}
        <div className="grid gap-5 lg:col-span-7">
          <motion.div
            style={{ x: truckX, opacity: rightOpacity }}
            className="overflow-hidden rounded-2xl border border-border-clean bg-white shadow-md will-change-transform"
          >
            <img
              src={siteConfig.distribution.truckImage}
              alt="Nilora branded delivery truck fleet"
              className="aspect-[16/8.5] w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
            />
          </motion.div>
          <motion.div
            style={{ x: billboardX, opacity: rightOpacity }}
            className="overflow-hidden rounded-2xl border border-border-clean bg-white shadow-md will-change-transform"
          >
            <img
              src={siteConfig.distribution.billboardImage}
              alt="Nilora chilled water outdoor billboard campaign"
              className="aspect-[16/8.5] w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
