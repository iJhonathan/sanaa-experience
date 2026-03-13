import { motion } from 'framer-motion'
import { Calendar, Tag, ArrowRight, Clock } from 'lucide-react'

const articles = [
  {
    category: 'Medicina Regenerativa',
    categoryColor: '#00b4d8',
    date: 'Marzo 11, 2026',
    readTime: '6 min lectura',
    title: 'Células Madre: La Revolución de la Medicina Regenerativa en Bogotá',
    excerpt:
      'Las células madre representan uno de los avances científicos más prometedores del siglo XXI. Estos elementos biológicos extraordinarios, considerados como las «células maestras» del organismo, poseen la asombrosa capacidad de transformarse en diferentes tipos de células especializadas, desde neuronas hasta células musculares.',
    tag: 'Destacado',
    featured: true,
  },
  {
    category: 'Ortobiológicos',
    categoryColor: '#c9a84c',
    date: 'Febrero 22, 2026',
    readTime: '5 min lectura',
    title: 'Ortobiológicos: El Futuro del Tratamiento de Lesiones Deportivas',
    excerpt:
      'Los compuestos ortobiológicos representan una nueva era en el tratamiento de lesiones musculoesqueléticas. El plasma rico en plaquetas (PRP) y los factores de crecimiento derivados del propio paciente ofrecen resultados sorprendentes sin los riesgos de cirugías convencionales.',
    tag: 'Ortobiología',
    featured: false,
  },
  {
    category: 'Enfermedades Autoinmunes',
    categoryColor: '#10b981',
    date: 'Enero 30, 2026',
    readTime: '7 min lectura',
    title: 'Cómo la Medicina Regenerativa Transforma el Manejo de Enfermedades Autoinmunes',
    excerpt:
      'Las enfermedades autoinmunes afectan a millones de personas en América Latina. Los nuevos protocolos con células madre adultas y biofotomodulación están demostrando resultados prometedores en el control de la respuesta inmune desregulada, ofreciendo una alternativa real a los tratamientos convencionales.',
    tag: 'Autoinmunidad',
    featured: false,
  },
]

export default function Blog() {
  return (
    <section
      id="noticias"
      className="py-24 lg:py-32 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0a1628 0%, #0d1f3c 60%, #0a1628 100%)' }}
    >
      {/* Subtle bg pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(0,180,216,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,180,216,1) 1px, transparent 1px)`,
          backgroundSize: '80px 80px',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-14 gap-5"
        >
          <div>
            <span
              className="inline-block mb-4 text-xs font-bold tracking-[0.3em] uppercase text-[#00b4d8]"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Contenido científico
            </span>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Últimas{' '}
              <span
                className="text-transparent"
                style={{
                  background: 'linear-gradient(135deg, #00b4d8, #90e0ef)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Noticias
              </span>
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-[2px] rounded-full bg-[#00b4d8]" />
            <p
              className="text-[#94a3b8] text-sm"
              style={{ fontFamily: 'Open Sans, sans-serif' }}
            >
              Artículos sobre medicina regenerativa
            </p>
          </div>
        </motion.div>

        {/* Articles grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {articles.map((article, index) => (
            <motion.article
              key={index}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              className={`group relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-400 ${
                article.featured ? 'lg:col-span-1' : ''
              }`}
              style={{
                background: 'rgba(255,255,255,0.04)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
            >
              {/* Card top accent line */}
              <div
                className="h-[3px] w-full"
                style={{
                  background: `linear-gradient(90deg, ${article.categoryColor}, transparent)`,
                }}
              />

              {/* Featured tag */}
              {article.featured && (
                <div className="absolute top-5 right-5 z-10">
                  <span
                    className="px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase"
                    style={{
                      background: 'linear-gradient(135deg, #c9a84c, #e8cc7a)',
                      color: '#0a1628',
                      fontFamily: 'Montserrat, sans-serif',
                    }}
                  >
                    {article.tag}
                  </span>
                </div>
              )}

              <div className="p-7">
                {/* Meta info */}
                <div className="flex items-center gap-4 mb-5">
                  <div className="flex items-center gap-1.5">
                    <Tag size={11} style={{ color: article.categoryColor }} />
                    <span
                      className="text-[11px] font-semibold tracking-wide"
                      style={{ color: article.categoryColor, fontFamily: 'Montserrat, sans-serif' }}
                    >
                      {article.category}
                    </span>
                  </div>
                  <span className="w-1 h-1 rounded-full bg-[#475569]" />
                  <div className="flex items-center gap-1.5 text-[#64748b]">
                    <Clock size={11} />
                    <span
                      className="text-[11px]"
                      style={{ fontFamily: 'Open Sans, sans-serif' }}
                    >
                      {article.readTime}
                    </span>
                  </div>
                </div>

                {/* Title */}
                <h3
                  className="text-white font-bold text-base lg:text-lg leading-snug mb-4 group-hover:text-[#00b4d8] transition-colors duration-300"
                  style={{ fontFamily: 'Montserrat, sans-serif' }}
                >
                  {article.title}
                </h3>

                {/* Excerpt */}
                <p
                  className="text-[#64748b] text-sm leading-relaxed mb-6 line-clamp-4 group-hover:text-[#94a3b8] transition-colors duration-300"
                  style={{ fontFamily: 'Open Sans, sans-serif' }}
                >
                  {article.excerpt}
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-[#1e3a5f]/50">
                  <div className="flex items-center gap-2 text-[#64748b]">
                    <Calendar size={13} />
                    <span
                      className="text-xs"
                      style={{ fontFamily: 'Open Sans, sans-serif' }}
                    >
                      {article.date}
                    </span>
                  </div>
                  <div
                    className="flex items-center gap-2 text-xs font-semibold text-[#00b4d8] group-hover:gap-3 transition-all duration-300"
                    style={{ fontFamily: 'Montserrat, sans-serif' }}
                  >
                    Leer más
                    <ArrowRight size={13} />
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* View all */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <button
            className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-[#00b4d8]/40 text-[#00b4d8] font-semibold text-sm hover:bg-[#00b4d8]/10 hover:border-[#00b4d8] transition-all duration-300"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            Ver todos los artículos
            <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </motion.div>
      </div>
    </section>
  )
}
