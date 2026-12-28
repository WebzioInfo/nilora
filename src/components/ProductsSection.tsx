import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { siteConfig } from '../data/content'
import { WaveMark } from './WaveMark'

export function ProductsSection() {
  const sectionRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.4,
  })

  // Subtle ambient drift on the top-right Blue N-wave mark
  const waveX = useTransform(smooth, [0, 1], [-28, 30])
  const waveRotate = useTransform(smooth, [0, 1], [-15, -4])

  // Header glides smoothly in and out with scroll
  const headerY = useTransform(smooth, [0, 0.3, 0.78, 1], [42, 0, 0, -24])
  const headerOpacity = useTransform(smooth, [0, 0.2, 0.82, 1], [0.25, 1, 1, 0.55])

  // Differential vertical parallax for outer vs center columns (cinematic depth)
  const outerColY = useTransform(smooth, [0, 0.45, 1], [40, 0, -22])
  const centerColY = useTransform(smooth, [0, 0.45, 1], [68, 0, -40])

  return (
    <section
      ref={sectionRef}
      id="products"
      className="relative overflow-hidden bg-surface-ice py-20 lg:py-28"
    >
      {/* Single subtle Blue wave mark gliding in top-right header space */}
      <motion.div
        style={{ x: waveX, rotate: waveRotate }}
        className="pointer-events-none absolute -top-6 right-4 will-change-transform sm:right-12 lg:-top-8 lg:right-20"
      >
        <WaveMark
          tone="blue"
          className="h-44 w-auto opacity-[0.08] sm:h-52 lg:h-64"
        />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          style={{ y: headerY, opacity: headerOpacity }}
          className="flex flex-col items-start justify-between gap-6 border-b border-border-clean pb-10 will-change-transform md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.16em] text-nila-emerald-dark uppercase">
              Product Lineup
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-nila-blue-dark sm:text-4xl">
              Hydration formats built for every market.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              From single-serve 500 mL bottles to retail shelves and wholesale bulk cases, Nilora delivers consistent purity across homes, hospitality, and enterprise accounts.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-nila-blue transition-colors hover:text-nila-emerald-dark"
          >
            Request wholesale pricing
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </motion.div>

        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.products.map((product, idx) => {
            const isCenterCol = idx % 3 === 1
            return (
              <motion.div
                key={product.name}
                style={{ y: isCenterCol ? centerColY : outerColY }}
                className="will-change-transform"
              >
                <motion.article
                  initial={{ opacity: 0, y: 34, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: false, amount: 0.16 }}
                  transition={{
                    duration: 0.58,
                    delay: (idx % 3) * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -6, transition: { duration: 0.25 } }}
                  className="group h-full overflow-hidden rounded-2xl border border-border-clean bg-white shadow-sm transition-shadow duration-300 hover:border-nila-emerald/45 hover:shadow-xl"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-surface-ice">
                    <motion.img
                      src={product.image}
                      alt={product.name}
                      initial={{ scale: 1.09 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: false, amount: 0.2 }}
                      transition={{
                        duration: 0.85,
                        delay: (idx % 3) * 0.07,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 rounded-md bg-nila-blue-dark/88 px-2.5 py-1 text-[11px] font-bold tracking-wide text-nila-cream uppercase backdrop-blur-sm">
                      {product.tag}
                    </span>
                  </div>

                  <div className="p-6">
                    <h3 className="font-display text-lg font-bold text-nila-blue-dark">
                      {product.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                      {product.summary}
                    </p>
                    <div className="mt-5 flex items-center justify-between border-t border-border-clean pt-4">
                      <span className="text-xs font-semibold text-nila-blue">
                        {product.spec}
                      </span>
                      <a
                        href="#contact"
                        className="inline-flex items-center gap-1 text-xs font-bold text-nila-emerald-dark transition-colors hover:text-nila-blue"
                      >
                        Inquire
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    </div>
                  </div>
                </motion.article>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
