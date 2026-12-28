import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { siteConfig } from '../data/content'

type NavTheme = 'dark' | 'light' | 'emerald'

const SECTION_THEMES: Array<{ selector: string; navId: string; theme: NavTheme }> = [
  // Inverted contrast: LIGHT pill on dark/emerald backgrounds, DARK pill on light/white backgrounds
  { selector: 'section[aria-label="Nilora brand showcase"]', navId: '', theme: 'light' },
  { selector: '#products', navId: '/#products', theme: 'dark' },
  { selector: '#story', navId: '/#story', theme: 'light' },
  { selector: '#purity', navId: '/#purity', theme: 'dark' },
  { selector: '#distribution', navId: '/#distribution', theme: 'dark' },
  { selector: '#founder', navId: '/#founder', theme: 'dark' },
  { selector: '#faq', navId: '/#contact', theme: 'dark' },
  { selector: '#contact', navId: '/#contact', theme: 'dark' },
  { selector: 'footer', navId: '', theme: 'light' },
]

const themeStyles: Record<
  NavTheme,
  {
    pillScrolled: string
    pillTop: string
    logo: string
    link: string
    linkActive: string
    activeBg: string
    cta: string
    mobileBtn: string
    mobileDrawer: string
    mobileLink: string
    mobileLinkActive: string
  }
> = {
  dark: {
    pillScrolled: 'border-white/20 bg-nila-blue-dark/75 shadow-xl shadow-black/25',
    pillTop: 'border-white/20 bg-nila-blue-dark/55 shadow-lg shadow-black/20',
    logo: '/assets/nilora-logo-cream.png',
    link: 'text-white/80 hover:text-nila-cream',
    linkActive: 'text-white',
    activeBg: 'bg-white/15 ring-1 ring-white/20',
    cta: 'bg-nila-emerald text-white hover:bg-nila-emerald-dark',
    mobileBtn: 'border-white/25 bg-white/10 text-white',
    mobileDrawer: 'border-white/20 bg-nila-blue-dark/92 text-white shadow-2xl shadow-black/30',
    mobileLink: 'text-white/80 hover:bg-white/10 hover:text-nila-cream',
    mobileLinkActive: 'bg-white/15 text-nila-cream',
  },
  emerald: {
    pillScrolled: 'border-nila-cream/30 bg-[#007B4E]/80 shadow-xl shadow-black/20',
    pillTop: 'border-nila-cream/25 bg-[#007B4E]/75 shadow-lg shadow-black/15',
    logo: '/assets/nilora-logo-cream.png',
    link: 'text-white/85 hover:text-nila-cream',
    linkActive: 'text-nila-cream',
    activeBg: 'bg-white/15 ring-1 ring-nila-cream/25',
    cta: 'bg-nila-cream text-nila-blue-dark hover:bg-white',
    mobileBtn: 'border-nila-cream/30 bg-white/10 text-nila-cream',
    mobileDrawer: 'border-nila-cream/25 bg-[#007B4E]/95 text-white shadow-2xl shadow-black/25',
    mobileLink: 'text-white/85 hover:bg-white/10 hover:text-nila-cream',
    mobileLinkActive: 'bg-white/15 text-nila-cream',
  },
  light: {
    pillScrolled: 'border-border-clean/90 bg-white/90 shadow-xl shadow-nila-blue-dark/12',
    pillTop: 'border-white/70 bg-white/88 shadow-lg shadow-nila-blue-dark/10',
    logo: '/assets/nilora-logo-blue.png',
    link: 'text-ink-muted hover:text-nila-blue',
    linkActive: 'text-nila-blue-dark',
    activeBg: 'bg-surface-ice ring-1 ring-border-clean/80',
    cta: 'bg-nila-emerald text-white hover:bg-nila-emerald-dark',
    mobileBtn: 'border-border-clean bg-white text-nila-blue',
    mobileDrawer: 'border-border-clean/90 bg-white/95 text-ink shadow-2xl shadow-nila-blue-dark/15',
    mobileLink: 'text-ink-muted hover:bg-surface-ice hover:text-nila-blue',
    mobileLinkActive: 'bg-surface-ice text-nila-blue-dark',
  },
}

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState<string>('')
  const [theme, setTheme] = useState<NavTheme>('light')

  useEffect(() => {
    let rafId = 0

    const syncNavbarWithSection = () => {
      const y = window.scrollY
      setScrolled(y > 48)

      // Probe directly behind the center of the floating pill (40px from top)
      const probeY = 40
      let matchedTheme: NavTheme = 'light'
      let matchedNav = ''

      for (const entry of SECTION_THEMES) {
        const el = document.querySelector<HTMLElement>(entry.selector)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= probeY && rect.bottom >= probeY) {
          matchedTheme = entry.theme
          matchedNav = entry.navId
          break
        }
      }

      setTheme(matchedTheme)
      setActiveId(matchedNav)
    }

    const onScroll = () => {
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(syncNavbarWithSection)
    }

    syncNavbarWithSection()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const s = themeStyles[theme]

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex flex-col items-center px-4 pt-3.5 sm:px-6 sm:pt-4">
      <motion.div
        layout
        transition={{ type: 'spring', stiffness: 320, damping: 32, mass: 0.8 }}
        className={`pointer-events-auto flex items-center justify-between rounded-full border backdrop-blur-xl transition-all duration-300 ${
          scrolled
            ? `w-[84%] max-w-[300px] px-3.5 py-1.5 md:w-full md:max-w-3xl md:px-4 md:py-2 ${s.pillScrolled}`
            : `w-[88%] max-w-[320px] px-4 py-2 md:w-full md:max-w-6xl md:px-5 md:py-2.5 ${s.pillTop}`
        }`}
      >
        {/* Brand Logo — auto-swaps between Cream & Blue based on section bg */}
        <a
          href="/"
          onClick={() => setActiveId('')}
          className="flex shrink-0 items-center pl-1"
          aria-label="Nilora home"
        >
          <img
            src={s.logo}
            alt="Nilora — Water with Minerals"
            className={`w-auto object-contain transition-all duration-300 ${
              scrolled ? 'h-7' : 'h-8'
            }`}
          />
        </a>

        {/* Desktop Nav Links with Dynamic Sliding Pill */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {siteConfig.nav.map((item) => {
            const isActive = activeId === item.href
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActiveId(item.href)}
                className={`relative rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition-colors duration-300 ${
                  isActive ? s.linkActive : s.link
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="island-active-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className={`absolute inset-0 -z-10 rounded-full transition-colors duration-300 ${s.activeBg}`}
                  />
                )}
                {item.label}
              </a>
            )
          })}
        </nav>

        {/* Compact Theme-Matched CTA */}
        <div className="hidden shrink-0 items-center md:flex">
          <a
            href="/#contact"
            className={`inline-flex items-center rounded-full font-bold shadow-sm transition-all duration-300 ${s.cta} ${
              scrolled ? 'px-4 py-1.5 text-xs' : 'px-5 py-2 text-[13px]'
            }`}
          >
            Partner With Us
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          className={`inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition-colors duration-300 md:hidden ${s.mobileBtn}`}
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </motion.div>

      {/* Mobile Floating Dropdown Card — matches active theme */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className={`pointer-events-auto mt-2.5 w-[88%] max-w-[320px] rounded-3xl border p-4 backdrop-blur-xl transition-colors duration-300 md:hidden ${s.mobileDrawer}`}
            aria-label="Mobile"
          >
            <div className="flex flex-col gap-1">
              {siteConfig.nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    setActiveId(item.href)
                    setOpen(false)
                  }}
                  className={`rounded-2xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                    activeId === item.href ? s.mobileLinkActive : s.mobileLink
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="/#contact"
                onClick={() => setOpen(false)}
                className={`mt-2 inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-bold transition-colors ${s.cta}`}
              >
                Partner With Us
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
