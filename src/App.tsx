import AnnouncementStrip from './sections/AnnouncementStrip'
import HeroSection from './sections/HeroSection'
import MarqueeSection from './sections/MarqueeSection'
import PartnershipBanner from './sections/PartnershipBanner'
import AboutSection from './sections/AboutSection'
import ServicesSection from './sections/ServicesSection'
import ProjectsSection from './sections/ProjectsSection'
import ContactSection from './sections/ContactSection'

export default function App() {
  return (
    <div style={{ overflowX: 'clip' }}>
      <AnnouncementStrip />
      <HeroSection />
      <MarqueeSection />
      <PartnershipBanner />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <ContactSection />
    </div>
  )
}
