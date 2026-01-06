import { motion } from 'framer-motion'
import { Linkedin, Award, Users, ArrowRight } from 'lucide-react'

const mentors = [
  {
    name: 'Budi Setiawan',
    role: 'Senior Software Engineer di Tokopedia',
    experience: '8 tahun di software engineering',
    background: 'Ex-Gojek, Ex-Bukalapak. Lulusan ITB.',
    teaching: 'Full Stack Web Development',
    funFact: 'Sudah mentor 500+ students, 80% sekarang kerja di tech',
    avatar: 'BS',
    color: 'primary',
  },
  {
    name: 'Anisa Rahma',
    role: 'Lead Data Scientist di Grab',
    experience: '6 tahun di data science',
    background: 'PhD Candidate NUS Singapore. Ex-Shopee.',
    teaching: 'Data Science & Analytics',
    funFact: 'Paper-nya di-cite 100+ kali di academic journals',
    avatar: 'AR',
    color: 'blue',
  },
  {
    name: 'Denny Pratama',
    role: 'Design Lead di Traveloka',
    experience: '7 tahun di product design',
    background: 'Ex-OVO, Ex-agency. Speaker di design conferences.',
    teaching: 'UI/UX Design',
    funFact: 'Redesign Traveloka app yang dipakai jutaan user',
    avatar: 'DP',
    color: 'purple',
  },
  {
    name: 'Maya Indira',
    role: 'CMO di Startup Unicorn',
    experience: '10 tahun di digital marketing',
    background: 'Ex-Google Indonesia. Forbes 30 Under 30.',
    teaching: 'Digital Marketing',
    funFact: 'Pernah handle marketing budget $10M+',
    avatar: 'MI',
    color: 'orange',
  },
]

const colorClasses = {
  primary: {
    bg: 'bg-primary-500',
    light: 'bg-primary-100',
    text: 'text-primary-600',
  },
  blue: {
    bg: 'bg-blue-500',
    light: 'bg-blue-100',
    text: 'text-blue-600',
  },
  purple: {
    bg: 'bg-purple-500',
    light: 'bg-purple-100',
    text: 'text-purple-600',
  },
  orange: {
    bg: 'bg-orange-500',
    light: 'bg-orange-100',
    text: 'text-orange-600',
  },
}

export default function MentorsSection() {
  return (
    <section id="mentors" className="section-padding bg-background">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-secondary mb-4">
            Belajar dari yang <span className="gradient-text">Sudah Terbukti</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Praktisi dari top tech companies dengan pengalaman nyata di industri
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {mentors.map((mentor, index) => (
            <motion.div
              key={mentor.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                {/* Avatar Section */}
                <div className={`relative h-48 ${colorClasses[mentor.color].bg} flex items-center justify-center`}>
                  <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-lg">
                    <span className={`font-heading text-3xl font-bold ${colorClasses[mentor.color].text}`}>
                      {mentor.avatar}
                    </span>
                  </div>
                  {/* LinkedIn Icon */}
                  <button className="absolute top-4 right-4 w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors">
                    <Linkedin className="w-4 h-4" />
                  </button>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-heading text-lg font-bold text-secondary mb-1">
                    {mentor.name}
                  </h3>
                  <p className={`text-sm font-medium ${colorClasses[mentor.color].text} mb-3`}>
                    {mentor.role}
                  </p>

                  <div className="space-y-2 text-sm text-gray-600 mb-4">
                    <div className="flex items-start gap-2">
                      <Award className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                      <span>{mentor.experience}</span>
                    </div>
                    <p className="text-gray-500 text-xs">{mentor.background}</p>
                  </div>

                  <div className={`${colorClasses[mentor.color].light} rounded-lg p-3 mb-4`}>
                    <p className="text-xs text-gray-500 mb-1">Mengajar</p>
                    <p className={`font-medium text-sm ${colorClasses[mentor.color].text}`}>
                      {mentor.teaching}
                    </p>
                  </div>

                  <div className="flex items-start gap-2 text-xs text-gray-500">
                    <Users className="w-4 h-4 flex-shrink-0" />
                    <span>{mentor.funFact}</span>
                  </div>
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
            className="inline-flex items-center gap-2 px-6 py-3 bg-white border-2 border-gray-200 text-secondary font-semibold rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-all"
          >
            Lihat Semua 25+ Mentor Kami
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
