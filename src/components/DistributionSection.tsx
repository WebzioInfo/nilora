import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { siteConfig } from '../data/content'

export function DistributionSection() {
  return (
    <section id="distribution" className="border-t border-border-clean bg-surface-ice py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-5"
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
            {siteConfig.distribution.points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm font-semibold text-ink">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-nila-emerald text-white">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="grid gap-5 lg:col-span-7"
        >
          <div className="overflow-hidden rounded-2xl border border-border-clean bg-white shadow-sm">
            <img
              src={siteConfig.distribution.truckImage}
              alt="Nilora branded delivery truck fleet"
              className="aspect-[16/8.5] w-full object-cover"
            />
          </div>
          <div className="overflow-hidden rounded-2xl border border-border-clean bg-white shadow-sm">
            <img
              src={siteConfig.distribution.billboardImage}
              alt="Nilora chilled water outdoor billboard campaign"
              className="aspect-[16/8.5] w-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
