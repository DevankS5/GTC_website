'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Github, Linkedin, Instagram, Twitter, Mail, MapPin } from 'lucide-react'

const Footer = () => {
  const socialLinks = [
    { href: 'https://github.com/galgotias-tech-council', icon: Github, label: 'GitHub' },
    { href: 'https://linkedin.com/company/galgotias-tech-council', icon: Linkedin, label: 'LinkedIn' },
    { href: 'https://instagram.com/galgotias_tech_council', icon: Instagram, label: 'Instagram' },
    { href: 'https://twitter.com/galgotias_tech', icon: Twitter, label: 'Twitter' },
  ]

  const quickLinks = [
    { href: '/', label: 'Home' },
    { href: '/projects', label: 'Projects' },
    { href: '/clubs', label: 'Clubs' },
    { href: '/events', label: 'Events' },
    { href: '/contact', label: 'Contact' },
  ]

  return (
    <footer className="border-t border-cardBorder bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-heading font-bold logo-glow mb-4">
                Galgotias Tech Council
              </h3>
              <p className="text-textSecondary mb-6 max-w-md">
                Empowering the next generation of tech innovators through collaborative projects, 
                technical clubs, and cutting-edge events at Galgotias University.
              </p>
              <div className="flex items-center space-x-2 text-textSecondary">
                <MapPin size={16} className="text-accentPrimary" />
                <span className="text-sm">
                  Galgotias University, Greater Noida, Uttar Pradesh, India
                </span>
              </div>
            </motion.div>
          </div>

          {/* Quick Links */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-heading font-semibold mb-4 text-textDefault">
                Quick Links
              </h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>
                      <motion.span
                        className="text-textSecondary hover:text-accentPrimary transition-colors duration-200"
                        whileHover={{ x: 5 }}
                      >
                        {link.label}
                      </motion.span>
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Social Links */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-heading font-semibold mb-4 text-textDefault">
                Connect With Us
              </h4>
              <div className="flex flex-col space-y-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon
                  return (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-3 text-textSecondary hover:text-accentPrimary transition-colors duration-200"
                      whileHover={{ x: 5 }}
                    >
                      <Icon size={18} />
                      <span>{social.label}</span>
                    </motion.a>
                  )
                })}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-12 pt-8 border-t border-cardBorder flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0"
        >
          <p className="text-textSecondary text-sm">
            © {new Date().getFullYear()} Galgotias Tech Council. All rights reserved.
          </p>
          <div className="flex items-center space-x-6 text-sm text-textSecondary">
            <Link href="/privacy" className="hover:text-accentPrimary transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-accentPrimary transition-colors">
              Terms of Service
            </Link>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer