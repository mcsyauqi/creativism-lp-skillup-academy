import { motion } from 'framer-motion'
import { Play, Users, Laptop, MessageSquare, Briefcase } from 'lucide-react'

const methodComponents = [
  {
    step: 1,
    icon: Play,
    title: 'Self-Paced Learning',
    description: 'Video lessons yang bisa ditonton kapan saja. Materi dibuat oleh praktisi industri, bukan akademisi. Selalu updated mengikuti industry trends.',
    detail: '40% dari waktu belajar',
    color: 'primary',
  },
  {
    step: 2,
    icon: Users,
    title: 'Live Sessions dengan Mentor',
    description: 'Weekly live Q&A dan code review dengan mentor. Tanya langsung, dapat feedback real-time. Bukan recording, interaksi nyata.',
    detail: '2x seminggu, 2 jam per session',
    color: 'blue',
  },
  {
    step: 3,
    icon: Laptop,
    title: 'Hands-on Projects',
    description: 'Belajar sambil bikin. Setiap modul ada project yang harus diselesaikan. Di akhir program, Anda punya portfolio 3-5 real projects.',
    detail: 'Portfolio siap untuk job application',
    color: 'purple',
  },
  {
    step: 4,
    icon: MessageSquare,
    title: 'Peer Learning Community',
    description: 'Study group dengan sesama learners. Diskusi di Slack, pair programming, saling review. Belajar dari peers kadang lebih efektif.',
    detail: 'Lifetime access ke community',
    color: 'orange',
  },
  {
    step: 5,
    icon: Briefcase,
    title: 'Career Support',
    description: 'Bukan berhenti di sertifikat. CV review, mock interview, portfolio feedback, sampai job matching dengan 100+ company partners.',
    detail: 'Job guarantee atau uang kembali*',
    color: 'accent',
  },
]

const colorClasses = {
  primary: {
    bg: 'bg-primary-100',
    icon: 'text-primary-600',
    ring: 'ring-primary-200',
    line: 'from-primary-300',
  },
  blue: {
    bg: 'bg-blue-100',
    icon: 'text-blue-600',
    ring: 'ring-blue-200',
    line: 'from-blue-300',
  },
  purple: {
    bg: 'bg-purple-100',
    icon: 'text-purple-600',
    ring: 'ring-purple-200',
    line: 'from-purple-300',
  },
  orange: {
    bg: 'bg-orange-100',
    icon: 'text-orange-600',
    ring: 'ring-orange-200',
    line: 'from-orange-300',
  },
  accent: {
    bg: 'bg-accent-100',
    icon: 'text-accent-600',
    ring: 'ring-accent-200',
    line: 'from-accent-300',
  },
}

export default function MethodologySection() {
  return (
    <section id="methodology" className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-secondary mb-4">
            Bukan Sekadar <span className="gradient-text">Nonton Video</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Metodologi belajar yang terbukti menghasilkan
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline Line - Desktop */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-300 via-purple-300 to-accent-300 transform -translate-x-1/2" />

          <div className="space-y-8 lg:space-y-0">
            {methodComponents.map((method, index) => (
              <motion.div
                key={method.step}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative lg:flex lg:items-center ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                {/* Content Card */}
                <div className={`lg:w-5/12 ${index % 2 === 0 ? 'lg:pr-16' : 'lg:pl-16'}`}>
                  <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8 shadow-lg hover:shadow-xl transition-shadow">
                    <div className="flex items-start gap-4">
                      <div className={`w-14 h-14 ${colorClasses[method.color].bg} rounded-xl flex items-center justify-center flex-shrink-0 ring-4 ${colorClasses[method.color].ring}`}>
                        <method.icon className={`w-7 h-7 ${colorClasses[method.color].icon}`} />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-heading text-xl font-bold text-secondary mb-2">
                          {method.title}
                        </h3>
                        <p className="text-gray-600 mb-4 leading-relaxed">
                          {method.description}
                        </p>
                        <div className={`inline-flex items-center px-3 py-1 ${colorClasses[method.color].bg} rounded-full text-sm font-medium ${colorClasses[method.color].icon}`}>
                          {method.detail}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Timeline Node - Desktop */}
                <div className="hidden lg:flex absolute left-1/2 transform -translate-x-1/2 w-12 h-12 bg-white border-4 border-primary-300 rounded-full items-center justify-center z-10">
                  <span className="font-heading font-bold text-primary-600">{method.step}</span>
                </div>

                {/* Mobile Step Number */}
                <div className="lg:hidden absolute -left-2 top-6 w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  {method.step}
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden lg:block lg:w-5/12" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
