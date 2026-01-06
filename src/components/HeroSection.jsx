import { motion } from 'framer-motion'
import { ArrowRight, Users, Star, Briefcase, Building2 } from 'lucide-react'

const stats = [
  { icon: Users, value: '50,000+', label: 'Alumni' },
  { icon: Star, value: '4.8/5', label: 'Rating' },
  { icon: Briefcase, value: '85%', label: 'Dapat Kerja dalam 3 Bulan' },
  { icon: Building2, value: '100+', label: 'Company Partners' },
]

const companyLogos = [
  'Tokopedia', 'Gojek', 'Shopee', 'Traveloka', 'OVO', 'Grab', 'Bukalapak', 'Tiket.com'
]

export default function HeroSection() {
  return (
    <section className="relative min-h-screen bg-background overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary-200 rounded-full opacity-30 blur-3xl" />
        <div className="absolute top-1/2 -left-40 w-80 h-80 bg-accent-200 rounded-full opacity-30 blur-3xl" />
        <div className="absolute bottom-0 right-1/3 w-64 h-64 bg-primary-100 rounded-full opacity-40 blur-2xl" />
        {/* Geometric shapes */}
        <svg className="absolute top-20 right-20 w-20 h-20 text-primary-200 opacity-60" viewBox="0 0 100 100">
          <polygon points="50,5 95,97.5 5,97.5" fill="currentColor" />
        </svg>
        <svg className="absolute bottom-40 left-20 w-16 h-16 text-accent-200 opacity-60" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" fill="currentColor" />
        </svg>
      </div>

      <div className="relative container-custom section-padding pt-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Pre-headline Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-6"
            >
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
              </span>
              Platform Pilihan 50,000+ Learners di Indonesia
            </motion.div>

            {/* Headline */}
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-secondary leading-tight mb-6">
              Skill Baru untuk{' '}
              <span className="gradient-text">Karir yang Lebih Baik</span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed">
              Kurikulum berbasis industry needs, belajar langsung dari praktisi, dan career support sampai Anda diterima kerja. Bergabung dengan ribuan alumni yang sudah transform karirnya.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <motion.a
                href="#programs"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-primary text-lg px-8 py-4"
              >
                Mulai Belajar Gratis
                <ArrowRight className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="#programs"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-secondary text-lg px-8 py-4"
              >
                Lihat Katalog Kursus
              </motion.a>
            </div>

            {/* Trust Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="text-center p-3 bg-white/60 backdrop-blur-sm rounded-xl border border-gray-100"
                >
                  <stat.icon className="w-5 h-5 text-primary-500 mx-auto mb-1" />
                  <div className="font-heading font-bold text-xl text-secondary">{stat.value}</div>
                  <div className="text-xs text-gray-500">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative hidden lg:block"
          >
            <div className="relative">
              {/* Main Illustration - Person Learning */}
              <svg viewBox="0 0 600 500" className="w-full animate-float">
                {/* Laptop */}
                <rect x="150" y="200" width="300" height="180" rx="10" fill="#1E1B4B" />
                <rect x="160" y="210" width="280" height="150" rx="5" fill="#6366F1" />
                {/* Screen Content */}
                <rect x="175" y="225" width="120" height="15" rx="3" fill="#A5B4FC" />
                <rect x="175" y="250" width="180" height="10" rx="2" fill="#C7D2FE" />
                <rect x="175" y="270" width="160" height="10" rx="2" fill="#C7D2FE" />
                <rect x="175" y="290" width="140" height="10" rx="2" fill="#C7D2FE" />
                <rect x="175" y="320" width="80" height="25" rx="5" fill="#10B981" />
                {/* Code Lines */}
                <rect x="320" y="225" width="100" height="8" rx="2" fill="#818CF8" />
                <rect x="320" y="240" width="80" height="8" rx="2" fill="#A5B4FC" />
                <rect x="320" y="255" width="90" height="8" rx="2" fill="#818CF8" />
                <rect x="320" y="270" width="70" height="8" rx="2" fill="#A5B4FC" />
                {/* Keyboard Base */}
                <path d="M120 380 L150 380 L150 390 Q300 420 450 390 L450 380 L480 380 L500 400 L100 400 Z" fill="#374151" />

                {/* Person */}
                {/* Head */}
                <circle cx="300" cy="100" r="45" fill="#FBBF24" />
                {/* Hair */}
                <path d="M260 80 Q300 40 340 80 Q350 60 340 50 Q300 30 260 50 Q250 60 260 80" fill="#1E1B4B" />
                {/* Face */}
                <circle cx="285" cy="100" r="5" fill="#1E1B4B" /> {/* Left eye */}
                <circle cx="315" cy="100" r="5" fill="#1E1B4B" /> {/* Right eye */}
                <path d="M290 120 Q300 130 310 120" stroke="#1E1B4B" strokeWidth="3" fill="none" /> {/* Smile */}
                {/* Body */}
                <path d="M260 145 Q300 160 340 145 L350 200 L250 200 Z" fill="#6366F1" />
                {/* Arms */}
                <path d="M260 160 L200 200 L180 250" stroke="#FBBF24" strokeWidth="20" strokeLinecap="round" fill="none" />
                <path d="M340 160 L400 200 L420 250" stroke="#FBBF24" strokeWidth="20" strokeLinecap="round" fill="none" />

                {/* Floating Elements */}
                {/* Trophy */}
                <g transform="translate(480, 80)">
                  <rect x="0" y="30" width="40" height="5" rx="2" fill="#F59E0B" />
                  <path d="M10 30 L10 20 L30 20 L30 30" fill="#F59E0B" />
                  <path d="M5 5 Q5 20 15 25 L25 25 Q35 20 35 5 Z" fill="#FBBF24" />
                  <path d="M0 5 Q0 15 10 15" stroke="#F59E0B" strokeWidth="3" fill="none" />
                  <path d="M40 5 Q40 15 30 15" stroke="#F59E0B" strokeWidth="3" fill="none" />
                </g>

                {/* Certificate */}
                <g transform="translate(80, 100)">
                  <rect x="0" y="0" width="50" height="35" rx="3" fill="white" stroke="#10B981" strokeWidth="2" />
                  <rect x="10" y="8" width="30" height="4" rx="1" fill="#10B981" />
                  <rect x="10" y="16" width="25" height="3" rx="1" fill="#D1FAE5" />
                  <rect x="10" y="22" width="20" height="3" rx="1" fill="#D1FAE5" />
                  <circle cx="40" cy="28" r="5" fill="#10B981" />
                </g>

                {/* Growth Chart */}
                <g transform="translate(500, 200)">
                  <rect x="0" y="0" width="60" height="45" rx="5" fill="white" stroke="#E5E7EB" strokeWidth="2" />
                  <polyline points="10,35 25,25 40,30 55,10" stroke="#10B981" strokeWidth="3" fill="none" strokeLinecap="round" />
                  <circle cx="55" cy="10" r="4" fill="#10B981" />
                </g>
              </svg>
            </div>
          </motion.div>
        </div>

        {/* Company Logo Parade */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-16 pt-12 border-t border-gray-200"
        >
          <p className="text-center text-gray-500 mb-8 text-sm font-medium uppercase tracking-wider">
            Alumni kami bekerja di
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            {companyLogos.map((company, index) => (
              <motion.div
                key={company}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 + index * 0.1 }}
                className="text-gray-400 font-heading font-bold text-lg md:text-xl hover:text-primary-500 transition-colors cursor-pointer"
              >
                {company}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
