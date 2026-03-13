import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Dna, Shield, Heart, Users, Microscope } from 'lucide-react'

const services = [
  {
    icon: Dna,
    title: 'Células Madre Adultas',
    description:
      'Elementos biológicos extraordinarios que se transforman en diferentes tipos de células especializadas. Reemplazan células deterioradas o muertas y estimulan los mecanismos naturales de reparación del organismo.',
    color: '#00b4d8',
    gradient: 'from-[#00b4d8]/20 to-[#00b4d8]/5',
  },
  {
    icon: Shield,
    title: 'SANAA Regen',
    description:
      'Eleva las defensas. Tratamiento basado en aplicación intravenosa de antioxidantes, estimulantes de la médula y del sistema inmunológico. Terapias con Cámara Hiperbárica y Biofotomodulación. Mejoran la respuesta ante el Covid en todas las edades.',
    color: '#c9a84c',
    gradient: 'from-[#c9a84c]/20 to-[#c9a84c]/5',
  },
  {
    icon: Heart,
    title: 'Manejo Integrativo del Dolor',
    description:
      'Protocolo desarrollado por la clínica. Preparación a nivel celular, disminuyendo inflamación, no solo en el lugar del dolor. Completo Detox. Transferencia de células y Ortobiológicos. Siempre por Médicos Especialistas.',
    color: '#e05a8a',
    gradient: 'from-[#e05a8a]/20 to-[#e05a8a]/5',
  },
  {
    icon: Users,
    title: 'Especialistas en Medicina Regenerativa',
    description:
      'Especialistas en Medicina Regenerativa y Células Madre, Manejo del Dolor, Ortopedia y Rehabilitación. Investigadores del Método SANAA dedicados a la excelencia clínica y la innovación.',
    color: '#7c3aed',
    gradient: 'from-[#7c3aed]/20 to-[#7c3aed]/5',
  },
  {
    icon: Microscope,
    title: 'Máxima Tecnología Médica',
    description:
      'Cámara Hiperbárica, Photomodulación, Shock Waves, Magnetoterapia, Láser de alta y baja frecuencia, TECAR, Transferencia de Células y compuestos Ortobiológicos de última generación.',
    color: '#10b981',
    gradient: 'from-[#10b981]/20 to-[#10b981]/5',
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
}

export default function Services() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="servicios"
      className="py-24 lg:py-32"
      style={{ background: 'linear-gradient(180deg, #0a1628 0%, #0d1f3c 50%, #0a1628 100%)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16 lg:mb-20"
        >
          <span
            className="inline-block mb-4 text-xs font-bold tracking-[0.3em] uppercase text-[#00b4d8]"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            Lo que ofrecemos
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-5 leading-tight"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            Nuestros{' '}
            <span
              className="text-transparent"
              style={{
                background: 'linear-gradient(135deg, #00b4d8, #90e0ef)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Servicios
            </span>
          </h2>
          <p
            className="text-[#94a3b8] text-base lg:text-lg max-w-2xl mx-auto leading-relaxed"
            style={{ fontFamily: 'Open Sans, sans-serif' }}
          >
            Tratamientos avanzados respaldados por investigación científica y la más alta tecnología médica disponible en América Latina.
          </p>
          <div className="mt-6 flex justify-center">
            <div className="w-16 h-[3px] rounded-full bg-gradient-to-r from-[#00b4d8] to-[#c9a84c]" />
          </div>
        </motion.div>

        {/* Cards grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                className={`group relative rounded-2xl p-7 cursor-default transition-all duration-400
                  ${index === 4 ? 'md:col-span-2 lg:col-span-1' : ''}
                `}
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
                whileHover={{
                  y: -6,
                  transition: { duration: 0.3 },
                }}
              >
                {/* Hover glow border */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                  style={{
                    border: `1px solid ${service.color}40`,
                    boxShadow: `0 0 30px ${service.color}20, inset 0 0 30px ${service.color}05`,
                  }}
                />

                {/* Top accent line */}
                <div
                  className="absolute top-0 left-8 right-8 h-[2px] rounded-full opacity-0 group-hover:opacity-100 transition-all duration-400"
                  style={{ background: `linear-gradient(90deg, transparent, ${service.color}, transparent)` }}
                />

                {/* Icon */}
                <div
                  className="relative w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110"
                  style={{
                    background: `linear-gradient(135deg, ${service.color}25, ${service.color}10)`,
                    border: `1px solid ${service.color}30`,
                  }}
                >
                  <Icon size={26} style={{ color: service.color }} />
                </div>

                {/* Content */}
                <h3
                  className="text-lg font-bold text-white mb-3 leading-snug"
                  style={{ fontFamily: 'Montserrat, sans-serif' }}
                >
                  {service.title}
                </h3>
                <p
                  className="text-[#94a3b8] text-sm leading-relaxed"
                  style={{ fontFamily: 'Open Sans, sans-serif' }}
                >
                  {service.description}
                </p>

                {/* Bottom tag */}
                <div className="mt-6 flex items-center gap-2">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: service.color }}
                  />
                  <span
                    className="text-xs font-semibold tracking-wider uppercase"
                    style={{ color: service.color, fontFamily: 'Montserrat, sans-serif' }}
                  >
                    Método SANAA
                  </span>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
