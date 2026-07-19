import FadeIn from '../components/FadeIn'
import ContactButton from '../components/ContactButton'
import AnimatedText from '../components/AnimatedText'
import afterworkImg from '../assets/afterwork-pana.svg'
import arrowUpImg from '../assets/Directing the arrow up-pana.svg'
import overcomeImg from '../assets/Overcome-pana.svg'
import mobileMarketingImg from '../assets/Mobile Marketing-pana.svg'

export default function AboutSection() {
  const aboutText =
    "SponsorLanes is a specialized talent management and influencer growth firm focused on creator monetization and brand sponsorships. We operate as the bridge between digital creators and corporate brands, handling the business complexities of the creator economy so influencers can focus on producing content."

  return (
    <section id="about" className="relative min-h-screen flex items-center justify-center px-5 sm:px-8 md:px-10 py-20 overflow-hidden">
      {/* Decorative images */}
      <FadeIn delay={0.1} x={-80} y={0} duration={0.9} className="absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%]">
        <img
          src={afterworkImg}
          alt="Team collaboration"
          className="w-[160px] sm:w-[220px] md:w-[300px]"
        />
      </FadeIn>
      <FadeIn delay={0.25} x={-80} y={0} duration={0.9} className="absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%]">
        <img
          src={arrowUpImg}
          alt="Growth strategy"
          className="w-[140px] sm:w-[200px] md:w-[260px]"
        />
      </FadeIn>
      <FadeIn delay={0.15} x={80} y={0} duration={0.9} className="absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%]">
        <img
          src={overcomeImg}
          alt="Overcoming challenges"
          className="w-[160px] sm:w-[220px] md:w-[300px]"
        />
      </FadeIn>
      <FadeIn delay={0.3} x={80} y={0} duration={0.9} className="absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%]">
        <img
          src={mobileMarketingImg}
          alt="Mobile marketing"
          className="w-[170px] sm:w-[230px] md:w-[310px]"
        />
      </FadeIn>

      {/* Content */}
      <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16 z-10">
        <FadeIn delay={0} y={40}>
          <h2 className="hero-heading font-black uppercase leading-none tracking-tight text-center" style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}>
            About us
          </h2>
        </FadeIn>

        <div style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}>
          <AnimatedText
            text={aboutText}
            className="text-[#E2E8F0] font-medium text-center leading-relaxed max-w-[600px]"
          />
        </div>

        <div className="flex gap-16 sm:gap-20 md:gap-24">
          <ContactButton />
        </div>
      </div>
    </section>
  )
}
