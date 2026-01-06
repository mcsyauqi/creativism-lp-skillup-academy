import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import ProblemSection from './components/ProblemSection'
import ProgramsSection from './components/ProgramsSection'
import MethodologySection from './components/MethodologySection'
import MentorsSection from './components/MentorsSection'
import SuccessStoriesSection from './components/SuccessStoriesSection'
import PartnersSection from './components/PartnersSection'
import PricingSection from './components/PricingSection'
import FreeResourcesSection from './components/FreeResourcesSection'
import FAQSection from './components/FAQSection'
import FinalCTASection from './components/FinalCTASection'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-background font-body">
      <Navbar />
      <main>
        <HeroSection />
        <ProblemSection />
        <ProgramsSection />
        <MethodologySection />
        <MentorsSection />
        <SuccessStoriesSection />
        <PartnersSection />
        <PricingSection />
        <FreeResourcesSection />
        <FAQSection />
        <FinalCTASection />
      </main>
      <Footer />
    </div>
  )
}

export default App
