import { motion } from 'framer-motion'
import { HelpCircle, FileX, Compass, ArrowRight } from 'lucide-react'

const painPoints = [
  {
    icon: HelpCircle,
    title: 'Skill Kuliah Sudah Tidak Relevan',
    description: 'Dunia kerja berubah cepat. Yang dipelajari di kampus 4 tahun lalu sudah outdated. Skill seperti data analysis, digital marketing, dan coding sekarang dibutuhkan di hampir semua industri.',
    color: 'primary',
  },
  {
    icon: FileX,
    title: 'Kalah Bersaing di Job Market',
    description: 'Ribuan pelamar untuk satu posisi. Tanpa skill yang demanded, CV Anda tenggelam. Fresh graduate harus bersaing dengan yang sudah punya pengalaman dan portfolio.',
    color: 'rose',
  },
  {
    icon: Compass,
    title: 'Bingung Mulai Dari Mana',
    description: 'Terlalu banyak resources online yang tidak terstruktur. Belajar sendiri dari YouTube tidak ada arahnya. Butuh guidance yang jelas dan proven path.',
    color: 'amber',
  },
]

const colorClasses = {
  primary: {
    bg: 'bg-primary-100',
    icon: 'text-primary-600',
    border: 'border-primary-200',
  },
  rose: {
    bg: 'bg-rose-100',
    icon: 'text-rose-600',
    border: 'border-rose-200',
  },
  amber: {
    bg: 'bg-amber-100',
    icon: 'text-amber-600',
    border: 'border-amber-200',
  },
}

export default function ProblemSection() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-secondary mb-4">
            Merasa Stuck di Karir?{' '}
            <span className="text-primary-500">Anda Tidak Sendirian.</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Ini yang dirasakan banyak profesional muda Indonesia:
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {painPoints.map((point, index) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`p-8 rounded-2xl border-2 ${colorClasses[point.color].border} bg-white hover:shadow-lg transition-all duration-300`}
            >
              <div className={`w-16 h-16 ${colorClasses[point.color].bg} rounded-xl flex items-center justify-center mb-6`}>
                <point.icon className={`w-8 h-8 ${colorClasses[point.color].icon}`} />
              </div>
              <h3 className="font-heading text-xl font-bold text-secondary mb-4">
                {point.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {point.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Transition Statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-accent-500 rounded-2xl transform rotate-1"></div>
          <div className="relative bg-secondary rounded-2xl p-8 md:p-12 text-center">
            <p className="text-xl md:text-2xl text-white font-medium leading-relaxed mb-6">
              Kabar baiknya? <span className="text-accent-400 font-bold">Skill digital bisa dipelajari dalam 3-6 bulan.</span>{' '}
              Yang Anda butuhkan adalah kurikulum yang tepat, mentor yang berpengalaman, dan support system yang solid.
            </p>
            <motion.a
              href="#methodology"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-secondary font-semibold rounded-lg hover:bg-gray-100 transition-colors"
            >
              Lihat Bagaimana SkillUp Bisa Bantu
              <ArrowRight className="w-5 h-5" />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
