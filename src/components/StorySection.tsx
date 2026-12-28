import { motion } from 'framer-motion'
import { siteConfig } from '../data/content'
import { WaveMark } from './WaveMark'

export function StorySection() {
  return (
    <section
      id="story"
      className="relative overflow-hidden bg-nila-emerald py-20 text-white lg:py-28"
    >
      {/* Single signature Nilora N-wave brand mark (Cream on Emerald) */}
      <WaveMark
        tone="cream"
        rotate={-6}
        className="absolute -right-12 -bottom-12 h-72 w-auto opacity-[0.17] lg:h-[26rem]"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-6"
        >
          {/* <p className="text-xs font-bold tracking-[0.18em] text-nila-cream uppercase">
            {siteConfig.story.eyebrow}
          </p> */}
          <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            {siteConfig.story.title}
          </h2>

          <div className="mt-6 space-y-4 text-base leading-relaxed text-white/92">
            {siteConfig.story.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <div className="mt-8 inline-flex items-center gap-4 rounded-xl bg-nila-blue-dark/25 px-5 py-3.5 backdrop-blur-sm">
            <img
              src="/assets/nilora-mark-cream.png"
              alt="Nilora wave emblem"
              className="h-8 w-auto"
            />
            <div>
              <p className="font-display text-sm font-bold text-nila-cream">
                Nilora — The Oram of Nila
              </p>
              <p className="text-xs text-white/85">
                Inspired by the river’s soft bends, flow, and purity
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-6"
        >
          <div className="overflow-hidden rounded-2xl border-4 border-nila-cream/70 shadow-2xl">
            <img
              src={siteConfig.story.image}
              alt={siteConfig.story.imageAlt}
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
