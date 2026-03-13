import { motion } from 'framer-motion'
import { GraduationCap, BadgeCheck, BookOpen, Star, Users, Trophy } from 'lucide-react'

const credentials = [
  {
    icon: GraduationCap,
    title: 'Medicina Regenerativa',
    description: 'Especialistas con formación avanzada en Medicina Regenerativa y terapia con Células Madre de reconocidas universidades.',
  },
  {
    icon: BadgeCheck,
    title: 'Registro Rethus Certificado',
    description: 'Todos nuestros médicos cuentan con registro Rethus verificado y vigente, garantizando su idoneidad profesional.',
  },
  {
    icon: BookOpen,
    title: 'Investigadores del Método SANAA',
    description: 'Investigadores activos que desarrollaron y continúan perfeccionando el Método SANAA con base en evidencia clínica.',
  },
  {
    icon: Star,
    title: 'Manejo del Dolor',
    description: 'Expertos en el Protocolo Integrativo de Dolor con enfoque multidisciplinar y visión global del paciente.',
  },
  {
    icon: Trophy,
    title: 'Ortopedia y Rehabilitación',
    description: 'Especialistas en ortopedia, traumatología y rehabilitación con formación en ortobiológicos y medicina regenerativa.',
  },
  {
    icon: Users,
    title: 'Equipo Multidisciplinar',
    description: 'Un equipo coordinado que integra distintas especialidades para ofrecer un cuidado completo e integral a cada paciente.',
  },
]

const stats = [
  { value: '+15', label: 'Años de Experiencia Clínica' },
  { value: '+5.000', label: 'Pacientes Recuperados' },
  { value: '100%', label: 'Especialistas Certificados' },
  { value: '#1', label: 'Clínica Regenerativa en Colombia' },
]

export default function Specialists() {
  return (
    <section
      id="especialistas"
      className="py-24 lg:py-32 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #f0f4f8 0%, #e8eef5 100%)' }}
    >
      {/* Decorative accent */}
      <div
        className="absolute top-0 left-0 right-0 h-1"
        style={{ background: 'linear-gradient(90deg, #c9a84c, #00b4d8, #1a3a6e)' }}
      />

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
            El equipo detrás del método
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight mb-5"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            <span className="text-[#0a1628]">Nuestros </span>
            <span
              className="text-transparent"
              style={{
                background: 'linear-gradient(135deg, #1a3a6e, #00b4d8)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Especialistas
            </span>
          </h2>
          <p
            className="text-[#4a5568] text-base lg:text-lg max-w-2xl mx-auto leading-relaxed"
            style={{ fontFamily: 'Open Sans, sans-serif' }}
          >
            Un equipo de profesionales altamente cualificados, investigadores y pioneros en medicina regenerativa, dedicados a brindar la más alta calidad de atención.
          </p>
          <div className="mt-6 flex justify-center">
            <div className="w-16 h-[3px] rounded-full bg-gradient-to-r from-[#1a3a6e] to-[#00b4d8]" />
          </div>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="text-center py-6 px-4 rounded-2xl bg-white shadow-[0_4px_20px_rgba(0,0,0,0.07)] border border-[#e2e8f0] hover:border-[#00b4d8]/30 hover:shadow-[0_8px_30px_rgba(0,180,216,0.12)] transition-all duration-300"
            >
              <div
                className="text-3xl lg:text-4xl font-black mb-2 text-transparent"
                style={{
                  background: 'linear-gradient(135deg, #1a3a6e, #00b4d8)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  fontFamily: 'Montserrat, sans-serif',
                }}
              >
                {stat.value}
              </div>
              <div
                className="text-[#64748b] text-xs font-medium leading-tight"
                style={{ fontFamily: 'Open Sans, sans-serif' }}
              >
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Credentials grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {credentials.map((cred, index) => {
            const Icon = cred.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="flex items-start gap-5 p-6 rounded-2xl bg-white shadow-[0_2px_15px_rgba(0,0,0,0.06)] border border-[#e2e8f0] hover:shadow-[0_8px_30px_rgba(0,0,0,0.1)] hover:border-[#00b4d8]/30 transition-all duration-300 group"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-[#0a1628] to-[#1a3a6e] flex items-center justify-center shadow-[0_4px_12px_rgba(10,22,40,0.2)] group-hover:shadow-[0_4px_16px_rgba(0,180,216,0.3)] transition-all duration-300">
                  <Icon size={20} className="text-[#00b4d8]" />
                </div>
                <div>
                  <h3
                    className="text-[#0a1628] font-bold text-sm mb-2"
                    style={{ fontFamily: 'Montserrat, sans-serif' }}
                  >
                    {cred.title}
                  </h3>
                  <p
                    className="text-[#718096] text-xs leading-relaxed"
                    style={{ fontFamily: 'Open Sans, sans-serif' }}
                  >
                    {cred.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <div
            className="inline-block rounded-2xl px-8 py-6 border border-[#e2e8f0] bg-white shadow-[0_4px_20px_rgba(0,0,0,0.06)] max-w-xl"
          >
            <p
              className="text-[#0a1628] font-bold text-lg mb-2"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              ¿Listo para conocer nuestro equipo?
            </p>
            <p
              className="text-[#64748b] text-sm mb-5"
              style={{ fontFamily: 'Open Sans, sans-serif' }}
            >
              Agenda una consulta presencial o virtual y recibe una evaluación personalizada.
            </p>
            <button
              onClick={() => document.querySelector('#cita')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-7 py-3 rounded-full font-bold text-sm text-[#0a1628] tracking-wide transition-all duration-300 hover:shadow-[0_6px_20px_rgba(201,168,76,0.4)]"
              style={{
                background: 'linear-gradient(135deg, #c9a84c, #e8cc7a)',
                fontFamily: 'Montserrat, sans-serif',
              }}
            >
              Agenda tu Cita — Presencial o Virtual
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
