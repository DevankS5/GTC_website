'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send,
  Github,
  Linkedin,
  Instagram,
  Twitter,
  MessageCircle,
  User,
  CheckCircle
} from 'lucide-react'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSubmitted(true)
      setFormData({ name: '', email: '', subject: '', message: '' })
    }, 2000)
  }

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'contact@galgotiastechcouncil.in',
      href: 'mailto:contact@galgotiastechcouncil.in'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91 120 2323000',
      href: 'tel:+911202323000'
    },
    {
      icon: MapPin,
      label: 'Address',
      value: 'Galgotias University, Greater Noida, UP 201310',
      href: 'https://maps.google.com/?q=Galgotias+University'
    }
  ]

  const socialLinks = [
    {
      icon: Github,
      label: 'GitHub',
      href: 'https://github.com/galgotias-tech-council',
      color: 'hover:text-gray-400'
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      href: 'https://linkedin.com/company/galgotias-tech-council',
      color: 'hover:text-blue-400'
    },
    {
      icon: Instagram,
      label: 'Instagram',
      href: 'https://instagram.com/galgotias_tech_council',
      color: 'hover:text-pink-400'
    },
    {
      icon: Twitter,
      label: 'Twitter',
      href: 'https://twitter.com/galgotias_tech',
      color: 'hover:text-blue-400'
    }
  ]

  const subjects = [
    'General Inquiry',
    'Join a Club',
    'Project Collaboration',
    'Event Partnership',
    'Speaker Request',
    'Technical Support',
    'Other'
  ]

  return (
    <div className="min-h-screen pt-20 pb-12">
      {/* Header */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6">
              Get in <span className="gradient-text">Touch</span>
            </h1>
            <p className="text-xl text-textSecondary max-w-3xl mx-auto">
              Have questions, ideas, or want to collaborate? We'd love to hear from you. 
              Reach out and let's build something amazing together.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Card className="h-full">
                <div className="flex items-center space-x-3 mb-6">
                  <MessageCircle className="w-6 h-6 text-accentPrimary" />
                  <h2 className="text-2xl font-heading font-semibold text-textDefault">
                    Send us a Message
                  </h2>
                </div>

                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <CheckCircle className="w-16 h-16 text-accentTertiary mx-auto mb-4" />
                    <h3 className="text-xl font-heading font-semibold text-textDefault mb-2">
                      Message Sent Successfully!
                    </h3>
                    <p className="text-textSecondary mb-6">
                      Thank you for reaching out. We'll get back to you within 24 hours.
                    </p>
                    <Button 
                      onClick={() => setIsSubmitted(false)} 
                      variant="secondary"
                    >
                      Send Another Message
                    </Button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Name */}
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-textDefault mb-2">
                        Full Name *
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-textSecondary" />
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          className="w-full pl-12 pr-4 py-3 bg-transparent border border-cardBorder rounded-lg text-textDefault placeholder-textSecondary focus:outline-none focus:border-accentPrimary focus:ring-1 focus:ring-accentPrimary transition-colors"
                          placeholder="Enter your full name"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-textDefault mb-2">
                        Email Address *
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-textSecondary" />
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className="w-full pl-12 pr-4 py-3 bg-transparent border border-cardBorder rounded-lg text-textDefault placeholder-textSecondary focus:outline-none focus:border-accentPrimary focus:ring-1 focus:ring-accentPrimary transition-colors"
                          placeholder="Enter your email address"
                        />
                      </div>
                    </div>

                    {/* Subject */}
                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-textDefault mb-2">
                        Subject *
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-transparent border border-cardBorder rounded-lg text-textDefault focus:outline-none focus:border-accentPrimary focus:ring-1 focus:ring-accentPrimary transition-colors"
                      >
                        <option value="" className="bg-background">Select a subject</option>
                        {subjects.map((subject) => (
                          <option key={subject} value={subject} className="bg-background">
                            {subject}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Message */}
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-textDefault mb-2">
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        rows={6}
                        className="w-full px-4 py-3 bg-transparent border border-cardBorder rounded-lg text-textDefault placeholder-textSecondary focus:outline-none focus:border-accentPrimary focus:ring-1 focus:ring-accentPrimary transition-colors resize-none"
                        placeholder="Tell us about your inquiry, idea, or how you'd like to collaborate..."
                      />
                    </div>

                    {/* Submit Button */}
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      className="w-full"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-background mr-2" />
                          Sending...
                        </div>
                      ) : (
                        <div className="flex items-center justify-center">
                          <Send className="w-5 h-5 mr-2" />
                          Send Message
                        </div>
                      )}
                    </Button>
                  </form>
                )}
              </Card>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-8"
            >
              {/* Contact Info */}
              <Card>
                <h2 className="text-2xl font-heading font-semibold text-textDefault mb-6">
                  Contact Information
                </h2>
                <div className="space-y-6">
                  {contactInfo.map((info) => {
                    const Icon = info.icon
                    return (
                      <div key={info.label} className="flex items-start space-x-4">
                        <div className="p-3 bg-accentPrimary/20 rounded-xl">
                          <Icon className="w-5 h-5 text-accentPrimary" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-textDefault mb-1">{info.label}</h3>
                          {info.href ? (
                            <a
                              href={info.href}
                              target={info.href.startsWith('http') ? '_blank' : undefined}
                              rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                              className="text-textSecondary hover:text-accentPrimary transition-colors"
                            >
                              {info.value}
                            </a>
                          ) : (
                            <p className="text-textSecondary">{info.value}</p>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </Card>

              {/* Social Media */}
              <Card>
                <h2 className="text-2xl font-heading font-semibold text-textDefault mb-6">
                  Follow Us
                </h2>
                <div className="grid grid-cols-2 gap-4">
                  {socialLinks.map((social) => {
                    const Icon = social.icon
                    return (
                      <motion.a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center space-x-3 p-4 bg-cardBorder/20 rounded-xl hover:bg-cardBorder/40 transition-all duration-200 ${social.color}`}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Icon className="w-5 h-5" />
                        <span className="font-medium">{social.label}</span>
                      </motion.a>
                    )
                  })}
                </div>
              </Card>

              {/* Office Hours */}
              <Card>
                <h2 className="text-2xl font-heading font-semibold text-textDefault mb-6">
                  Office Hours
                </h2>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-textSecondary">Monday - Friday</span>
                    <span className="text-textDefault font-medium">9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-textSecondary">Saturday</span>
                    <span className="text-textDefault font-medium">10:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-textSecondary">Sunday</span>
                    <span className="text-textDefault font-medium">Closed</span>
                  </div>
                </div>
                <div className="mt-6 p-4 bg-accentPrimary/10 border border-accentPrimary/30 rounded-lg">
                  <p className="text-sm text-textSecondary">
                    <strong className="text-accentPrimary">Note:</strong> During exam periods and holidays, 
                    our hours may vary. Please check our social media for updates.
                  </p>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-cardBg/20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
              Find Us on <span className="gradient-text">Campus</span>
            </h2>
            <p className="text-textSecondary max-w-2xl mx-auto">
              Visit us at our office in Galgotias University. We're located in the heart of the campus, 
              making it easy for students to drop by.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative h-96 rounded-2xl overflow-hidden border border-cardBorder"
          >
            {/* Embedded Google Map */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3504.8319053161847!2d77.5129!3d28.560816!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce626851f7009%3A0x621185133cda1ad1!2sGalgotias%20University!5e0!3m2!1sen!2sin!4v1635789012345!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale hover:grayscale-0 transition-all duration-500"
            />
            <div className="absolute top-4 left-4 bg-background/90 backdrop-blur-sm border border-cardBorder rounded-lg p-3">
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-accentPrimary" />
                <span className="text-sm font-medium text-textDefault">Galgotias University</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {[
              {
                question: 'How can I join Galgotias Tech Council?',
                answer: 'You can join by filling out our contact form or visiting us during office hours. We welcome all students passionate about technology!'
              },
              {
                question: 'Are there any membership fees?',
                answer: 'No, membership to Galgotias Tech Council is completely free. We believe in making technology accessible to all students.'
              },
              {
                question: 'Can I propose a new project or event?',
                answer: 'Absolutely! We encourage students to propose new projects, events, and initiatives. Contact us with your ideas and we\'ll help you make them happen.'
              },
              {
                question: 'How can I become a club leader?',
                answer: 'Leadership positions are available through applications and elections. Stay active in the community and watch for announcements about leadership opportunities.'
              }
            ].map((faq, index) => (
              <Card key={index} className="group">
                <h3 className="text-lg font-heading font-semibold text-textDefault mb-3 group-hover:text-accentPrimary transition-colors">
                  {faq.question}
                </h3>
                <p className="text-textSecondary leading-relaxed">
                  {faq.answer}
                </p>
              </Card>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default ContactPage