import { siteConfig } from '../data/content'

export function Footer() {
  return (
    <footer className="bg-nila-blue-dark text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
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
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 text-xs text-white/65 sm:flex-row sm:items-center">
          <span>
            &copy; {new Date().getFullYear()} {siteConfig.brand} · {siteConfig.company}. All rights reserved.
          </span>
          <span>{siteConfig.website}</span>
        </div>
      </div>
    </footer>
  )
}
