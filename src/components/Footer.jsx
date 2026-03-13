import { motion } from 'framer-motion'
import { Facebook, Youtube, Instagram, Phone, MapPin, Globe, Mail, ArrowRight } from 'lucide-react'

const quickLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Método SANAA', href: '#metodo' },
  { label: 'Tecnología', href: '#tecnologia' },
  { label: 'Especialistas', href: '#especialistas' },
  { label: 'Noticias', href: '#noticias' },
]

const serviceLinks = [
  'Células Madre Adultas',
  'SANAA Regen',
  'Manejo del Dolor',
  'Ortobiológicos',
  'Cámara Hiperbárica',
  'Biofotomodulación',
]

const socialLinks = [
  {
    icon: Facebook,
    label: 'Facebook',
    href: 'https://facebook.com',
    color: '#1877f2',
  },
  {
    icon: Youtube,
    label: 'YouTube',
    href: 'https://youtube.com',
    color: '#ff0000',
  },
  {
    icon: Instagram,
    label: 'Instagram',
    href: 'https://instagram.com',
    color: '#e4405f',
  },
]

const handleNavClick = (href) => {
  const target = document.querySelector(href)
  if (target) target.scrollIntoView({ behavior: 'smooth' })
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      style={{
        background: 'linear-gradient(180deg, #06101e 0%, #040c18 100%)',
        borderTop: '1px solid rgba(26,58,110,0.4)',
      }}
    >
      {/* Top wave accent */}
      <div
        className="h-[2px]"
        style={{ background: 'linear-gradient(90deg, transparent, #00b4d8, #c9a84c, transparent)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">

          {/* Column 1: Logo + description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="sm:col-span-2 lg:col-span-1"
          >
            {/* Logo */}
            <a
              href="#inicio"
              onClick={(e) => { e.preventDefault(); handleNavClick('#inicio') }}
              className="flex flex-col leading-none mb-5 group w-fit"
            >
              <span
                className="text-3xl font-black tracking-widest text-[#00b4d8] group-hover:text-white transition-colors duration-300"
                style={{ fontFamily: 'Montserrat, sans-serif' }}
              >
                SANAA
              </span>
              <span
                className="text-[9px] font-semibold tracking-[0.35em] text-[#c9a84c] uppercase"
                style={{ fontFamily: 'Montserrat, sans-serif' }}
              >
                EXPERIENCE
              </span>
            </a>

            <p
              className="text-[#64748b] text-sm leading-relaxed mb-6"
              style={{ fontFamily: 'Open Sans, sans-serif' }}
            >
              Pioneros en Tratamientos con Medicina Regenerativa en América Latina. Investigamos y desarrollamos el Método SANAA para transformar la calidad de vida de nuestros pacientes.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110"
                    style={{
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.08)',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = `${social.color}20`
                      e.currentTarget.style.borderColor = `${social.color}50`
                      e.currentTarget.style.boxShadow = `0 0 15px ${social.color}25`
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.05)'
                      e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
                      e.currentTarget.style.boxShadow = 'none'
                    }}
                  >
                    <Icon size={17} className="text-[#94a3b8]" />
                  </a>
                )
              })}
            </div>
          </motion.div>

          {/* Column 2: Quick links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4
              className="text-white font-bold text-sm tracking-wider uppercase mb-6"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Navegación
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href) }}
                    className="group flex items-center gap-2 text-[#64748b] hover:text-[#00b4d8] transition-colors duration-300 text-sm"
                    style={{ fontFamily: 'Open Sans, sans-serif' }}
                  >
                    <ArrowRight
                      size={12}
                      className="opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-300"
                    />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 3: Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4
              className="text-white font-bold text-sm tracking-wider uppercase mb-6"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Tratamientos
            </h4>
            <ul className="space-y-3">
              {serviceLinks.map((service) => (
                <li key={service}>
                  <a
                    href="#servicios"
                    onClick={(e) => { e.preventDefault(); handleNavClick('#servicios') }}
                    className="group flex items-center gap-2 text-[#64748b] hover:text-[#c9a84c] transition-colors duration-300 text-sm"
                    style={{ fontFamily: 'Open Sans, sans-serif' }}
                  >
                    <ArrowRight
                      size={12}
                      className="opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-300"
                    />
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 4: Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4
              className="text-white font-bold text-sm tracking-wider uppercase mb-6"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Contacto
            </h4>
            <div className="space-y-5">
              <a
                href="tel:+573507836166"
                className="flex items-start gap-3 group"
              >
                <div className="w-8 h-8 rounded-lg bg-[#00b4d8]/10 border border-[#00b4d8]/20 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-[#00b4d8]/20 transition-colors duration-300">
                  <Phone size={14} className="text-[#00b4d8]" />
                </div>
                <div>
                  <p
                    className="text-[#94a3b8] text-xs mb-0.5 uppercase tracking-wide"
                    style={{ fontFamily: 'Montserrat, sans-serif' }}
                  >
                    Teléfono
                  </p>
                  <p
                    className="text-[#64748b] text-sm group-hover:text-[#00b4d8] transition-colors duration-300"
                    style={{ fontFamily: 'Open Sans, sans-serif' }}
                  >
                    +57 350 783 6166
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#c9a84c]/10 border border-[#c9a84c]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin size={14} className="text-[#c9a84c]" />
                </div>
                <div>
                  <p
                    className="text-[#94a3b8] text-xs mb-0.5 uppercase tracking-wide"
                    style={{ fontFamily: 'Montserrat, sans-serif' }}
                  >
                    Dirección
                  </p>
                  <p
                    className="text-[#64748b] text-sm"
                    style={{ fontFamily: 'Open Sans, sans-serif' }}
                  >
                    Calle 119 No 15-45
                    <br />
                    Bogotá, Colombia
                  </p>
                </div>
              </div>

              <a
                href="https://www.sanaa.com.co"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 group"
              >
                <div className="w-8 h-8 rounded-lg bg-[#00b4d8]/10 border border-[#00b4d8]/20 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-[#00b4d8]/20 transition-colors duration-300">
                  <Globe size={14} className="text-[#00b4d8]" />
                </div>
                <div>
                  <p
                    className="text-[#94a3b8] text-xs mb-0.5 uppercase tracking-wide"
                    style={{ fontFamily: 'Montserrat, sans-serif' }}
                  >
                    Sitio Web
                  </p>
                  <p
                    className="text-[#64748b] text-sm group-hover:text-[#00b4d8] transition-colors duration-300"
                    style={{ fontFamily: 'Open Sans, sans-serif' }}
                  >
                    www.sanaa.com.co
                  </p>
                </div>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-14 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: '1px solid rgba(26,58,110,0.3)' }}
        >
          <p
            className="text-[#3d5068] text-xs text-center sm:text-left"
            style={{ fontFamily: 'Open Sans, sans-serif' }}
          >
            © {year} SANAA Experience — Medicina Regenerativa. Todos los derechos reservados.
          </p>
          <p
            className="text-[#3d5068] text-xs"
            style={{ fontFamily: 'Open Sans, sans-serif' }}
          >
            Bogotá, Colombia · Pioneros en América Latina
          </p>
        </div>
      </div>
    </footer>
  )
}
