import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import ProductOverview from '../components/ProductOverview'
import Features from '../components/Features'
import HowItWorks from '../components/HowItWorks'
import WhyChoose from '../components/WhyChoose'
import Testimonials from '../components/Testimonials'
import Pricing from '../components/Pricing'
import FAQ from '../components/FAQ'
import Contact from '../components/Contact'
import CTA from '../components/CTA'
import Footer from '../components/Footer'

function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <ProductOverview />
        <Features />
        <HowItWorks />
        <WhyChoose />
        <Testimonials />
        <Pricing />
        <FAQ />
        <Contact />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}

export default Home
