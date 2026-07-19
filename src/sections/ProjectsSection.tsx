import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import FadeIn from '../components/FadeIn'
import LiveProjectButton from '../components/LiveProjectButton'

const projects = [
  {
    number: '01',
    name: 'Rising Creator Campaign',
    category: 'Micro-Influencer Tier',
    col1Img1: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600&q=80',
    col1Img2: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&q=80',
    col2Img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80',
  },
  {
    number: '02',
    name: 'Brand Partnership Deal',
    category: 'Established Creator Tier',
    col1Img1: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&q=80',
    col1Img2: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&q=80',
    col2Img: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80',
  },
  {
    number: '03',
    name: 'Automated Management System',
    category: 'F9XR Partnership',
    col1Img1: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80',
    col1Img2: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80',
    col2Img: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800&q=80',
  },
]

const totalCards = projects.length

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const targetScale = 1 - (totalCards - 1 - index) * 0.03
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale])

  return (
    <div
      ref={ref}
      className="sticky top-24 md:top-32 h-[85vh] flex items-center justify-center"
      style={{ top: `${index * 28}px` }}
    >
      <motion.div
        style={{ scale }}
        className="w-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#E2E8F0] bg-[#0A0E1A] p-4 sm:p-6 md:p-8"
      >
        {/* Top row */}
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <div className="flex items-end gap-4 sm:gap-6 md:gap-8">
            <span className="font-black leading-none" style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}>
              {project.number}
            </span>
            <div className="flex flex-col gap-1 pb-1 sm:pb-2">
              <span className="text-xs sm:text-sm font-medium uppercase tracking-wider opacity-60">
                {project.category}
              </span>
              <span className="font-medium uppercase" style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}>
                {project.name}
              </span>
            </div>
          </div>
          <LiveProjectButton />
        </div>

        {/* Image grid */}
        <div className="flex gap-3 sm:gap-4 md:gap-6">
          {/* Left column - 40% */}
          <div className="w-[40%] flex flex-col gap-3 sm:gap-4 md:gap-6">
            <img
              src={project.col1Img1}
              alt={`${project.name} 1`}
              className="w-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] object-cover"
              style={{ height: 'clamp(130px, 16vw, 230px)' }}
            />
            <img
              src={project.col1Img2}
              alt={`${project.name} 2`}
              className="w-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] object-cover"
              style={{ height: 'clamp(160px, 22vw, 340px)' }}
            />
          </div>
          {/* Right column - 60% */}
          <div className="w-[60%]">
            <img
              src={project.col2Img}
              alt={`${project.name} 3`}
              className="w-full h-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] object-cover"
            />
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default function ProjectsSection() {
  return (
    <section id="creators" className="bg-[#0A0E1A] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 z-10 relative px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32">
      <FadeIn delay={0} y={30}>
        <h2 className="hero-heading font-black uppercase text-center leading-none tracking-tight mb-16 sm:mb-20 md:mb-28" style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}>
          Case Studies
        </h2>
      </FadeIn>

      <div className="max-w-6xl mx-auto">
        {projects.map((project, i) => (
          <ProjectCard key={project.number} project={project} index={i} />
        ))}
      </div>
    </section>
  )
}
