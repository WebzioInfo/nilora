import { motion } from 'framer-motion'
import { Droplets, ShieldCheck, Sparkles, Truck } from 'lucide-react'
import { siteConfig } from '../data/content'

const icons = [Sparkles, Droplets, ShieldCheck, Truck]

export function PuritySection() {
  return (
    <section id="purity" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Deep Blue Corporate Metrics Bar */}
        <div className="grid gap-8 rounded-2xl bg-nila-blue px-8 py-10 text-white shadow-lg sm:grid-cols-3 lg:px-12">
          {siteConfig.purityMetrics.map((metric) => (
            <div key={metric.label} className="border-white/15 sm:border-l sm:pl-6 sm:first:border-l-0 sm:first:pl-0">
              <p className="font-display text-4xl font-extrabold tracking-tight text-nila-cream">
                {metric.value}
              </p>
              <p className="mt-2 text-sm leading-snug text-white/85">
                {metric.label}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-20 max-w-2xl">
          <p className="text-xs font-bold tracking-[0.16em] text-nila-emerald-dark uppercase">
            Quality & Process
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-nila-blue-dark sm:text-4xl">
            Engineered for safety, clarity, and everyday trust.
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.purityPillars.map((pillar, idx) => {
            const Icon = icons[idx % icons.length]
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="rounded-xl border border-border-clean bg-surface-ice p-6 transition-colors hover:border-nila-emerald/50"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-nila-blue text-nila-cream">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-base font-bold text-nila-blue-dark">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {pillar.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
