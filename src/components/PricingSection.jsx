import { motion } from 'framer-motion'
import { Check, CreditCard, Calendar, Percent, Shield, Sparkles } from 'lucide-react'

const paymentOptions = [
  {
    id: 'full',
    title: 'Bayar Penuh',
    icon: CreditCard,
    highlight: 'Hemat 15%',
    description: 'Diskon 15% dari harga normal untuk pembayaran upfront',
    example: 'Full Stack: Rp 7.225.000 (hemat Rp 1.275.000)',
    bestFor: 'Yang sudah siap investasi upfront',
    features: [
      'Akses seumur hidup ke materi',
      'Semua bonus dan resources',
      'Priority support',
      'Certificate of completion',
    ],
    color: 'primary',
  },
  {
    id: 'installment',
    title: 'Cicilan 0%',
    icon: Calendar,
    highlight: 'Paling Fleksibel',
    description: 'Cicilan tanpa bunga dengan tenor 3, 6, atau 12 bulan',
    example: 'Full Stack: Rp 708.333/bulan x 12 bulan',
    bestFor: 'Yang ingin bayar bertahap tanpa beban',
    features: [
      'Partner: BCA, Mandiri, BNI, Kredivo, Akulaku',
      'Proses approval cepat',
      'Tanpa DP untuk kartu kredit',
      'Requirements: KTP + bukti penghasilan',
    ],
    color: 'blue',
    popular: true,
  },
  {
    id: 'isa',
    title: 'Income Share Agreement',
    icon: Percent,
    highlight: 'Bayar Setelah Kerja',
    description: 'Bayar Rp 0 upfront. Setelah dapat kerja dengan gaji minimal Rp 7 juta, bayar 15% dari gaji selama 24 bulan.',
    example: 'Maksimal pembayaran: Rp 25 juta',
    bestFor: 'Yang yakin dengan commitment tapi butuh financial flexibility',
    features: [
      'Tidak dapat kerja dalam 12 bulan = tidak perlu bayar',
      'Cap pembayaran Rp 25 juta',
      'Support penuh sampai dapat kerja',
      'Risk-free learning',
    ],
    color: 'accent',
  },
]

const colorClasses = {
  primary: {
    bg: 'bg-primary-50',
    border: 'border-primary-200',
    highlight: 'bg-primary-500 text-white',
    icon: 'text-primary-600',
    button: 'bg-primary-500 hover:bg-primary-600 text-white',
  },
  blue: {
    bg: 'bg-blue-50',
    border: 'border-blue-300',
    highlight: 'bg-blue-500 text-white',
    icon: 'text-blue-600',
    button: 'bg-blue-500 hover:bg-blue-600 text-white',
  },
  accent: {
    bg: 'bg-accent-50',
    border: 'border-accent-200',
    highlight: 'bg-accent-500 text-white',
    icon: 'text-accent-600',
    button: 'bg-accent-500 hover:bg-accent-600 text-white',
  },
}

export default function PricingSection() {
  return (
    <section id="pricing" className="section-padding bg-background">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-secondary mb-4">
            Investasi untuk <span className="gradient-text">Karir Anda</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Berbagai opsi pembayaran untuk accessibility maksimal
          </p>
        </motion.div>

        {/* Philosophy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8 mb-12 text-center"
        >
          <Shield className="w-12 h-12 text-primary-500 mx-auto mb-4" />
          <p className="text-gray-600 max-w-3xl mx-auto">
            Di SkillUp, kami percaya <strong className="text-secondary">financial barrier tidak boleh menghalangi siapapun untuk belajar</strong>.
            Makanya kami sediakan berbagai opsi pembayaran yang sesuai dengan situasi finansial Anda.
          </p>
        </motion.div>

        {/* Payment Options */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {paymentOptions.map((option, index) => (
            <motion.div
              key={option.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative bg-white rounded-2xl border-2 ${colorClasses[option.color].border} overflow-hidden hover:shadow-xl transition-all duration-300 ${option.popular ? 'ring-2 ring-blue-500 ring-offset-2' : ''}`}
            >
              {option.popular && (
                <div className="absolute top-0 left-0 right-0 bg-blue-500 text-white text-center py-1 text-sm font-medium">
                  Paling Populer
                </div>
              )}

              <div className={`p-6 md:p-8 ${option.popular ? 'pt-10' : ''}`}>
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div className={`w-14 h-14 ${colorClasses[option.color].bg} rounded-xl flex items-center justify-center`}>
                    <option.icon className={`w-7 h-7 ${colorClasses[option.color].icon}`} />
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${colorClasses[option.color].highlight}`}>
                    {option.highlight}
                  </span>
                </div>

                <h3 className="font-heading text-xl font-bold text-secondary mb-2">
                  {option.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  {option.description}
                </p>

                {/* Example */}
                <div className={`${colorClasses[option.color].bg} rounded-xl p-4 mb-6`}>
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Contoh</p>
                  <p className={`font-medium text-sm ${colorClasses[option.color].icon}`}>
                    {option.example}
                  </p>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-6">
                  {option.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-gray-600">
                      <Check className={`w-5 h-5 ${colorClasses[option.color].icon} flex-shrink-0`} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Best For */}
                <p className="text-xs text-gray-500 mb-4">
                  <strong>Best for:</strong> {option.bestFor}
                </p>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full py-3 rounded-lg font-semibold transition-colors ${colorClasses[option.color].button}`}
                >
                  Pilih Opsi Ini
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Scholarship Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl p-6 md:p-8 text-center text-white"
        >
          <Sparkles className="w-10 h-10 mx-auto mb-4 text-primary-200" />
          <h3 className="font-heading text-xl font-bold mb-2">Beasiswa Tersedia</h3>
          <p className="text-primary-100 mb-4 max-w-2xl mx-auto">
            Tersedia beasiswa untuk candidates dengan potential tinggi tapi keterbatasan finansial.
            Kuota terbatas setiap batch.
          </p>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
          >
            Apply Beasiswa
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
