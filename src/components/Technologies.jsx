import { motion } from 'framer-motion'
import { Wind, Lightbulb, Waves, Magnet, Zap, Leaf, Radio, Activity } from 'lucide-react'

const technologies = [
  {
    icon: Wind,
    name: 'Cámara Hiperbárica',
    description:
      'Oxigenación hiperbárica que aumenta la concentración de oxígeno en los tejidos, acelerando la regeneración celular y potenciando los efectos del tratamiento.',
    color: '#00b4d8',
  },
  {
    icon: Lightbulb,
    name: 'Biofotomodulación',
    description:
      'Terapia de luz de baja potencia que estimula la regeneración tisular, reduce la inflamación y mejora la función celular de forma no invasiva.',
    color: '#f59e0b',
  },
  {
    icon: Waves,
    name: 'Shock Waves',
    description:
      'Ondas de choque extracorpóreas que estimulan la reparación de tejidos blandos, tendones y huesos con alta efectividad clínica comprobada.',
    color: '#c9a84c',
  },
  {
    icon: Radio,
    name: 'Magnetoterapia',
    description:
      'Campos electromagnéticos de baja frecuencia que modulan la respuesta celular, reducen el dolor y aceleran la recuperación de lesiones.',
    color: '#8b5cf6',
  },
  {
    icon: Zap,
    name: 'Láser de Alta y Baja Frecuencia',
    description:
      'Terapia láser de precisión que penetra profundamente en tejidos para estimular la producción de colágeno y resolver inflamaciones crónicas.',
    color: '#ef4444',
  },
  {
    icon: Activity,
    name: 'TECAR Terapia',
    description:
      'Tecarterapia o diatermia capacitiva-resistiva que genera calor endógeno profundo, mejorando la circulación y acelerando la recuperación.',
    color: '#10b981',
  },
  {
    icon: Leaf,
    name: 'Ortobiológicos',
    description:
      'Compuestos biológicos derivados del propio paciente — PRP, factores de crecimiento y concentrados celulares — para una regeneración natural.',
    color: '#00b4d8',
  },
  {
    icon: Magnet,
    name: 'Transferencia Celular',
    description:
      'Protocolo avanzado de transferencia de células madre adultas con técnicas mínimamente invasivas y máxima precisión terapéutica.',
    color: '#c9a84c',
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: 'easeOut' },
  },
}

export default function Technologies() {
  return (
    <section
      id="tecnologia"
      className="py-24 lg:py-32 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0a1628 0%, #06101e 60%, #0a1628 100%)' }}
    >
      {/* Background subtle pattern */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(0,180,216,0.8) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }}
      />

      {/* Left glow */}
      <div
        className="absolute left-0 top-1/3 w-96 h-96 opacity-10"
        style={{ background: 'radial-gradient(circle, #00b4d8, transparent)' }}
      />
      {/* Right glow */}
      <div
        className="absolute right-0 bottom-1/4 w-80 h-80 opacity-10"
        style={{ background: 'radial-gradient(circle, #c9a84c, transparent)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16 lg:mb-20"
        >
          <span
            className="inline-block mb-4 text-xs font-bold tracking-[0.3em] uppercase text-[#c9a84c]"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            Equipamiento de vanguardia
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-5 leading-tight"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            Máxima{' '}
            <span
              className="text-transparent"
              style={{
                background: 'linear-gradient(135deg, #c9a84c, #e8cc7a)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Tecnología Médica
            </span>
          </h2>
          <p
            className="text-[#94a3b8] text-base lg:text-lg max-w-2xl mx-auto leading-relaxed"
            style={{ fontFamily: 'Open Sans, sans-serif' }}
          >
            Disponemos del equipamiento médico más avanzado de América Latina para garantizar los mejores resultados en cada tratamiento regenerativo.
          </p>
          <div className="mt-6 flex justify-center">
            <div className="w-16 h-[3px] rounded-full bg-gradient-to-r from-[#c9a84c] to-[#00b4d8]" />
          </div>
        </motion.div>

        {/* Technologies grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6"
        >
          {technologies.map((tech, index) => {
            const Icon = tech.icon
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group relative rounded-2xl p-6 cursor-default transition-all duration-400"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  backdropFilter: 'blur(10px)',
                  WebkitBackdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255,255,255,0.07)',
                }}
                whileHover={{
                  y: -5,
                  transition: { duration: 0.25 },
                }}
              >
                {/* Hover glow */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                  style={{
                    background: `radial-gradient(circle at top left, ${tech.color}10, transparent 70%)`,
                    border: `1px solid ${tech.color}30`,
                  }}
                />

                {/* Icon */}
                <div
                  className="relative w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                  style={{
                    background: `linear-gradient(135deg, ${tech.color}20, ${tech.color}08)`,
                    border: `1px solid ${tech.color}25`,
                    boxShadow: `0 0 20px ${tech.color}10`,
                  }}
                >
                  <Icon size={22} style={{ color: tech.color }} />
                </div>

                {/* Name */}
                <h3
                  className="text-white font-bold text-sm mb-3 leading-snug group-hover:text-[#00b4d8] transition-colors duration-300"
                  style={{ fontFamily: 'Montserrat, sans-serif' }}
                >
                  {tech.name}
                </h3>

                {/* Description */}
                <p
                  className="text-[#64748b] text-xs leading-relaxed group-hover:text-[#94a3b8] transition-colors duration-300"
                  style={{ fontFamily: 'Open Sans, sans-serif' }}
                >
                  {tech.description}
                </p>

                {/* Bottom glow line */}
                <div
                  className="absolute bottom-0 left-6 right-6 h-[1px] rounded-full opacity-0 group-hover:opacity-100 transition-all duration-400"
                  style={{ background: `linear-gradient(90deg, transparent, ${tech.color}, transparent)` }}
                />
              </motion.div>
            )
          })}
        </motion.div>

        {/* Bottom CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <p
            className="text-[#94a3b8] text-sm mb-6"
            style={{ fontFamily: 'Open Sans, sans-serif' }}
          >
            Todas nuestras tecnologías están disponibles en nuestra clínica de Bogotá
          </p>
          <button
            onClick={() => document.querySelector('#cita')?.scrollIntoView({ behavior: 'smooth' })}
            className="group inline-flex items-center gap-3 px-8 py-3.5 rounded-full font-bold text-sm tracking-wide transition-all duration-300 hover:shadow-[0_0_25px_rgba(201,168,76,0.4)]"
            style={{
              background: 'linear-gradient(135deg, #c9a84c, #e8cc7a)',
              color: '#0a1628',
              fontFamily: 'Montserrat, sans-serif',
            }}
          >
            Conocer Más Tecnologías
          </button>
        </motion.div>
      </div>
    </section>
  )
}
