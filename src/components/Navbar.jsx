import { useState, useEffect } from 'react'
import { Menu, X, Phone } from 'lucide-react'

const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Método SANAA', href: '#metodo' },
  { label: 'Tecnología', href: '#tecnologia' },
  { label: 'Noticias', href: '#noticias' },
  { label: 'Contacto', href: '#cita' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
    setMenuOpen(false)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#0a1628]/95 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.4)] border-b border-[#1a3a6e]/50'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <a
            href="#inicio"
            onClick={(e) => handleNavClick(e, '#inicio')}
            className="flex flex-col leading-none group"
          >
            <span className="text-3xl font-black tracking-widest text-[#00b4d8] group-hover:text-white transition-colors duration-300"
                  style={{ fontFamily: 'Montserrat, sans-serif' }}>
              SANAA
            </span>
            <span className="text-[9px] font-semibold tracking-[0.35em] text-[#c9a84c] uppercase"
                  style={{ fontFamily: 'Montserrat, sans-serif' }}>
              EXPERIENCE
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-sm font-medium text-[#94a3b8] hover:text-[#00b4d8] transition-colors duration-300 tracking-wide relative group"
                style={{ fontFamily: 'Montserrat, sans-serif' }}
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#00b4d8] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Right side: phone + CTA */}
          <div className="hidden lg:flex items-center gap-5">
            <a
              href="tel:+573507836166"
              className="flex items-center gap-2 text-sm text-[#94a3b8] hover:text-[#00b4d8] transition-colors duration-300"
            >
              <Phone size={15} className="text-[#00b4d8]" />
              <span style={{ fontFamily: 'Montserrat, sans-serif' }}>+57 350 783 6166</span>
            </a>
            <a
              href="#cita"
              onClick={(e) => handleNavClick(e, '#cita')}
              className="px-5 py-2.5 bg-[#c9a84c] hover:bg-[#e8cc7a] text-[#0a1628] text-sm font-bold rounded-full transition-all duration-300 hover:shadow-[0_0_20px_rgba(201,168,76,0.5)] tracking-wide"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Agenda tu Cita
            </a>
          </div>

          {/* Mobile: hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-white p-2 hover:text-[#00b4d8] transition-colors"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden transition-all duration-500 overflow-hidden ${
          menuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-[#0a1628]/98 backdrop-blur-xl border-t border-[#1a3a6e]/50 px-6 py-6 flex flex-col gap-5">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-base font-medium text-[#94a3b8] hover:text-[#00b4d8] transition-colors duration-300 py-1 border-b border-[#1a3a6e]/30"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="tel:+573507836166"
            className="flex items-center gap-2 text-[#00b4d8] font-medium"
          >
            <Phone size={16} />
            +57 350 783 6166
          </a>
          <a
            href="#cita"
            onClick={(e) => handleNavClick(e, '#cita')}
            className="mt-2 text-center px-6 py-3 bg-[#c9a84c] text-[#0a1628] font-bold rounded-full tracking-wide"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            Agenda tu Cita
          </a>
        </div>
      </div>
    </header>
  )
}
