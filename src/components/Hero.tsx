import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Droplets } from 'lucide-react'
import { siteConfig } from '../data/content'

const SLIDE_DURATION_MS = 3200

export function Hero() {
  const slides = siteConfig.heroSlides
  const [active, setActive] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length)
    }, SLIDE_DURATION_MS)
    return () => window.clearInterval(timer)
  }, [slides.length])

  const current = slides[active]

  return (
    <section
      className="relative flex h-[calc(100svh-72px)] min-h-[540px] w-full items-center overflow-hidden bg-nila-blue-dark"
      aria-label="Nilora brand showcase"
    >
      {/* Clean Crossfade Background Images — zero zoom/scale */}
      <AnimatePresence mode="sync" initial={false}>
        <motion.div
          key={current.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.65, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          <img
            src={current.image}
            alt={current.imageAlt}
            className={`h-full w-full object-cover ${current.objectPosition}`}
            decoding="sync"
            fetchPriority={active === 0 ? 'high' : 'auto'}
          />
        </motion.div>
      </AnimatePresence>

      {/* Preload slide images invisibly for instant zero-flash transitions */}
      <div className="sr-only" aria-hidden="true">
        {slides.map((s) => (
          <img key={s.id} src={s.image} alt="" />
        ))}
      </div>

      {/* Crisp corporate gradient overlay for effortless readability */}
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            'linear-gradient(96deg, rgba(13, 40, 58, 0.92) 0%, rgba(16, 48, 69, 0.78) 40%, rgba(16, 48, 69, 0.25) 68%, rgba(13, 40, 58, 0.10) 100%)',
        }}
      />

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 backdrop-blur-sm">
                <Droplets className="h-3.5 w-3.5 text-nila-cream" />
                <span className="text-xs font-semibold tracking-wider text-white uppercase">
                  {current.eyebrow}
                </span>
              </div>

              <h1 className="font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-6xl">
                {current.title}
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
                {current.description}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={siteConfig.hero.primaryCta.href}
              className="group inline-flex items-center gap-2 rounded-lg bg-nila-emerald px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-black/20 transition-colors hover:bg-nila-emerald-dark"
            >
              {siteConfig.hero.primaryCta.label}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href={siteConfig.hero.secondaryCta.href}
              className="inline-flex items-center rounded-lg border border-white/35 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
            >
              {siteConfig.hero.secondaryCta.label}
            </a>
          </div>

          <div className="mt-9 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/20 pt-5">
            {siteConfig.hero.specs.map((spec) => (
              <div
                key={spec}
                className="flex items-center gap-2 text-xs font-semibold text-white/95 sm:text-sm"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-nila-cream" />
                <span>{spec}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
