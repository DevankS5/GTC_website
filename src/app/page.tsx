'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Code, Users, Calendar, Zap, Target, Eye } from 'lucide-react'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'

const HomePage = () => {
  const features = [
    {
      icon: Code,
      title: 'Innovative Projects',
      description: 'Cutting-edge projects in AI, Web Development, Robotics, and more.',
      href: '/projects'
    },
    {
      icon: Users,
      title: 'Technical Clubs',
      description: 'Join specialized clubs to enhance your skills and network.',
      href: '/clubs'
    },
    {
      icon: Calendar,
      title: 'Events & Workshops',
      description: 'Regular hackathons, seminars, and skill-building workshops.',
      href: '/events'
    }
  ]

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Animation */}
        <div className="absolute inset-0 opacity-20">
          <motion.div
            className="absolute top-1/4 left-1/4 w-72 h-72 bg-accentPrimary rounded-full mix-blend-multiply filter blur-3xl"
            animate={{
              x: [0, 100, 0],
              y: [0, -100, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              repeatType: 'reverse',
            }}
          />
          <motion.div
            className="absolute top-3/4 right-1/4 w-72 h-72 bg-accentSecondary rounded-full mix-blend-multiply filter blur-3xl"
            animate={{
              x: [0, -100, 0],
              y: [0, 100, 0],
              scale: [1.2, 1, 1.2],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              repeatType: 'reverse',
              delay: 1,
            }}
          />
          <motion.div
            className="absolute top-1/2 right-1/2 w-72 h-72 bg-accentTertiary rounded-full mix-blend-multiply filter blur-3xl"
            animate={{
              x: [0, 50, 0],
              y: [0, -50, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              repeatType: 'reverse',
              delay: 2,
            }}
          />
        </div>

        <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1 
              className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold mb-6"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <span className="logo-glow">Galgotias</span>
              <br />
              <span className="gradient-text">Tech Council</span>
            </motion.h1>

            <motion.p
              className="text-xl md:text-2xl lg:text-3xl text-textSecondary mb-8 font-light"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Innovate. Build. Lead.
            </motion.p>

            <motion.p
              className="text-lg text-textSecondary mb-12 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Empowering the next generation of tech innovators through collaborative projects, 
              technical clubs, and cutting-edge events.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <Button href="/projects" variant="primary" size="lg">
                Explore Projects
                <ArrowRight className="ml-2" size={18} />
              </Button>
              <Button href="/contact" variant="secondary" size="lg">
                Join Us
              </Button>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-accentPrimary rounded-full flex justify-center">
            <motion.div
              className="w-1 h-3 bg-accentPrimary rounded-full mt-2"
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              About <span className="gradient-text">Our Mission</span>
            </h2>
            <p className="text-xl text-textSecondary max-w-3xl mx-auto">
              We are dedicated to fostering a culture of innovation and excellence in technology 
              education, providing students with opportunities to learn, create, and lead.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <Target className="w-8 h-8 text-accentPrimary" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-heading font-semibold mb-2">Our Mission</h3>
                    <p className="text-textSecondary">
                      To create a vibrant ecosystem where students can explore cutting-edge technologies, 
                      collaborate on innovative projects, and develop the skills needed for tomorrow's challenges.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <Eye className="w-8 h-8 text-accentSecondary" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-heading font-semibold mb-2">Our Vision</h3>
                    <p className="text-textSecondary">
                      To be the premier technology community that bridges the gap between academic learning 
                      and industry requirements, producing future tech leaders and innovators.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-cardBg border border-cardBorder rounded-2xl p-8 card-glow hover:scale-105 transition-transform duration-300">
                <div className="grid grid-cols-2 gap-6 text-center">
                  <div>
                    <motion.div
                      className="text-4xl font-heading font-bold text-accentPrimary mb-2"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                      viewport={{ once: true }}
                    >
                      50+
                    </motion.div>
                    <p className="text-textSecondary">Active Projects</p>
                  </div>
                  <div>
                    <motion.div
                      className="text-4xl font-heading font-bold text-accentSecondary mb-2"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.3 }}
                      viewport={{ once: true }}
                    >
                      15+
                    </motion.div>
                    <p className="text-textSecondary">Technical Clubs</p>
                  </div>
                  <div>
                    <motion.div
                      className="text-4xl font-heading font-bold text-accentTertiary mb-2"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.4 }}
                      viewport={{ once: true }}
                    >
                      1000+
                    </motion.div>
                    <p className="text-textSecondary">Active Members</p>
                  </div>
                  <div>
                    <motion.div
                      className="text-4xl font-heading font-bold text-accentPrimary mb-2"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.5 }}
                      viewport={{ once: true }}
                    >
                      100+
                    </motion.div>
                    <p className="text-textSecondary">Events Organized</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-cardBg/20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              What We <span className="gradient-text">Offer</span>
            </h2>
            <p className="text-xl text-textSecondary max-w-3xl mx-auto">
              Discover the opportunities that await you in our vibrant tech community
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  viewport={{ once: true }}
                >
                  <Card className="text-center group hover:scale-105 transition-transform duration-300">
                    <div className="flex justify-center mb-6">
                      <div className="p-4 bg-accentPrimary/20 rounded-2xl group-hover:bg-accentPrimary/30 transition-colors">
                        <Icon className="w-8 h-8 text-accentPrimary" />
                      </div>
                    </div>
                    <h3 className="text-2xl font-heading font-semibold mb-4">{feature.title}</h3>
                    <p className="text-textSecondary mb-6">{feature.description}</p>
                    <Link href={feature.href}>
                      <motion.div
                        className="inline-flex items-center text-accentPrimary hover:text-accentSecondary transition-colors font-semibold"
                        whileHover={{ x: 5 }}
                      >
                        Learn More
                        <ArrowRight className="ml-2" size={16} />
                      </motion.div>
                    </Link>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Zap className="w-16 h-16 text-accentPrimary mx-auto mb-6" />
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Ready to <span className="gradient-text">Innovate</span>?
            </h2>
            <p className="text-xl text-textSecondary mb-8">
              Join Galgotias Tech Council today and be part of something extraordinary. 
              Shape the future of technology with us.
            </p>
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              whileHover={{ scale: 1.02 }}
            >
              <Button href="/contact" variant="primary" size="lg">
                Get Started Today
                <ArrowRight className="ml-2" size={18} />
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  )
}

export default HomePage