import FadeIn from '../components/FadeIn'
import ContactButton from '../components/ContactButton'
import Magnet from '../components/Magnet'
import heroImg from '../assets/brand communication-pana.svg'

export default function HeroSection() {
  const navLinks = ['About', 'Services', 'Creators', 'Contact']

  return (
    <section className="relative h-screen flex flex-col overflow-x-clip">
      {/* Navbar */}
      <FadeIn delay={0} y={-20}>
        <nav className="flex items-center justify-between px-6 md:px-10 pt-6 md:pt-8 text-[#E2E8F0] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem]">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="hover:opacity-70 transition-opacity duration-200"
            >
              {link}
            </a>
          ))}
        </nav>
      </FadeIn>

      {/* Hero Heading */}
      <FadeIn delay={0.15} y={40} className="overflow-hidden">
        <h1 className="hero-heading font-black uppercase tracking-tight leading-none w-full text-[14vw] mt-6 sm:mt-4 md:-mt-5 text-center px-4">
          SponsorLanes
        </h1>
      </FadeIn>

      {/* Hero Visual */}
      <FadeIn delay={0.6} y={30} className="absolute left-1/2 -translate-x-1/2 z-10 w-[400px] sm:w-[520px] md:w-[660px] lg:w-[800px] top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0">
        <Magnet padding={150} strength={3}>
          <img
            src={heroImg}
            alt="Creator collaboration"
            className="w-full h-auto"
          />
        </Magnet>
      </FadeIn>

      {/* Bottom Bar */}
      <div className="mt-auto flex items-end justify-between pb-14 sm:pb-16 md:pb-20 px-6 md:px-10">
        <FadeIn delay={0.35} y={20}>
          <p className="text-[#E2E8F0] font-light uppercase tracking-wide leading-snug max-w-[160px] sm:max-w-[220px] md:max-w-[260px]" style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}>
            creator monetization & brand sponsorship management
          </p>
        </FadeIn>
        <FadeIn delay={0.5} y={20}>
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  )
}
