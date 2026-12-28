import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { siteConfig } from '../data/content'

export function ProductsSection() {
  return (
    <section id="products" className="bg-surface-ice py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-border-clean pb-10 md:flex-row md:items-end">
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
        </div>

        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.products.map((product, idx) => (
            <motion.article
              key={product.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="group overflow-hidden rounded-2xl border border-border-clean bg-white shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-surface-ice">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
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
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
