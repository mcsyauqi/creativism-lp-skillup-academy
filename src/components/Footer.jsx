import { motion } from 'framer-motion'
import { Mail, Phone, Instagram, Linkedin, Youtube, MapPin } from 'lucide-react'

const footerLinks = {
  programs: {
    title: 'Programs',
    links: [
      { label: 'Full Stack Web Development', href: '#' },
      { label: 'Data Science & Analytics', href: '#' },
      { label: 'UI/UX Design', href: '#' },
      { label: 'Digital Marketing', href: '#' },
      { label: 'Free Mini Courses', href: '#' },
    ],
  },
  company: {
    title: 'Company',
    links: [
      { label: 'About Us', href: '#' },
      { label: 'Careers', href: '#', badge: "We're hiring!" },
      { label: 'Blog', href: '#' },
      { label: 'Press', href: '#' },
      { label: 'Contact', href: '#' },
    ],
  },
  support: {
    title: 'Support',
    links: [
      { label: 'FAQ', href: '#faq' },
      { label: 'Terms of Service', href: '#' },
      { label: 'Privacy Policy', href: '#' },
      { label: 'Refund Policy', href: '#' },
      { label: 'ISA Agreement', href: '#' },
    ],
  },
}

const socialLinks = [
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Youtube, href: '#', label: 'YouTube' },
]

export default function Footer() {
  return (
    <footer className="bg-secondary text-white">
      <div className="container-custom section-padding pb-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-12 mb-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              {/* Logo */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-500 rounded-lg flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 text-white">
                    <path
                      fill="currentColor"
                      d="M3 17l6-6 4 4 8-8v5h2V4h-8v2h5l-7 7-4-4-7 7z"
                    />
                  </svg>
                </div>
                <div>
                  <span className="font-heading font-bold text-xl">SkillUp Academy</span>
                </div>
              </div>

              <p className="text-white/60 text-sm mb-6 max-w-xs">
                Platform pembelajaran online untuk skill digital dengan fokus pada career outcomes.
              </p>

              <p className="text-accent-400 font-medium text-sm mb-6">
                "Skill Baru, Karir Baru"
              </p>

              {/* Contact Info */}
              <div className="space-y-3 text-sm">
                <a
                  href="mailto:hello@skillupacademy.id"
                  className="flex items-center gap-2 text-white/70 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  hello@skillupacademy.id
                </a>
                <a
                  href="tel:+628123456789"
                  className="flex items-center gap-2 text-white/70 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  0812-SKILLUP
                </a>
              </div>

              {/* Social Links */}
              <div className="flex items-center gap-3 mt-6">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-white/70 hover:text-white hover:bg-white/20 transition-all"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Links Columns */}
          {Object.values(footerLinks).map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
            >
              <h4 className="font-heading font-semibold text-white mb-4">
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-white/60 hover:text-white transition-colors inline-flex items-center gap-2"
                    >
                      {link.label}
                      {link.badge && (
                        <span className="px-2 py-0.5 bg-accent-500 text-white text-xs rounded-full">
                          {link.badge}
                        </span>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/50"
        >
          <p>© 2024 SkillUp Academy. All rights reserved.</p>
          <p>
            Created by{' '}
            <a href="#" className="text-white/70 hover:text-white transition-colors">
              Creativism
            </a>
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
