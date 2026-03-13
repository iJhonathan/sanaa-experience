import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, MapPin, Calendar, Send, Video, CheckCircle2 } from 'lucide-react'

const services = [
  'Células Madre Adultas',
  'SANAA Regen',
  'Manejo Integrativo del Dolor',
  'Medicina Regenerativa General',
  'Ortobiológicos / PRP',
  'Cámara Hiperbárica',
  'Evaluación Inicial',
  'Otro',
]

export default function Appointment() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
    modality: 'presencial',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const inputBase =
    'w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white text-sm placeholder-[#475569] transition-all duration-300 focus:border-[#00b4d8] focus:bg-white/8 outline-none'

  return (
    <section
      id="cita"
      className="py-24 lg:py-32 relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #0a1628 0%, #0d2035 40%, #0f2540 70%, #0a1628 100%)',
      }}
    >
      {/* Background decorations */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(0,180,216,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,180,216,1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] opacity-15"
        style={{ background: 'radial-gradient(circle, rgba(0,180,216,0.4), transparent 60%)' }}
      />
      <div
        className="absolute bottom-0 left-0 w-[400px] h-[400px] opacity-10"
        style={{ background: 'radial-gradient(circle, rgba(201,168,76,0.5), transparent 60%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span
            className="inline-block mb-4 text-xs font-bold tracking-[0.3em] uppercase text-[#c9a84c]"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            Comienza tu tratamiento
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight mb-5"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            Agenda tu Cita —{' '}
            <span
              className="text-transparent"
              style={{
                background: 'linear-gradient(135deg, #c9a84c, #e8cc7a)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Presencial o Virtual
            </span>
          </h2>
          <p
            className="text-[#94a3b8] text-base lg:text-lg max-w-xl mx-auto leading-relaxed"
            style={{ fontFamily: 'Open Sans, sans-serif' }}
          >
            Nuestro equipo de especialistas está listo para atenderte y diseñar el protocolo ideal para tu caso.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10 lg:gap-14 items-start">

          {/* Left info panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Phone card */}
            <div
              className="rounded-2xl p-6 flex items-center gap-5 transition-all duration-300 hover:border-[#00b4d8]/40 hover:shadow-[0_8px_30px_rgba(0,180,216,0.15)]"
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.08)',
                backdropFilter: 'blur(12px)',
              }}
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#00b4d8]/20 to-[#00b4d8]/5 border border-[#00b4d8]/25 flex items-center justify-center flex-shrink-0">
                <Phone size={22} className="text-[#00b4d8]" />
              </div>
              <div>
                <p
                  className="text-[#94a3b8] text-xs mb-1 tracking-wide uppercase"
                  style={{ fontFamily: 'Montserrat, sans-serif' }}
                >
                  Línea de Atención
                </p>
                <a
                  href="tel:+573507836166"
                  className="text-white font-bold text-lg hover:text-[#00b4d8] transition-colors duration-300"
                  style={{ fontFamily: 'Montserrat, sans-serif' }}
                >
                  +57 350 783 6166
                </a>
                <p
                  className="text-[#64748b] text-xs mt-1"
                  style={{ fontFamily: 'Open Sans, sans-serif' }}
                >
                  Lunes a Sábado · 7am – 6pm
                </p>
              </div>
            </div>

            {/* Address card */}
            <div
              className="rounded-2xl p-6 flex items-center gap-5 transition-all duration-300 hover:border-[#c9a84c]/40 hover:shadow-[0_8px_30px_rgba(201,168,76,0.1)]"
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.08)',
                backdropFilter: 'blur(12px)',
              }}
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#c9a84c]/20 to-[#c9a84c]/5 border border-[#c9a84c]/25 flex items-center justify-center flex-shrink-0">
                <MapPin size={22} className="text-[#c9a84c]" />
              </div>
              <div>
                <p
                  className="text-[#94a3b8] text-xs mb-1 tracking-wide uppercase"
                  style={{ fontFamily: 'Montserrat, sans-serif' }}
                >
                  Nuestra Ubicación
                </p>
                <p
                  className="text-white font-bold text-sm"
                  style={{ fontFamily: 'Montserrat, sans-serif' }}
                >
                  Calle 119 No 15-45
                </p>
                <p
                  className="text-[#64748b] text-xs mt-1"
                  style={{ fontFamily: 'Open Sans, sans-serif' }}
                >
                  Bogotá, Colombia
                </p>
              </div>
            </div>

            {/* Modality cards */}
            <div className="grid grid-cols-2 gap-4">
              <div
                className="rounded-2xl p-5 text-center"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.07)',
                }}
              >
                <div className="w-10 h-10 rounded-full bg-[#00b4d8]/15 flex items-center justify-center mx-auto mb-3">
                  <Calendar size={18} className="text-[#00b4d8]" />
                </div>
                <p
                  className="text-white font-bold text-sm"
                  style={{ fontFamily: 'Montserrat, sans-serif' }}
                >
                  Presencial
                </p>
                <p
                  className="text-[#64748b] text-xs mt-1"
                  style={{ fontFamily: 'Open Sans, sans-serif' }}
                >
                  En nuestra clínica en Bogotá
                </p>
              </div>
              <div
                className="rounded-2xl p-5 text-center"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.07)',
                }}
              >
                <div className="w-10 h-10 rounded-full bg-[#c9a84c]/15 flex items-center justify-center mx-auto mb-3">
                  <Video size={18} className="text-[#c9a84c]" />
                </div>
                <p
                  className="text-white font-bold text-sm"
                  style={{ fontFamily: 'Montserrat, sans-serif' }}
                >
                  Virtual
                </p>
                <p
                  className="text-[#64748b] text-xs mt-1"
                  style={{ fontFamily: 'Open Sans, sans-serif' }}
                >
                  Consulta desde cualquier lugar
                </p>
              </div>
            </div>

            {/* Website */}
            <p
              className="text-center text-[#64748b] text-sm"
              style={{ fontFamily: 'Open Sans, sans-serif' }}
            >
              <span className="text-[#94a3b8]">Web:</span>{' '}
              <a
                href="https://www.sanaa.com.co"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#00b4d8] hover:underline"
              >
                www.sanaa.com.co
              </a>
            </p>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-3"
          >
            <div
              className="rounded-2xl p-8 lg:p-10"
              style={{
                background: 'rgba(255,255,255,0.05)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                border: '1px solid rgba(255,255,255,0.1)',
              }}
            >
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10"
                >
                  <div className="w-16 h-16 rounded-full bg-[#00b4d8]/15 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 size={36} className="text-[#00b4d8]" />
                  </div>
                  <h3
                    className="text-white text-2xl font-black mb-3"
                    style={{ fontFamily: 'Montserrat, sans-serif' }}
                  >
                    ¡Solicitud Enviada!
                  </h3>
                  <p
                    className="text-[#94a3b8] leading-relaxed"
                    style={{ fontFamily: 'Open Sans, sans-serif' }}
                  >
                    Nuestro equipo se pondrá en contacto contigo a la brevedad para confirmar tu cita. También puedes llamarnos directamente al{' '}
                    <a href="tel:+573507836166" className="text-[#00b4d8] font-semibold">
                      +57 350 783 6166
                    </a>
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-8 px-6 py-3 rounded-full border border-[#00b4d8]/40 text-[#00b4d8] text-sm font-semibold hover:bg-[#00b4d8]/10 transition-all duration-300"
                    style={{ fontFamily: 'Montserrat, sans-serif' }}
                  >
                    Enviar otra solicitud
                  </button>
                </motion.div>
              ) : (
                <>
                  <h3
                    className="text-white text-xl font-black mb-7"
                    style={{ fontFamily: 'Montserrat, sans-serif' }}
                  >
                    Solicitar Cita
                  </h3>

                  {/* Modality toggle */}
                  <div className="flex gap-3 mb-7">
                    {['presencial', 'virtual'].map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setForm({ ...form, modality: m })}
                        className={`flex-1 py-2.5 rounded-xl text-sm font-semibold capitalize transition-all duration-300 ${
                          form.modality === m
                            ? 'bg-[#00b4d8] text-white shadow-[0_4px_15px_rgba(0,180,216,0.4)]'
                            : 'bg-white/5 text-[#94a3b8] border border-white/10 hover:bg-white/10'
                        }`}
                        style={{ fontFamily: 'Montserrat, sans-serif' }}
                      >
                        {m === 'presencial' ? '🏥 Presencial' : '💻 Virtual'}
                      </button>
                    ))}
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          className="block text-[#94a3b8] text-xs font-semibold mb-2 tracking-wide uppercase"
                          style={{ fontFamily: 'Montserrat, sans-serif' }}
                        >
                          Nombre Completo *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          required
                          placeholder="Tu nombre completo"
                          className={inputBase}
                          style={{ fontFamily: 'Open Sans, sans-serif' }}
                        />
                      </div>
                      <div>
                        <label
                          className="block text-[#94a3b8] text-xs font-semibold mb-2 tracking-wide uppercase"
                          style={{ fontFamily: 'Montserrat, sans-serif' }}
                        >
                          Correo Electrónico *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          required
                          placeholder="tu@email.com"
                          className={inputBase}
                          style={{ fontFamily: 'Open Sans, sans-serif' }}
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          className="block text-[#94a3b8] text-xs font-semibold mb-2 tracking-wide uppercase"
                          style={{ fontFamily: 'Montserrat, sans-serif' }}
                        >
                          Teléfono / WhatsApp *
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={form.phone}
                          onChange={handleChange}
                          required
                          placeholder="+57 300 000 0000"
                          className={inputBase}
                          style={{ fontFamily: 'Open Sans, sans-serif' }}
                        />
                      </div>
                      <div>
                        <label
                          className="block text-[#94a3b8] text-xs font-semibold mb-2 tracking-wide uppercase"
                          style={{ fontFamily: 'Montserrat, sans-serif' }}
                        >
                          Servicio de Interés *
                        </label>
                        <select
                          name="service"
                          value={form.service}
                          onChange={handleChange}
                          required
                          className={`${inputBase} cursor-pointer`}
                          style={{ fontFamily: 'Open Sans, sans-serif' }}
                        >
                          <option value="" disabled style={{ background: '#0a1628' }}>
                            Selecciona un servicio
                          </option>
                          {services.map((s) => (
                            <option key={s} value={s} style={{ background: '#0a1628' }}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        className="block text-[#94a3b8] text-xs font-semibold mb-2 tracking-wide uppercase"
                        style={{ fontFamily: 'Montserrat, sans-serif' }}
                      >
                        Mensaje / Descripción de Síntomas
                      </label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        rows={4}
                        placeholder="Cuéntanos brevemente tu situación o consulta…"
                        className={`${inputBase} resize-none`}
                        style={{ fontFamily: 'Open Sans, sans-serif' }}
                      />
                    </div>

                    <button
                      type="submit"
                      className="group w-full flex items-center justify-center gap-3 py-4 rounded-xl font-bold text-[#0a1628] text-sm tracking-wide transition-all duration-300 hover:shadow-[0_8px_30px_rgba(201,168,76,0.5)] hover:scale-[1.01]"
                      style={{
                        background: 'linear-gradient(135deg, #c9a84c, #e8cc7a)',
                        fontFamily: 'Montserrat, sans-serif',
                      }}
                    >
                      <Send size={16} />
                      Enviar Solicitud de Cita
                      <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                    </button>

                    <p
                      className="text-center text-[#475569] text-xs"
                      style={{ fontFamily: 'Open Sans, sans-serif' }}
                    >
                      Tu información es confidencial y está protegida. Nos comunicaremos contigo en máximo 24 horas.
                    </p>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
