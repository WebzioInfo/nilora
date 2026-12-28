import { siteConfig } from '../data/content'
import { WaveMark } from './WaveMark'

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-nila-blue-dark text-white">
      <WaveMark
        tone="cream"
        rotate={-8}
        className="absolute -right-10 -bottom-12 h-56 w-auto opacity-[0.09] lg:h-72"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-10 border-b border-white/15 pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <img
              src="/assets/nilora-logo-cream.png"
              alt="Nilora — Water with Minerals"
              className="h-10 w-auto object-contain"
            />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
              {siteConfig.originLine}. Pure drinking water enriched with essential minerals, bottled by {siteConfig.company} in Ponnani, Malappuram, Kerala.
            </p>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-display text-xs font-bold tracking-[0.16em] text-nila-cream uppercase">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2.5">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-white/80 transition-colors hover:text-nila-cream"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="font-display text-xs font-bold tracking-[0.16em] text-nila-cream uppercase">
              Headquarters
            </h4>
            <p className="mt-4 text-sm leading-relaxed text-white/80">
              {siteConfig.company}
              <br />
              {siteConfig.address}
            </p>
            <a
              href={`mailto:${siteConfig.primaryEmail}`}
              className="mt-3 inline-block text-sm font-semibold text-nila-cream hover:underline"
            >
              {siteConfig.primaryEmail}
            </a>

            <div className="mt-6 border-t border-white/15 pt-5">
              <p className="text-[11px] font-bold tracking-[0.14em] text-white/60 uppercase">
                {siteConfig.operationsPartner.label}
              </p>
              <a
                href={siteConfig.operationsPartner.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${siteConfig.operationsPartner.name} — ${siteConfig.operationsPartner.label}`}
                className="mt-2.5 inline-flex items-center rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 transition-colors hover:border-nila-cream/40 hover:bg-white/10"
              >
                <img
                  src={siteConfig.operationsPartner.logo}
                  alt={siteConfig.operationsPartner.name}
                  className="h-7 w-auto object-contain opacity-95"
                />
              </a>
            </div>
          </div>
        </div>

        {/* AI / Representative Content Disclaimer */}
        <div className="mt-7 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-[11px] leading-relaxed text-white/65">
          <strong className="font-semibold text-white/85">Content Notice:</strong>{' '}
          Some images, mockups, and text on this website may be AI-assisted or created for illustrative presentation and could contain unintentional inaccuracies or minor errors. Final product specifications, packaging, pricing, and availability should always be confirmed directly with {siteConfig.company}.
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-3 text-xs text-white/65 sm:flex-row sm:items-center">
          <span>
            &copy; {new Date().getFullYear()} {siteConfig.brand} · {siteConfig.company}. All rights reserved.
          </span>
          <div className="flex flex-wrap items-center gap-4">
            <a href="/terms" className="transition-colors hover:text-nila-cream">
              Terms &amp; Conditions
            </a>
            <a href="/privacy" className="transition-colors hover:text-nila-cream">
              Privacy Policy
            </a>
            <span className="text-white/45">{siteConfig.website}</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
