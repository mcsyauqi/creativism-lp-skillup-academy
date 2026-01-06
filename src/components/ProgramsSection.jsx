import { motion } from 'framer-motion'
import { Code, BarChart3, Palette, Megaphone, Clock, Calendar, Star, ArrowRight, MessageCircle } from 'lucide-react'

const programs = [
  {
    id: 'fullstack',
    icon: Code,
    title: 'Full Stack Web Development',
    badge: 'Paling Populer',
    badgeColor: 'bg-accent-500',
    duration: '6 bulan (part-time)',
    commitment: '15-20 jam/minggu',
    skills: [
      'HTML, CSS, JavaScript fundamentals',
      'React.js untuk frontend',
      'Node.js untuk backend',
      'Database (PostgreSQL, MongoDB)',
      'Git & deployment',
      'Real project portfolio',
    ],
    career: 'Junior Full Stack Developer',
    salary: 'Rp 7-15 juta/bulan',
    price: 'Rp 8.500.000',
    priceNote: 'atau cicilan Rp 708rb/bulan',
    color: 'primary',
  },
  {
    id: 'datascience',
    icon: BarChart3,
    title: 'Data Science & Analytics',
    duration: '5 bulan (part-time)',
    commitment: '12-15 jam/minggu',
    skills: [
      'Python programming',
      'Statistics & probability',
      'Data visualization (Tableau, Power BI)',
      'Machine learning basics',
      'SQL untuk data analysis',
      'Real datasets & case studies',
    ],
    career: 'Data Analyst / Junior Data Scientist',
    salary: 'Rp 8-18 juta/bulan',
    price: 'Rp 7.500.000',
    priceNote: 'atau cicilan Rp 625rb/bulan',
    color: 'blue',
  },
  {
    id: 'uiux',
    icon: Palette,
    title: 'UI/UX Design',
    duration: '4 bulan (part-time)',
    commitment: '12-15 jam/minggu',
    skills: [
      'Design thinking process',
      'User research methods',
      'Wireframing & prototyping',
      'Figma mastery',
      'Design systems',
      'Portfolio 3+ case studies',
    ],
    career: 'UI/UX Designer',
    salary: 'Rp 6-14 juta/bulan',
    price: 'Rp 6.000.000',
    priceNote: 'atau cicilan Rp 500rb/bulan',
    color: 'purple',
  },
  {
    id: 'marketing',
    icon: Megaphone,
    title: 'Digital Marketing',
    duration: '3 bulan (part-time)',
    commitment: '10-12 jam/minggu',
    skills: [
      'Marketing fundamentals',
      'Social media marketing',
      'SEO & content marketing',
      'Paid ads (Google, Meta, TikTok)',
      'Analytics & reporting',
      'Live campaign management',
    ],
    career: 'Digital Marketing Specialist',
    salary: 'Rp 5-12 juta/bulan',
    price: 'Rp 4.500.000',
    priceNote: 'atau cicilan Rp 375rb/bulan',
    color: 'orange',
  },
]

const colorClasses = {
  primary: {
    bg: 'bg-primary-50',
    border: 'border-primary-200 hover:border-primary-400',
    iconBg: 'bg-primary-100',
    icon: 'text-primary-600',
    accent: 'text-primary-600',
  },
  blue: {
    bg: 'bg-blue-50',
    border: 'border-blue-200 hover:border-blue-400',
    iconBg: 'bg-blue-100',
    icon: 'text-blue-600',
    accent: 'text-blue-600',
  },
  purple: {
    bg: 'bg-purple-50',
    border: 'border-purple-200 hover:border-purple-400',
    iconBg: 'bg-purple-100',
    icon: 'text-purple-600',
    accent: 'text-purple-600',
  },
  orange: {
    bg: 'bg-orange-50',
    border: 'border-orange-200 hover:border-orange-400',
    iconBg: 'bg-orange-100',
    icon: 'text-orange-600',
    accent: 'text-orange-600',
  },
}

export default function ProgramsSection() {
  return (
    <section id="programs" className="section-padding bg-background">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-secondary mb-4">
            Pilih <span className="gradient-text">Learning Path</span> Anda
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Program intensif 3-6 bulan yang dirancang untuk career outcomes
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {programs.map((program, index) => (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative bg-white rounded-2xl border-2 ${colorClasses[program.color].border} p-6 md:p-8 transition-all duration-300 hover:shadow-xl`}
            >
              {/* Badge */}
              {program.badge && (
                <div className={`absolute -top-3 right-6 ${program.badgeColor} text-white text-sm font-medium px-4 py-1 rounded-full`}>
                  {program.badge}
                </div>
              )}

              {/* Header */}
              <div className="flex items-start gap-4 mb-6">
                <div className={`w-14 h-14 ${colorClasses[program.color].iconBg} rounded-xl flex items-center justify-center flex-shrink-0`}>
                  <program.icon className={`w-7 h-7 ${colorClasses[program.color].icon}`} />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-bold text-secondary mb-2">
                    {program.title}
                  </h3>
                  <div className="flex flex-wrap gap-3 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {program.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {program.commitment}
                    </span>
                  </div>
                </div>
              </div>

              {/* Skills */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-700 mb-3">Yang akan dipelajari:</h4>
                <ul className="grid grid-cols-1 gap-2">
                  {program.skills.map((skill) => (
                    <li key={skill} className="flex items-center gap-2 text-sm text-gray-600">
                      <div className={`w-1.5 h-1.5 rounded-full ${colorClasses[program.color].iconBg}`}></div>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Career Outcome */}
              <div className={`${colorClasses[program.color].bg} rounded-xl p-4 mb-6`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Career outcome</p>
                    <p className={`font-semibold ${colorClasses[program.color].accent}`}>{program.career}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500 mb-1">Expected salary</p>
                    <p className="font-semibold text-secondary">{program.salary}</p>
                  </div>
                </div>
              </div>

              {/* Price & CTA */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-heading text-2xl font-bold text-secondary">{program.price}</p>
                  <p className="text-sm text-gray-500">{program.priceNote}</p>
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-primary"
                >
                  Lihat Kurikulum
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Advisory CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-gray-600 mb-4">Tidak yakin program mana yang cocok?</p>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-secondary text-white font-semibold rounded-lg hover:bg-secondary-light transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
            Chat dengan Career Advisor
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
