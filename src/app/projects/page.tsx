'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { ExternalLink, Github, Filter } from 'lucide-react'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'

const ProjectsPage = () => {
  const [activeFilter, setActiveFilter] = useState('All')
  
  const categories = ['All', 'AI/ML', 'Web Development', 'Mobile Apps', 'Robotics', 'Blockchain', 'IoT', 'Cybersecurity']
  
  const projects = [
    {
      id: 1,
      title: 'Smart Campus Navigation AI',
      description: 'An intelligent navigation system using computer vision and machine learning to help students navigate the campus efficiently.',
      category: 'AI/ML',
      image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=500&h=300&fit=crop',
      technologies: ['Python', 'TensorFlow', 'OpenCV', 'Flask'],
      githubUrl: 'https://github.com/galgotias-tech-council/smart-campus-nav',
      liveUrl: 'https://campus-nav.vercel.app',
      status: 'Completed',
      contributors: 8
    },
    {
      id: 2,
      title: 'EcoTrack - Carbon Footprint Tracker',
      description: 'A comprehensive web application to track and reduce carbon footprint with personalized recommendations.',
      category: 'Web Development',
      image: 'https://images.unsplash.com/photo-1569163139394-de4e4f43e4e3?w=500&h=300&fit=crop',
      technologies: ['React', 'Node.js', 'MongoDB', 'Chart.js'],
      githubUrl: 'https://github.com/galgotias-tech-council/ecotrack',
      liveUrl: 'https://ecotrack.netlify.app',
      status: 'In Progress',
      contributors: 6
    },
    {
      id: 3,
      title: 'SecureVault - Password Manager',
      description: 'A secure password manager with end-to-end encryption and biometric authentication.',
      category: 'Cybersecurity',
      image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=500&h=300&fit=crop',
      technologies: ['React Native', 'Node.js', 'AES-256', 'Biometrics'],
      githubUrl: 'https://github.com/galgotias-tech-council/securevault',
      liveUrl: null,
      status: 'Completed',
      contributors: 4
    },
    {
      id: 4,
      title: 'RoboArm Controller',
      description: 'IoT-based robotic arm controller with gesture recognition and remote operation capabilities.',
      category: 'Robotics',
      image: 'https://images.unsplash.com/photo-1563207153-f403bf289096?w=500&h=300&fit=crop',
      technologies: ['Arduino', 'Python', 'OpenCV', 'WebSocket'],
      githubUrl: 'https://github.com/galgotias-tech-council/roboarm',
      liveUrl: null,
      status: 'In Progress',
      contributors: 10
    },
    {
      id: 5,
      title: 'DeFi Trading Platform',
      description: 'Decentralized finance platform for trading cryptocurrencies with advanced analytics.',
      category: 'Blockchain',
      image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=500&h=300&fit=crop',
      technologies: ['Solidity', 'React', 'Web3.js', 'Ethereum'],
      githubUrl: 'https://github.com/galgotias-tech-council/defi-platform',
      liveUrl: 'https://defi-gtc.vercel.app',
      status: 'Completed',
      contributors: 7
    },
    {
      id: 6,
      title: 'Smart Home Hub',
      description: 'IoT-based smart home automation system with voice control and mobile app integration.',
      category: 'IoT',
      image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=500&h=300&fit=crop',
      technologies: ['Raspberry Pi', 'Flutter', 'Firebase', 'MQTT'],
      githubUrl: 'https://github.com/galgotias-tech-council/smart-home',
      liveUrl: null,
      status: 'In Progress',
      contributors: 5
    }
  ]

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeFilter)

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'text-accentTertiary bg-accentTertiary/20'
      case 'In Progress':
        return 'text-accentPrimary bg-accentPrimary/20'
      default:
        return 'text-textSecondary bg-cardBorder/20'
    }
  }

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
              Our <span className="gradient-text">Projects</span>
            </h1>
            <p className="text-xl text-textSecondary max-w-3xl mx-auto">
              Discover the innovative projects created by our talented community. From AI and machine learning 
              to blockchain and robotics, explore the cutting-edge solutions we're building.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center justify-center mb-8"
          >
            <div className="flex items-center space-x-2 bg-cardBg border border-cardBorder rounded-xl p-2">
              <Filter size={18} className="text-accentPrimary ml-2" />
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveFilter(category)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      activeFilter === category
                        ? 'bg-accentPrimary text-background'
                        : 'text-textSecondary hover:text-textDefault hover:bg-cardBorder/50'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full flex flex-col group">
                  {/* Project Image */}
                  <div className="relative overflow-hidden rounded-xl mb-6">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 right-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(project.status)}`}>
                        {project.status}
                      </span>
                    </div>
                  </div>

                  {/* Project Content */}
                  <div className="flex-1">
                    <h3 className="text-2xl font-heading font-semibold mb-3 text-textDefault">
                      {project.title}
                    </h3>
                    <p className="text-textSecondary mb-4 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 bg-accentPrimary/20 text-accentPrimary text-xs rounded-md font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Contributors */}
                    <div className="flex items-center text-textSecondary text-sm mb-6">
                      <span>{project.contributors} contributors</span>
                    </div>
                  </div>

                  {/* Project Links */}
                  <div className="flex gap-3 mt-auto">
                    <motion.a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center px-4 py-2 bg-cardBorder/50 hover:bg-cardBorder text-textDefault rounded-lg transition-colors duration-200"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Github size={16} className="mr-2" />
                      Code
                    </motion.a>
                    {project.liveUrl && (
                      <motion.a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center px-4 py-2 bg-accentPrimary hover:bg-accentSecondary text-background rounded-lg transition-colors duration-200"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <ExternalLink size={16} className="mr-2" />
                        Live Demo
                      </motion.a>
                    )}
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-cardBg/20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Have a <span className="gradient-text">Project Idea</span>?
            </h2>
            <p className="text-xl text-textSecondary mb-8">
              Join our community and bring your innovative ideas to life. Collaborate with like-minded 
              individuals and create something amazing together.
            </p>
            <Button href="/contact" variant="primary" size="lg">
              Propose a Project
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default ProjectsPage