import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, ExternalLink } from 'lucide-react'
import { siteConfig } from '../data/content'

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="border-t border-border-clean bg-surface-ice py-20 lg:py-24">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-bold tracking-[0.16em] text-nila-emerald-dark uppercase">
            Quick Answers
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-nila-blue-dark sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-ink-muted sm:text-base">
            Key details about Nilora, Greenway Manufactures, our product range, and operations partner{' '}
            <a
              href={siteConfig.operationsPartner.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-nila-blue underline decoration-border-clean underline-offset-4 transition-colors hover:text-nila-emerald-dark"
            >
              {siteConfig.operationsPartner.name}
            </a>.
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {siteConfig.faqs.map((faq, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-border-clean bg-white shadow-sm transition-colors hover:border-nila-emerald/45"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-4.5 text-left"
                >
                  <span className="font-display text-sm font-bold text-nila-blue-dark sm:text-base">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-nila-blue transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-nila-emerald-dark' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-border-clean/70 px-6 py-4 text-sm leading-relaxed text-ink-muted">
                        <p>{faq.plainAnswer}</p>
                        {'linkUrl' in faq && faq.linkUrl && (
                          <a
                            href={faq.linkUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-nila-blue transition-colors hover:text-nila-emerald-dark"
                          >
                            Visit {faq.linkLabel}
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
