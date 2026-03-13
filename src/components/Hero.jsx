import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, Calendar, ArrowRight } from 'lucide-react'

const stats = [
  { value: '+15', label: 'Años de Experiencia', suffix: '' },
  { value: '+5.000', label: 'Pacientes Tratados', suffix: '' },
  { value: 'Única', label: 'Clínica en Colombia', suffix: '' },
]

// Floating geometric particles
const particles = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  size: Math.random() * 60 + 20,
  x: Math.random() * 100,
  y: Math.random() * 100,
  delay: Math.random() * 6,
  duration: Math.random() * 8 + 6,
  opacity: Math.random() * 0.12 + 0.04,
}))

export default function Hero() {
  const handleNavClick = (href) => {
    const target = document.querySelector(href)
    if (target) target.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #0a1628 0%, #0d1f3c 40%, #0a2540 70%, #0a1628 100%)',
      }}
    >
      {/* Animated background grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(0,180,216,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,180,216,1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Radial glow center */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 40%, rgba(0,100,160,0.4) 0%, transparent 70%)',
        }}
      />

      {/* Accent glow top-right */}
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] opacity-20"
        style={{
          background: 'radial-gradient(circle at center, rgba(0,180,216,0.5) 0%, transparent 60%)',
        }}
      />

      {/* Floating particles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full border border-[#00b4d8]"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            top: `${p.y}%`,
            opacity: p.opacity,
          }}
          animate={{
            y: [0, -30, 0],
            rotate: [0, 180, 360],
            opacity: [p.opacity, p.opacity * 2.5, p.opacity],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Cyan horizontal line accent */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#00b4d8] to-transparent opacity-60" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <div className="max-w-4xl">

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full border border-[#00b4d8]/40 bg-[#00b4d8]/10 backdrop-blur-sm"
          >
            <span className="w-2 h-2 rounded-full bg-[#00b4d8] animate-pulse" />
            <span className="text-[#00b4d8] text-xs font-semibold tracking-widest uppercase"
                  style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Medicina Regenerativa — Bogotá, Colombia
            </span>
          </motion.div>

          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black leading-[1.05] mb-6"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            <span className="text-white">Pioneros en </span>
            <span
              className="text-transparent"
              style={{
                background: 'linear-gradient(135deg, #00b4d8 0%, #90e0ef 50%, #00b4d8 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Medicina Regenerativa
            </span>
            <br />
            <span className="text-white">en América Latina</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-base sm:text-lg lg:text-xl text-[#94a3b8] leading-relaxed mb-10 max-w-3xl font-light"
            style={{ fontFamily: 'Open Sans, sans-serif' }}
          >
            Única Clínica en Colombia que Integra manejo de{' '}
            <span className="text-[#00b4d8] font-medium">Artrosis</span>,{' '}
            <span className="text-[#00b4d8] font-medium">Enfermedades Autoinmunes</span>,{' '}
            Patologías relacionadas con Dolor y protocolos que estimulan el{' '}
            <span className="text-[#00b4d8] font-medium">Sistema Inmunitario</span>.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="flex flex-col sm:flex-row gap-4 mb-16"
          >
            <button
              onClick={() => handleNavClick('#cita')}
              className="group flex items-center justify-center gap-3 px-8 py-4 rounded-full font-bold text-[#0a1628] text-base tracking-wide transition-all duration-300 hover:shadow-[0_0_30px_rgba(201,168,76,0.6)] hover:scale-105"
              style={{
                background: 'linear-gradient(135deg, #c9a84c, #e8cc7a)',
                fontFamily: 'Montserrat, sans-serif',
              }}
            >
              <Calendar size={18} />
              Agenda tu Cita
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <button
              onClick={() => handleNavClick('#metodo')}
              className="group flex items-center justify-center gap-3 px-8 py-4 rounded-full font-bold text-[#00b4d8] text-base tracking-wide border-2 border-[#00b4d8]/60 hover:border-[#00b4d8] hover:bg-[#00b4d8]/10 transition-all duration-300 hover:shadow-[0_0_25px_rgba(0,180,216,0.3)]"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Conoce el Método SANAA
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="grid grid-cols-3 gap-4 sm:gap-8 max-w-2xl"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.7 + i * 0.1 }}
                className="flex flex-col items-center sm:items-start text-center sm:text-left"
              >
                <div
                  className="text-2xl sm:text-3xl lg:text-4xl font-black text-transparent mb-1"
                  style={{
                    background: 'linear-gradient(135deg, #00b4d8, #90e0ef)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    fontFamily: 'Montserrat, sans-serif',
                  }}
                >
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-[#94a3b8] font-medium leading-tight"
                     style={{ fontFamily: 'Open Sans, sans-serif' }}>
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[#94a3b8] text-xs tracking-widest uppercase"
              style={{ fontFamily: 'Montserrat, sans-serif' }}>
          Explorar
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={20} className="text-[#00b4d8]" />
        </motion.div>
      </motion.div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24"
           style={{ background: 'linear-gradient(to bottom, transparent, #0a1628)' }} />
    </section>
  )
}
