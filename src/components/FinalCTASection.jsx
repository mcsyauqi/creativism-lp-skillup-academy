import { motion } from 'framer-motion'
import { ArrowRight, MessageCircle, Shield, Calendar } from 'lucide-react'

export default function FinalCTASection() {
  return (
    <section className="relative section-padding overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 gradient-bg" />

      {/* Pattern Overlay */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#grid)" />
        </svg>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-accent-500/20 rounded-full blur-2xl" />

      <div className="relative container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Siap Memulai <span className="text-accent-400">Journey</span> Anda?
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto mb-12">
            Ribuan orang sudah transform karir mereka dengan SkillUp.{' '}
            <span className="text-white font-medium">Sekarang giliran Anda.</span>
          </p>

          {/* Two Paths */}
          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto mb-12">
            {/* Path 1 - Ready */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white rounded-2xl p-6 md:p-8 text-center"
            >
              <div className="w-14 h-14 bg-accent-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-7 h-7 text-accent-600" />
              </div>
              <h3 className="font-heading text-xl font-bold text-secondary mb-2">
                Untuk yang Sudah Yakin
              </h3>
              <p className="text-gray-600 text-sm mb-6">
                Mulai batch berikutnya tanggal 15 Januari
              </p>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full btn-accent text-lg py-4"
              >
                DAFTAR SEKARANG
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </motion.div>

            {/* Path 2 - Need Help */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 md:p-8 text-center"
            >
              <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-heading text-xl font-bold text-white mb-2">
                Masih Ragu?
              </h3>
              <p className="text-white/70 text-sm mb-6">
                Konsultasi gratis untuk bantu pilih program yang tepat
              </p>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-white text-secondary font-semibold rounded-lg hover:bg-gray-100 transition-colors text-lg"
              >
                Chat dengan Career Advisor
              </motion.button>
            </motion.div>
          </div>

          {/* Trust Reinforcement */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="inline-flex items-center gap-3 px-6 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full"
          >
            <Shield className="w-5 h-5 text-accent-400" />
            <span className="text-white font-medium">
              30-day money back guarantee.{' '}
              <span className="text-white/70">Tidak puas dalam 30 hari pertama, uang kembali 100%.</span>
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
