export default function ContactButton() {
  return (
    <a
      href="http://f9xr.github.io/pages/contact.html"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block rounded-full px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base font-medium uppercase tracking-widest text-white border-2 border-white/30"
      style={{
        background: 'linear-gradient(123deg, #1E3A5F 7%, #3B82F6 37%, #8B5CF6 72%, #A78BFA 100%)',
        boxShadow: '0px 4px 4px rgba(59, 130, 246, 0.25), inset 4px 4px 12px #6366F1',
      }}
    >
      Get Started
    </a>
  )
}
