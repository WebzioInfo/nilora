import { motion } from 'framer-motion'
import { siteConfig } from '../data/content'

export function FounderSection() {
  return (
    <section
      id="founder"
      className="border-t border-border-clean bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="grid items-center gap-10 rounded-3xl border border-border-clean bg-surface-ice p-8 sm:p-10 md:grid-cols-12 md:gap-12"
        >
          {/* Portrait */}
          <div className="md:col-span-4">
            <div className="mx-auto aspect-square max-w-[240px] overflow-hidden rounded-2xl border-2 border-white shadow-lg md:mx-0 md:max-w-none">
              <img
                src="/assets/founder.jpg"
                alt={`Founder of ${siteConfig.brand}`}
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>

          {/* Simple Founder Message */}
          <div className="text-center md:col-span-8 md:text-left">
            <p className="text-xs font-bold tracking-[0.16em] text-nila-emerald-dark uppercase">
              Leadership
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-nila-blue-dark sm:text-3xl">
              Built on purity, trust, and regional pride.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
              &ldquo;Nilora was founded with a simple commitment: deliver clean, mineral-rich drinking water rooted in the heritage of the Nila river, bottled with modern automation and dependable service for every home and business we serve.&rdquo;
            </p>

            <div className="mt-6 border-t border-border-clean pt-4">
              <p className="font-display text-base font-bold text-nila-blue-dark">
                Hussain Deenar - Founder
              </p>
              <p className="text-xs font-semibold text-nila-blue">
                {siteConfig.brand} · {siteConfig.company}, Ponnani
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
