import { Search } from 'lucide-react'

const navLinks = [
  { label: 'HOME', href: '#' },
  { label: 'PAGES', href: '#' },
  { label: 'PORTFOLIO', href: '#' },
  { label: 'BLOG', href: '#' },
  { label: 'CONTACT', href: '#' },
]

export function Navbar() {
  return (
    <nav className="absolute top-0 left-0 right-0 z-50 px-6 md:px-12 py-6 md:py-8">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex-shrink-0">
          <a href="#" className="text-2xl md:text-3xl font-bold font-display tracking-tight text-white hover:opacity-90 transition-opacity">
            Frisk
          </a>
        </div>

        {/* Center Navigation */}
        <div className="hidden md:flex items-center gap-8 lg:gap-12">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium tracking-wider text-white/90 hover:text-white transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Search */}
        <div className="flex items-center gap-2 text-white/90 hover:text-white transition-colors duration-300 cursor-pointer">
          <Search size={18} strokeWidth={2} />
          <span className="text-sm font-medium tracking-wider hidden sm:inline">SEARCH</span>
        </div>
      </div>
    </nav>
  )
}
