import { motion } from 'framer-motion'
import { ShieldCheck, FlaskConical, Zap, Award, ArrowRight, CheckCircle2 } from 'lucide-react'

const features = [
  {
    icon: ShieldCheck,
    title: 'Activación Inmunológica',
    description: 'Activa las defensas inmunológicas de todos los pacientes mediante protocolos personalizados y precisos.',
  },
  {
    icon: FlaskConical,
    title: 'Investigación Propia',
    description: 'Investigado y desarrollado por los especialistas de la clínica, garantizando evidencia científica local.',
  },
  {
    icon: Zap,
    title: 'Protocolos con Células Madre',
    description: 'Aplicación de células madre adultas con protocolos estandarizados y seguros bajo supervisión especializada.',
  },
  {
    icon: Award,
    title: 'Especialistas Certificados',
    description: 'Siempre con registro Rethus verificado. Transparencia y seguridad en cada procedimiento médico.',
  },
]

const steps = [
  { number: '01', label: 'Evaluación Integral', desc: 'Diagnóstico completo y personalizado' },
  { number: '02', label: 'Preparación Celular', desc: 'Detox y optimización del entorno celular' },
  { number: '03', label: 'Aplicación Terapéutica', desc: 'Protocolo SANAA con células y ortobiológicos' },
  { number: '04', label: 'Seguimiento Continuo', desc: 'Monitoreo y ajuste del protocolo' },
]

export default function MetodoSanaa() {
  return (
    <section
      id="metodo"
      className="py-24 lg:py-32 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #f0f4f8 0%, #e8eef5 100%)' }}
    >
      {/* Decorative top wave */}
      <div
        className="absolute top-0 left-0 right-0 h-1"
        style={{ background: 'linear-gradient(90deg, #00b4d8, #1a3a6e, #c9a84c)' }}
      />

      {/* Background accent circles */}
      <div
        className="absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-5"
        style={{ background: 'radial-gradient(circle, #00b4d8, transparent)' }}
      />
      <div
        className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full opacity-5"
        style={{ background: 'radial-gradient(circle, #1a3a6e, transparent)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Two-column layout */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center mb-20">

          {/* Left: Text content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8 }}
          >
            <span
              className="inline-block mb-4 text-xs font-bold tracking-[0.3em] uppercase text-[#00b4d8]"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Nuestra metodología
            </span>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight mb-6"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              <span className="text-[#0a1628]">El Método </span>
              <span
                className="text-transparent"
                style={{
                  background: 'linear-gradient(135deg, #1a3a6e, #00b4d8)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                SANAA
              </span>
            </h2>
            <p
              className="text-[#4a5568] text-base lg:text-lg leading-relaxed mb-8"
              style={{ fontFamily: 'Open Sans, sans-serif' }}
            >
              El Método SANAA es el resultado de años de investigación clínica e innovación médica desarrollada por nuestros especialistas. Integra lo mejor de la medicina regenerativa con tecnología de vanguardia para ofrecer resultados excepcionales en el manejo del dolor, enfermedades autoinmunes y rejuvenecimiento celular.
            </p>

            {/* Features list */}
            <div className="grid sm:grid-cols-2 gap-5 mb-10">
              {features.map((f, i) => {
                const Icon = f.icon
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="flex items-start gap-4 p-4 rounded-xl bg-white shadow-[0_2px_15px_rgba(0,0,0,0.06)] border border-[#e2e8f0] hover:border-[#00b4d8]/30 hover:shadow-[0_4px_20px_rgba(0,180,216,0.1)] transition-all duration-300"
                  >
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-[#00b4d8]/15 to-[#1a3a6e]/10 flex items-center justify-center">
                      <Icon size={18} className="text-[#00b4d8]" />
                    </div>
                    <div>
                      <h4
                        className="text-[#0a1628] font-bold text-sm mb-1"
                        style={{ fontFamily: 'Montserrat, sans-serif' }}
                      >
                        {f.title}
                      </h4>
                      <p
                        className="text-[#718096] text-xs leading-relaxed"
                        style={{ fontFamily: 'Open Sans, sans-serif' }}
                      >
                        {f.description}
                      </p>
                    </div>
                  </motion.div>
                )
              })}
            </div>

            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => document.querySelector('#cita')?.scrollIntoView({ behavior: 'smooth' })}
              className="group flex items-center gap-3 px-8 py-4 rounded-full font-bold text-sm tracking-wide text-white transition-all duration-300 hover:shadow-[0_8px_30px_rgba(26,58,110,0.4)]"
              style={{
                background: 'linear-gradient(135deg, #1a3a6e, #0a1628)',
                fontFamily: 'Montserrat, sans-serif',
              }}
            >
              Solicitar Consulta Personalizada
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </motion.button>
          </motion.div>

          {/* Right: Visual — process steps */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Main visual card */}
            <div
              className="rounded-2xl p-8 lg:p-10 relative overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, #0a1628 0%, #1a3a6e 100%)',
                boxShadow: '0 25px 60px rgba(10,22,40,0.35)',
              }}
            >
              {/* Grid overlay */}
              <div
                className="absolute inset-0 opacity-[0.04]"
                style={{
                  backgroundImage: `linear-gradient(rgba(0,180,216,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,180,216,1) 1px, transparent 1px)`,
                  backgroundSize: '40px 40px',
                }}
              />

              {/* Glow */}
              <div
                className="absolute top-0 right-0 w-64 h-64 opacity-20"
                style={{ background: 'radial-gradient(circle, #00b4d8, transparent)' }}
              />

              <div className="relative z-10">
                <h3
                  className="text-xl font-black text-white mb-2"
                  style={{ fontFamily: 'Montserrat, sans-serif' }}
                >
                  Protocolo de Tratamiento
                </h3>
                <p
                  className="text-[#94a3b8] text-sm mb-8"
                  style={{ fontFamily: 'Open Sans, sans-serif' }}
                >
                  Un enfoque integral y personalizado en 4 etapas
                </p>

                {/* Steps */}
                <div className="space-y-5">
                  {steps.map((step, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
                      className="flex items-center gap-5 group"
                    >
                      {/* Step number */}
                      <div
                        className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center font-black text-sm border-2 border-[#00b4d8]/40 group-hover:border-[#00b4d8] transition-all duration-300"
                        style={{
                          background: 'rgba(0,180,216,0.1)',
                          fontFamily: 'Montserrat, sans-serif',
                          color: '#00b4d8',
                        }}
                      >
                        {step.number}
                      </div>

                      {/* Connector line */}
                      <div className="flex-1 min-w-0">
                        <div
                          className="font-bold text-white text-sm group-hover:text-[#00b4d8] transition-colors duration-300"
                          style={{ fontFamily: 'Montserrat, sans-serif' }}
                        >
                          {step.label}
                        </div>
                        <div
                          className="text-[#94a3b8] text-xs mt-0.5"
                          style={{ fontFamily: 'Open Sans, sans-serif' }}
                        >
                          {step.desc}
                        </div>
                      </div>

                      <CheckCircle2 size={18} className="text-[#00b4d8]/40 group-hover:text-[#00b4d8] transition-colors duration-300 flex-shrink-0" />
                    </motion.div>
                  ))}
                </div>

                {/* Bottom highlight */}
                <div className="mt-8 pt-6 border-t border-[#1a3a6e]">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-[#c9a84c] animate-pulse" />
                    <p
                      className="text-[#c9a84c] text-xs font-semibold tracking-wide"
                      style={{ fontFamily: 'Montserrat, sans-serif' }}
                    >
                      Siempre con Médicos Especialistas Certificados
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="absolute -bottom-5 -left-5 bg-white rounded-2xl px-5 py-4 shadow-[0_10px_30px_rgba(0,0,0,0.12)] border border-[#e2e8f0]"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00b4d8] to-[#1a3a6e] flex items-center justify-center">
                  <Award size={18} className="text-white" />
                </div>
                <div>
                  <div
                    className="text-[#0a1628] font-black text-sm"
                    style={{ fontFamily: 'Montserrat, sans-serif' }}
                  >
                    Método Certificado
                  </div>
                  <div
                    className="text-[#94a3b8] text-xs"
                    style={{ fontFamily: 'Open Sans, sans-serif' }}
                  >
                    Registro Rethus verificado
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
