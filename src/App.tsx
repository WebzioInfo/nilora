import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { ProductsSection } from './components/ProductsSection'
import { StorySection } from './components/StorySection'
import { PuritySection } from './components/PuritySection'
import { DistributionSection } from './components/DistributionSection'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-surface text-ink">
      <Navbar />
      <main>
        <Hero />
        <ProductsSection />
        <StorySection />
        <PuritySection />
        <DistributionSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
