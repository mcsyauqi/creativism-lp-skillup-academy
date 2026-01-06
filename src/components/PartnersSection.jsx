import { motion } from 'framer-motion'
import { Building2, ArrowRight } from 'lucide-react'

const partners = [
  // Tier 1 - FAANG
  { name: 'Google', tier: 1 },
  { name: 'Microsoft', tier: 1 },
  { name: 'Amazon', tier: 1 },
  // Tier 2 - Unicorns
  { name: 'Gojek', tier: 2 },
  { name: 'Tokopedia', tier: 2 },
  { name: 'Shopee', tier: 2 },
  { name: 'Traveloka', tier: 2 },
  { name: 'OVO', tier: 2 },
  { name: 'Grab', tier: 2 },
  { name: 'Bukalapak', tier: 2 },
  { name: 'Tiket.com', tier: 2 },
  // Tier 3 - Growing startups
  { name: 'Ruangguru', tier: 3 },
  { name: 'Kopi Kenangan', tier: 3 },
  { name: 'Stockbit', tier: 3 },
  { name: 'Bibit', tier: 3 },
  { name: 'Xendit', tier: 3 },
  { name: 'Mekari', tier: 3 },
  // Tier 4 - Corporate
  { name: 'Unilever', tier: 4 },
  { name: 'Bank BCA', tier: 4 },
  { name: 'Telkom', tier: 4 },
  { name: 'Astra', tier: 4 },
  { name: 'Dana', tier: 3 },
  { name: 'Blibli', tier: 2 },
  { name: 'LinkAja', tier: 3 },
]

export default function PartnersSection() {
  return (
    <section id="partners" className="section-padding bg-secondary">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-white/80 text-sm font-medium mb-6">
            <Building2 className="w-4 h-4" />
            100+ Hiring Partners
          </div>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Companies yang <span className="text-accent-400">Percaya</span> dengan Alumni Kami
          </h2>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            Dari startup sampai multinational, mereka aktif hiring dari SkillUp
          </p>
        </motion.div>

        {/* Logo Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-4 md:gap-6 mb-12"
        >
          {partners.map((partner, index) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.02 }}
              whileHover={{ scale: 1.05 }}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-4 md:p-6 flex items-center justify-center hover:bg-white/20 transition-all cursor-pointer group"
            >
              <span className="font-heading text-sm md:text-base font-semibold text-white/70 group-hover:text-white transition-colors text-center">
                {partner.name}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-gradient-to-r from-accent-500 to-accent-600 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="text-center md:text-left">
            <p className="text-3xl md:text-4xl font-heading font-bold text-white mb-2">
              300+ Job Postings
            </p>
            <p className="text-accent-100">
              Lowongan eksklusif untuk alumni SkillUp setiap bulan
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-accent-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
          >
            Lihat Job Board Eksklusif
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
