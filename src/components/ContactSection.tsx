import { useState, type FormEvent } from 'react'
import { Mail, MapPin, Phone, Send } from 'lucide-react'
import { siteConfig } from '../data/content'

export function ContactSection() {
  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const subject = encodeURIComponent(
      `Nilora Business Inquiry — ${company || name || 'New Partner'}`,
    )
    const body = encodeURIComponent(
      `Name: ${name}\nCompany / Store: ${company}\nPhone: ${phone}\n\nInquiry:\n${message}`,
    )
    window.location.href = `mailto:${siteConfig.primaryEmail}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left: Company & Directors */}
          <div className="lg:col-span-6">
            <p className="text-xs font-bold tracking-[0.16em] text-nila-emerald-dark uppercase">
              Contact & Partnerships
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-nila-blue-dark sm:text-4xl">
              Speak directly with our leadership team.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              Interested in dealership, retail stocking, hotel supply, or bulk corporate orders? Reach out to {siteConfig.company} directly.
            </p>

            <div className="mt-6 flex items-start gap-3 rounded-xl border border-border-clean bg-surface-ice p-4">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-nila-emerald-dark" />
              <div>
                <p className="text-sm font-bold text-nila-blue-dark">
                  {siteConfig.company}
                </p>
                <p className="mt-0.5 text-sm text-ink-muted">
                  {siteConfig.address}
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {siteConfig.directors.map((person) => (
                <div
                  key={person.email}
                  className="rounded-xl border border-border-clean bg-white p-4 shadow-sm"
                >
                  <p className="font-display text-sm font-bold text-nila-blue-dark">
                    {person.name}
                  </p>
                  <p className="text-xs font-semibold text-nila-emerald-dark">
                    {person.role}
                  </p>
                  <div className="mt-3 space-y-1.5">
                    <a
                      href={person.phoneHref}
                      className="flex items-center gap-1.5 text-xs font-medium text-ink-muted transition-colors hover:text-nila-blue"
                    >
                      <Phone className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">{person.phone}</span>
                    </a>
                    <a
                      href={`mailto:${person.email}`}
                      className="flex items-center gap-1.5 text-xs font-medium text-ink-muted transition-colors hover:text-nila-blue"
                    >
                      <Mail className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">{person.email}</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 overflow-hidden rounded-xl border border-border-clean">
              <img
                src="/assets/business-cards.jpg"
                alt="Nilora Greenway Manufactures corporate identity cards"
                className="aspect-[16/7.5] w-full object-cover"
              />
            </div>
          </div>

          {/* Right: Zero-backend Mailto Inquiry Form */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-border-clean bg-surface-ice p-7 shadow-sm sm:p-9"
            >
              <h3 className="font-display text-2xl font-bold text-nila-blue-dark">
                Send a Wholesale or Order Inquiry
              </h3>
              <p className="mt-2 text-sm text-ink-muted">
                Submit below to open a pre-filled email directly to our team.
              </p>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-bold tracking-wide text-nila-blue-dark uppercase"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-lg border border-border-clean bg-white px-4 py-2.5 text-sm text-ink outline-none transition-colors focus:border-nila-emerald"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-company"
                    className="mb-1.5 block text-xs font-bold tracking-wide text-nila-blue-dark uppercase"
                  >
                    Business / Store
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Company or outlet"
                    className="w-full rounded-lg border border-border-clean bg-white px-4 py-2.5 text-sm text-ink outline-none transition-colors focus:border-nila-emerald"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-phone"
                  className="mb-1.5 block text-xs font-bold tracking-wide text-nila-blue-dark uppercase"
                >
                  Phone Number
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 ..."
                  className="w-full rounded-lg border border-border-clean bg-white px-4 py-2.5 text-sm text-ink outline-none transition-colors focus:border-nila-emerald"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-bold tracking-wide text-nila-blue-dark uppercase"
                >
                  Order Details / Inquiry
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us the bottle sizes (500 mL, 1 Ltr, 2 Ltr) and approximate quantity or location..."
                  className="w-full resize-none rounded-lg border border-border-clean bg-white px-4 py-2.5 text-sm text-ink outline-none transition-colors focus:border-nila-emerald"
                />
              </div>

              <button
                type="submit"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-nila-blue px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-nila-blue-dark"
              >
                <Send className="h-4 w-4" />
                Send Business Inquiry
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
