import FadeIn from '../components/FadeIn'
import marketingImg from '../assets/Marketing consulting-pana.svg'

export default function PartnershipBanner() {
  return (
    <section className="bg-[#0A0E1A] px-5 sm:px-8 md:px-10 py-16 sm:py-20 md:py-24">
      <FadeIn delay={0} y={30}>
        <a
          href="https://f9xr.github.io/announcements/f9xr-sponsorlanes-partnership.html"
          target="_blank"
          rel="noopener noreferrer"
          className="block max-w-5xl mx-auto rounded-[40px] sm:rounded-[50px] md:rounded-[60px] p-8 sm:p-12 md:p-16 text-center border-2 border-[#3B82F6]/30 transition-all duration-300 hover:border-[#3B82F6]/60"
          style={{
            background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 50%, #0F172A 100%)',
          }}
        >
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            <div className="flex-1">
              <p className="text-[#3B82F6] font-medium uppercase tracking-widest text-xs sm:text-sm mb-4 sm:mb-6">
                Official Partnership
              </p>
              <h2 className="text-[#E2E8F0] font-black uppercase leading-none tracking-tight mb-4 sm:mb-6" style={{ fontSize: 'clamp(1.8rem, 5vw, 4.5rem)' }}>
                SponsorLanes x F9XR Team
              </h2>
              <p className="text-[#E2E8F0]/70 font-light leading-relaxed max-w-2xl mx-auto md:mx-0 mb-6 sm:mb-8" style={{ fontSize: 'clamp(0.9rem, 1.6vw, 1.2rem)' }}>
                Launching the Elite &ldquo;Talent &amp; Brand Management Engine&rdquo; &mdash; an automated, 3-tier management ecosystem tailored for creators of varying audience sizes.
              </p>
              <span className="inline-block text-[#3B82F6] font-medium uppercase tracking-wider text-xs sm:text-sm">
                Read Announcement &rarr;
              </span>
            </div>
            <div className="flex-shrink-0 w-[200px] sm:w-[260px] md:w-[300px]">
              <img src={marketingImg} alt="Marketing partnership" className="w-full h-auto" />
            </div>
          </div>
        </a>
      </FadeIn>
    </section>
  )
}
