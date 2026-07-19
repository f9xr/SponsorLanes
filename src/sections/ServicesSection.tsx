import FadeIn from '../components/FadeIn'

const services = [
  {
    number: '01',
    name: 'Sponsorship Acquisition',
    description:
      'Actively scouting, pitching, and securing paid brand deals and long-term partnerships for creators across all platforms and niches.',
  },
  {
    number: '02',
    name: 'Contract Negotiation',
    description:
      'Handling legal terms, usage rights, content exclusivity windows, and fee structures to ensure creators are fairly compensated.',
  },
  {
    number: '03',
    name: 'Campaign Management',
    description:
      'Overseeing sponsored deliverables from initial brief and scripting approvals to final publishing and performance tracking.',
  },
  {
    number: '04',
    name: 'Creator Growth Strategy',
    description:
      'Data-driven audience development, content optimization, and monetization planning tailored to each creator\'s unique brand and goals.',
  },
  {
    number: '05',
    name: 'Brand Partnerships',
    description:
      'Building long-term relationships between creators and corporate brands, creating authentic collaborations that drive mutual value.',
  },
]

export default function ServicesSection() {
  return (
    <section id="services" className="bg-white rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32">
      <FadeIn delay={0} y={30}>
        <h2 className="text-[#0A0E1A] font-black uppercase text-center leading-none tracking-tight mb-16 sm:mb-20 md:mb-28" style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}>
          Services
        </h2>
      </FadeIn>

      <div className="max-w-5xl mx-auto">
        {services.map((service, i) => (
          <FadeIn key={service.number} delay={i * 0.1} y={30}>
            <div
              className="flex gap-6 sm:gap-8 md:gap-12 py-8 sm:py-10 md:py-12 items-start"
              style={{ borderBottom: i < services.length - 1 ? '1px solid rgba(12, 12, 12, 0.15)' : 'none' }}
            >
              <span className="font-black text-[#0A0E1A] leading-none" style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}>
                {service.number}
              </span>
              <div className="flex flex-col gap-2 pt-2">
                <h3 className="font-medium uppercase text-[#0A0E1A]" style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}>
                  {service.name}
                </h3>
                <p className="font-light leading-relaxed max-w-2xl text-[#0A0E1A]" style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}>
                  {service.description}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>

      <FadeIn delay={0.5} y={20}>
        <div className="max-w-5xl mx-auto mt-12 sm:mt-16 text-center">
          <a
            href="https://f9xr.github.io/services/talent-brand-management.html"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-full px-10 py-4 sm:px-14 sm:py-5 text-sm sm:text-base md:text-lg font-medium uppercase tracking-widest text-white border-2 border-white/30"
            style={{
              background: 'linear-gradient(123deg, #1E3A5F 7%, #3B82F6 37%, #8B5CF6 72%, #A78BFA 100%)',
              boxShadow: '0px 4px 4px rgba(59, 130, 246, 0.25), inset 4px 4px 12px #6366F1',
            }}
          >
            Talent &amp; Brand Management
          </a>
        </div>
      </FadeIn>
    </section>
  )
}
