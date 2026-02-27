import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import CaseStudies from './components/CaseStudies'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { SERVICES } from './data/services'
import { CASE_STUDIES } from './data/caseStudies'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services services={SERVICES} />
        <CaseStudies caseStudies={CASE_STUDIES} />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
