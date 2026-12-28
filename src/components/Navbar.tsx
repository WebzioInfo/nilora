import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { siteConfig } from '../data/content'

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border-clean bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 lg:px-8">
        <a href="#" className="flex items-center gap-3" aria-label="Nilora home">
          <img
            src="/assets/nilora-logo-blue.png"
            alt="Nilora — Water with Minerals"
            className="h-9 w-auto object-contain"
          />
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {siteConfig.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-ink-muted transition-colors hover:text-nila-blue"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#contact"
            className="inline-flex items-center rounded-lg bg-nila-emerald px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-nila-emerald-dark"
          >
            Partner With Us
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-clean text-nila-blue md:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav
          className="border-t border-border-clean bg-white px-6 py-4 shadow-lg md:hidden"
          aria-label="Mobile"
        >
          <div className="flex flex-col gap-3">
            {siteConfig.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-1.5 text-sm font-semibold text-ink-muted transition-colors hover:text-nila-blue"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-lg bg-nila-emerald px-5 py-2.5 text-sm font-semibold text-white"
            >
              Partner With Us
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
