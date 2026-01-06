import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, HelpCircle } from 'lucide-react'

const faqs = [
  {
    question: 'Apakah saya harus punya background tech untuk ikut?',
    answer: 'Tidak perlu! Program kami didesain untuk complete beginners. 60% alumni kami tidak punya background tech sama sekali sebelumnya. Yang penting adalah commitment untuk belajar dan meluangkan waktu yang cukup.',
  },
  {
    question: 'Berapa waktu yang harus saya luangkan per minggu?',
    answer: 'Tergantung program, rata-rata 12-20 jam per minggu. Ini termasuk menonton video, mengerjakan project, dan attend live sessions. Program kami part-time friendly untuk yang masih bekerja atau kuliah.',
  },
  {
    question: 'Bagaimana dengan job guarantee-nya?',
    answer: 'Untuk program tertentu dengan ISA, kami guarantee Anda dapat kerja dengan minimal salary Rp 7 juta dalam 12 bulan setelah graduate. Jika tidak, Anda tidak perlu membayar. Terms & conditions apply - harus complete semua requirements dan aktif dalam career support program.',
  },
  {
    question: 'Apakah sertifikatnya diakui industri?',
    answer: 'Honestly, di tech industry, sertifikat tidak sepenting portfolio dan skill nyata. Tapi ya, Anda akan dapat sertifikat completion. Yang lebih valuable adalah portfolio project dan network dengan mentor dan hiring partners kami.',
  },
  {
    question: 'Bisa ikut kalau masih kuliah?',
    answer: 'Bisa! Banyak students kami yang ikut di semester akhir atau baru lulus. Program part-time kami fleksibel untuk dikombinasikan dengan jadwal kuliah.',
  },
  {
    question: 'Kalau saya stuck atau tidak paham, bagaimana?',
    answer: 'Anda tidak akan belajar sendirian. Ada mentor yang bisa ditanya via live session atau chat. Ada community sesama learners untuk diskusi. Ada teaching assistant yang response dalam 24 jam. Support system kami lengkap.',
  },
]

function FAQItem({ faq, isOpen, onClick }) {
  return (
    <div className="border-b border-gray-200 last:border-0">
      <button
        onClick={onClick}
        className="w-full py-6 flex items-start justify-between gap-4 text-left"
      >
        <span className="font-heading font-semibold text-lg text-secondary group-hover:text-primary-600 transition-colors">
          {faq.question}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
            isOpen ? 'bg-primary-100 text-primary-600' : 'bg-gray-100 text-gray-600'
          }`}
        >
          <ChevronDown className="w-5 h-5" />
        </motion.span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-gray-600 leading-relaxed">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="section-padding bg-background">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-6">
            <HelpCircle className="w-4 h-4" />
            FAQ
          </div>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-secondary mb-4">
            Pertanyaan yang <span className="gradient-text">Sering Ditanyakan</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto bg-white rounded-2xl border border-gray-200 shadow-lg p-4 md:p-8"
        >
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              faq={faq}
              isOpen={openIndex === index}
              onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
            />
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-8"
        >
          <p className="text-gray-600 mb-4">Masih ada pertanyaan lain?</p>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="btn-secondary"
          >
            Hubungi Tim Kami
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
