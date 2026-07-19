import FadeIn from '../components/FadeIn'

export default function ContactSection() {
  return (
    <section id="contact" className="bg-white rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32">
      <div className="max-w-4xl mx-auto flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
        <FadeIn delay={0} y={40}>
          <h2 className="text-[#0A0E1A] font-black uppercase leading-none tracking-tight text-center" style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}>
            Get in touch
          </h2>
        </FadeIn>

        <FadeIn delay={0.15} y={30}>
          <p className="text-[#0A0E1A] font-light text-center leading-relaxed max-w-xl" style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}>
            Ready to grow your creator brand or find the perfect talent for your next campaign? Let&apos;s talk.
          </p>
        </FadeIn>

        <FadeIn delay={0.3} y={20}>
          <a
            href="http://f9xr.github.io/pages/contact.html"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-full px-10 py-4 sm:px-14 sm:py-5 text-sm sm:text-base md:text-lg font-medium uppercase tracking-widest text-white border-2 border-white/30"
            style={{
              background: 'linear-gradient(123deg, #1E3A5F 7%, #3B82F6 37%, #8B5CF6 72%, #A78BFA 100%)',
              boxShadow: '0px 4px 4px rgba(59, 130, 246, 0.25), inset 4px 4px 12px #6366F1',
            }}
          >
            Contact Us
          </a>
        </FadeIn>

        <FadeIn delay={0.4} y={20}>
          <p className="text-[#0A0E1A]/40 text-xs sm:text-sm uppercase tracking-widest">
            SponsorLanes &mdash; Creator Monetization & Brand Sponsorships
          </p>
        </FadeIn>
      </div>
    </section>
  )
}
