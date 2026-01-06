import { motion } from 'framer-motion'
import { Quote, TrendingUp, Calendar, ArrowRight } from 'lucide-react'

const stories = [
  {
    name: 'Rina Wijaya',
    before: 'Fresh graduate Sastra Inggris, unemployed 8 bulan',
    after: 'Junior Frontend Developer di Tokopedia',
    salaryJump: 'Dari 0 ke Rp 12 juta/bulan',
    program: 'Full Stack Web Development',
    timeline: 'Dapat kerja 2 bulan setelah graduate',
    quote: 'Background kuliah saya nggak ada hubungannya sama coding. Tapi SkillUp prove bahwa siapapun bisa belajar tech. Sekarang saya kerja di company impian!',
    avatar: 'RW',
    color: 'primary',
  },
  {
    name: 'Andi Pratama',
    before: 'Admin staff di bank, 4 tahun, stuck',
    after: 'Data Analyst di Shopee',
    salaryJump: 'Dari Rp 5 juta ke Rp 14 juta/bulan',
    program: 'Data Science & Analytics',
    timeline: 'Career switch dalam 5 bulan',
    quote: 'Umur 28, saya pikir sudah terlambat untuk ganti karir. Ternyata nggak. Data science sekarang jadi passion saya.',
    avatar: 'AP',
    color: 'blue',
  },
  {
    name: 'Sinta Dewi',
    before: 'Graphic designer freelance, income tidak stabil',
    after: 'UI/UX Designer di Gojek',
    salaryJump: 'Dari Rp 4-7 juta tidak tetap ke Rp 11 juta tetap',
    program: 'UI/UX Design',
    timeline: 'Transisi dalam 4 bulan',
    quote: 'Dari desain poster ke desain produk yang dipakai jutaan orang. Skill graphic design jadi fondasi, tapi UX research dan thinking-nya yang bikin beda.',
    avatar: 'SD',
    color: 'purple',
  },
]

const colorClasses = {
  primary: {
    bg: 'bg-primary-500',
    light: 'bg-primary-100',
    text: 'text-primary-600',
    border: 'border-primary-200',
  },
  blue: {
    bg: 'bg-blue-500',
    light: 'bg-blue-100',
    text: 'text-blue-600',
    border: 'border-blue-200',
  },
  purple: {
    bg: 'bg-purple-500',
    light: 'bg-purple-100',
    text: 'text-purple-600',
    border: 'border-purple-200',
  },
}

export default function SuccessStoriesSection() {
  return (
    <section id="stories" className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-secondary mb-4">
            Dari Berbagai Background,{' '}
            <span className="gradient-text">Satu Tujuan</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Cerita nyata alumni yang berhasil transform karirnya
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {stories.map((story, index) => (
            <motion.div
              key={story.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className={`h-full bg-white rounded-2xl border-2 ${colorClasses[story.color].border} overflow-hidden hover:shadow-xl transition-all duration-300`}>
                {/* Header with Avatar */}
                <div className={`${colorClasses[story.color].bg} p-6 relative`}>
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg">
                      <span className={`font-heading text-xl font-bold ${colorClasses[story.color].text}`}>
                        {story.avatar}
                      </span>
                    </div>
                    <div className="text-white">
                      <h3 className="font-heading text-xl font-bold">{story.name}</h3>
                      <p className="text-white/80 text-sm">{story.program}</p>
                    </div>
                  </div>
                  <Quote className="absolute top-4 right-4 w-8 h-8 text-white/20" />
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Before/After */}
                  <div className="space-y-3 mb-6">
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-xs text-gray-500">1</span>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Sebelum</p>
                        <p className="text-sm text-gray-600">{story.before}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className={`w-6 h-6 rounded-full ${colorClasses[story.color].bg} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                        <span className="text-xs text-white">2</span>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Sesudah</p>
                        <p className={`text-sm font-medium ${colorClasses[story.color].text}`}>{story.after}</p>
                      </div>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className={`${colorClasses[story.color].light} rounded-xl p-4 mb-6`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <TrendingUp className={`w-5 h-5 ${colorClasses[story.color].text}`} />
                        <span className={`text-sm font-semibold ${colorClasses[story.color].text}`}>
                          {story.salaryJump}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-500">
                        <Calendar className="w-4 h-4" />
                        <span className="text-xs">{story.timeline}</span>
                      </div>
                    </div>
                  </div>

                  {/* Quote */}
                  <blockquote className="text-gray-600 text-sm italic leading-relaxed">
                    "{story.quote}"
                  </blockquote>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="btn-primary text-lg"
          >
            Mau Jadi Success Story Selanjutnya?
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
