import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { Droplets, ShieldCheck, Sparkles, Truck } from 'lucide-react'
import { siteConfig } from '../data/content'
import { WaveMark } from './WaveMark'

const icons = [Sparkles, Droplets, ShieldCheck, Truck]

export function PuritySection() {
  const sectionRef = useRef<HTMLElement>(null)
  const metricsRef = useRef<HTMLDivElement>(null)

  // Continuous scroll progress for the metrics bar (scroll in -> settle -> scroll out)
  const { scrollYProgress: barScroll } = useScroll({
    target: metricsRef,
    offset: ['start end', 'end start'],
  })
  const smoothBar = useSpring(barScroll, { stiffness: 120, damping: 24, mass: 0.4 })
  const barY = useTransform(smoothBar, [0, 0.35, 0.65, 1], [56, 0, 0, -40])
  const barScale = useTransform(smoothBar, [0, 0.35, 0.65, 1], [0.93, 1, 1, 0.96])
  const barOpacity = useTransform(smoothBar, [0, 0.22, 0.78, 1], [0.25, 1, 1, 0.45])
  const waveX = useTransform(smoothBar, [0, 1], [-36, 36])
  const waveRotate = useTransform(smoothBar, [0, 1], [-18, -2])

  // Continuous scroll progress for the cards grid
  const { scrollYProgress: sectionScroll } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const smoothSection = useSpring(sectionScroll, { stiffness: 110, damping: 26, mass: 0.4 })
  const headerY = useTransform(smoothSection, [0, 0.4, 1], [34, 0, -24])

  return (
    <section ref={sectionRef} id="purity" className="relative overflow-hidden bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Deep Blue Corporate Metrics Bar — cinematic scroll-in & scroll-out */}
        <motion.div
          ref={metricsRef}
          style={{ y: barY, scale: barScale, opacity: barOpacity }}
          className="relative grid gap-8 overflow-hidden rounded-2xl bg-nila-blue px-8 py-10 text-white shadow-xl will-change-transform sm:grid-cols-3 lg:px-12"
        >
          {/* Parallax Cream N-wave gliding with scroll */}
          <motion.div
            style={{ x: waveX, rotate: waveRotate }}
            className="pointer-events-none absolute -right-6 -bottom-10 will-change-transform"
          >
            <WaveMark tone="cream" className="h-44 w-auto opacity-[0.14] lg:h-52" />
          </motion.div>

          {siteConfig.purityMetrics.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.35 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 border-white/15 sm:border-l sm:pl-6 sm:first:border-l-0 sm:first:pl-0"
            >
              <p className="font-display text-4xl font-extrabold tracking-tight text-nila-cream">
                {metric.value}
              </p>
              <p className="mt-2 text-sm leading-snug text-white/85">
                {metric.label}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Section Heading with gentle vertical parallax */}
        <motion.div
          style={{ y: headerY }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-20 max-w-2xl will-change-transform"
        >
          <p className="text-xs font-bold tracking-[0.16em] text-nila-emerald-dark uppercase">
            Quality & Process
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-nila-blue-dark sm:text-4xl">
            Engineered for safety, clarity, and everyday trust.
          </h2>
        </motion.div>

        {/* Staggered Cinematic Card Reveals (scroll in & scroll out) */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.purityPillars.map((pillar, idx) => {
            const Icon = icons[idx % icons.length]
            return (
              <motion.article
                key={pillar.title}
                initial={{ opacity: 0, y: 38, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -5, transition: { duration: 0.25 } }}
                className="group rounded-xl border border-border-clean bg-surface-ice p-6 shadow-sm transition-colors hover:border-nila-emerald/60 hover:bg-white hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-nila-blue text-nila-cream transition-transform duration-300 group-hover:scale-105">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-base font-bold text-nila-blue-dark">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {pillar.description}
                </p>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
