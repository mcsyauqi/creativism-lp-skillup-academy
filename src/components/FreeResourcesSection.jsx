import { motion } from 'framer-motion'
import { Play, BookOpen, Video, FileText, ArrowRight, Clock, Download, Users } from 'lucide-react'

const miniCourses = [
  { title: 'Intro to Python', videos: 5, duration: '2 jam', color: 'blue' },
  { title: 'HTML & CSS Basics', videos: 8, duration: '3 jam', color: 'orange' },
  { title: 'Design Thinking 101', videos: 4, duration: '1.5 jam', color: 'purple' },
  { title: 'Digital Marketing Fundamentals', videos: 6, duration: '2.5 jam', color: 'pink' },
]

const resources = [
  {
    id: 'ebook',
    icon: BookOpen,
    title: 'Career Guide Ebook',
    subtitle: 'Panduan Lengkap Career Switch ke Tech 2024',
    description: '50+ halaman berisi interview tips, salary negotiation, dan portfolio guide',
    cta: 'Download Gratis',
    color: 'accent',
  },
  {
    id: 'webinar',
    icon: Video,
    title: 'Weekly Webinars',
    subtitle: 'Live Session dengan Praktisi',
    description: 'Topik berbeda setiap minggu, Q&A session langsung dengan mentor',
    cta: 'Daftar Webinar',
    color: 'primary',
  },
  {
    id: 'blog',
    icon: FileText,
    title: 'Blog & Resources',
    subtitle: 'Career Tips & Industry Insights',
    description: 'Artikel, tutorial, dan tips karir yang selalu updated',
    cta: 'Baca Blog',
    color: 'blue',
  },
]

const colorClasses = {
  blue: 'bg-blue-100 text-blue-600',
  orange: 'bg-orange-100 text-orange-600',
  purple: 'bg-purple-100 text-purple-600',
  pink: 'bg-pink-100 text-pink-600',
  accent: 'bg-accent-100 text-accent-600',
  primary: 'bg-primary-100 text-primary-600',
}

export default function FreeResourcesSection() {
  return (
    <section id="resources" className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-secondary mb-4">
            Belum Siap Commit?{' '}
            <span className="gradient-text">Mulai yang Gratis</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Akses materi intro untuk coba-coba dulu, tanpa commitment
          </p>
        </motion.div>

        {/* Mini Courses */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
              <Play className="w-5 h-5 text-primary-600" />
            </div>
            <h3 className="font-heading text-xl font-bold text-secondary">Mini Courses (Gratis)</h3>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {miniCourses.map((course, index) => (
              <motion.div
                key={course.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 + index * 0.05 }}
                whileHover={{ y: -4 }}
                className="bg-gray-50 rounded-xl p-5 border border-gray-200 hover:border-primary-300 hover:shadow-lg transition-all cursor-pointer group"
              >
                <div className={`w-10 h-10 ${colorClasses[course.color]} rounded-lg flex items-center justify-center mb-3`}>
                  <Play className="w-5 h-5" />
                </div>
                <h4 className="font-semibold text-secondary mb-2 group-hover:text-primary-600 transition-colors">
                  {course.title}
                </h4>
                <div className="flex items-center gap-3 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <Video className="w-4 h-4" />
                    {course.videos} video
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {course.duration}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-6 text-center">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-primary"
            >
              Akses Mini Course Gratis
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </div>
        </motion.div>

        {/* Other Resources */}
        <div className="grid md:grid-cols-3 gap-6">
          {resources.map((resource, index) => (
            <motion.div
              key={resource.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-xl hover:border-primary-200 transition-all"
            >
              <div className={`w-12 h-12 ${colorClasses[resource.color]} rounded-xl flex items-center justify-center mb-4`}>
                <resource.icon className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-lg font-bold text-secondary mb-1">
                {resource.title}
              </h3>
              <p className="text-sm font-medium text-primary-600 mb-2">
                {resource.subtitle}
              </p>
              <p className="text-gray-600 text-sm mb-4">
                {resource.description}
              </p>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary-600 hover:text-primary-700"
              >
                {resource.id === 'ebook' && <Download className="w-4 h-4" />}
                {resource.id === 'webinar' && <Users className="w-4 h-4" />}
                {resource.id === 'blog' && <ArrowRight className="w-4 h-4" />}
                {resource.cta}
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
