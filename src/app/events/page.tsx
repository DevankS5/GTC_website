'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { 
  Calendar, 
  MapPin, 
  Users, 
  Clock, 
  ExternalLink,
  Filter,
  Trophy,
  Code,
  Lightbulb,
  Presentation,
  ArrowRight
} from 'lucide-react'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'

const EventsPage = () => {
  const [activeTab, setActiveTab] = useState('upcoming')
  
  const upcomingEvents = [
    {
      id: 1,
      title: 'AI Bootcamp 2024',
      description: 'A comprehensive 3-day bootcamp covering machine learning, deep learning, and AI applications in real-world projects.',
      type: 'Workshop',
      icon: Lightbulb,
      date: '2024-02-15',
      time: '09:00 AM',
      duration: '3 days',
      location: 'Tech Auditorium, Block A',
      maxParticipants: 100,
      registeredParticipants: 78,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=300&fit=crop',
      tags: ['AI', 'Machine Learning', 'Workshop'],
      registrationUrl: 'https://forms.google.com/ai-bootcamp-2024',
      featured: true
    },
    {
      id: 2,
      title: 'HackGalgotias 2024',
      description: 'The biggest hackathon of the year! Build innovative solutions to real-world problems in 48 hours.',
      type: 'Hackathon',
      icon: Code,
      date: '2024-03-01',
      time: '06:00 PM',
      duration: '48 hours',
      location: 'Innovation Lab, Block B',
      maxParticipants: 200,
      registeredParticipants: 156,
      image: 'https://images.unsplash.com/photo-1504384764586-bb4cdc1707b0?w=500&h=300&fit=crop',
      tags: ['Hackathon', 'Innovation', 'Competition'],
      registrationUrl: 'https://forms.google.com/hackgalgotias-2024',
      featured: true
    },
    {
      id: 3,
      title: 'Cybersecurity Summit',
      description: 'Learn about the latest cybersecurity threats and defense strategies from industry experts.',
      type: 'Seminar',
      icon: Presentation,
      date: '2024-02-28',
      time: '02:00 PM',
      duration: '4 hours',
      location: 'Conference Hall, Block C',
      maxParticipants: 150,
      registeredParticipants: 89,
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=500&h=300&fit=crop',
      tags: ['Cybersecurity', 'Seminar', 'Expert Talk'],
      registrationUrl: 'https://forms.google.com/cybersecurity-summit-2024',
      featured: false
    },
    {
      id: 4,
      title: 'Web Dev Workshop Series',
      description: 'Master modern web development with React, Node.js, and cloud deployment strategies.',
      type: 'Workshop',
      icon: Code,
      date: '2024-03-15',
      time: '10:00 AM',
      duration: '2 days',
      location: 'Computer Lab 1, Block A',
      maxParticipants: 80,
      registeredParticipants: 45,
      image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=500&h=300&fit=crop',
      tags: ['Web Development', 'React', 'Node.js'],
      registrationUrl: 'https://forms.google.com/webdev-workshop-2024',
      featured: false
    }
  ]

  const pastEvents = [
    {
      id: 5,
      title: 'TechTalk: Future of AI',
      description: 'An enlightening session with leading AI researchers discussing the future of artificial intelligence.',
      type: 'Seminar',
      icon: Presentation,
      date: '2023-12-10',
      time: '03:00 PM',
      duration: '3 hours',
      location: 'Main Auditorium',
      participants: 250,
      image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=500&h=300&fit=crop',
      tags: ['AI', 'Future Tech', 'Expert Talk'],
      highlights: ['250+ attendees', '3 renowned speakers', 'Live Q&A session'],
      gallery: [
        'https://images.unsplash.com/photo-1515169067868-5387ec704cf4?w=300&h=200&fit=crop',
        'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=300&h=200&fit=crop',
        'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=300&h=200&fit=crop'
      ]
    },
    {
      id: 6,
      title: 'CodeFest 2023',
      description: 'A competitive programming event that brought together the best coders from across the university.',
      type: 'Competition',
      icon: Trophy,
      date: '2023-11-25',
      time: '09:00 AM',
      duration: '6 hours',
      location: 'Programming Lab',
      participants: 120,
      image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=500&h=300&fit=crop',
      tags: ['Programming', 'Competition', 'Coding'],
      highlights: ['120 participants', '50+ problems solved', 'Cash prizes worth ₹50,000'],
      gallery: [
        'https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=300&h=200&fit=crop',
        'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=300&h=200&fit=crop',
        'https://images.unsplash.com/photo-1556761175-4b46a572b786?w=300&h=200&fit=crop'
      ]
    },
    {
      id: 7,
      title: 'Robotics Workshop',
      description: 'Hands-on workshop on building autonomous robots using Arduino and sensors.',
      type: 'Workshop',
      icon: Lightbulb,
      date: '2023-10-15',
      time: '10:00 AM',
      duration: '2 days',
      location: 'Robotics Lab',
      participants: 60,
      image: 'https://images.unsplash.com/photo-1563207153-f403bf289096?w=500&h=300&fit=crop',
      tags: ['Robotics', 'Arduino', 'IoT'],
      highlights: ['60 participants', 'Hands-on projects', '15 robots built'],
      gallery: [
        'https://images.unsplash.com/photo-1581091870622-37fd5c4c8ef7?w=300&h=200&fit=crop',
        'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=200&fit=crop',
        'https://images.unsplash.com/photo-1569163139394-de4e4f43e4e3?w=300&h=200&fit=crop'
      ]
    }
  ]

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case 'Workshop':
        return 'text-accentPrimary bg-accentPrimary/20'
      case 'Hackathon':
        return 'text-accentSecondary bg-accentSecondary/20'
      case 'Seminar':
        return 'text-accentTertiary bg-accentTertiary/20'
      case 'Competition':
        return 'text-orange-400 bg-orange-400/20'
      default:
        return 'text-textSecondary bg-cardBorder/20'
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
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
              Tech <span className="gradient-text">Events</span>
            </h1>
            <p className="text-xl text-textSecondary max-w-3xl mx-auto">
              Stay updated with the latest workshops, hackathons, seminars, and competitions. 
              Join us in our journey of continuous learning and innovation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Tabs */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-center mb-12"
          >
            <div className="bg-cardBg border border-cardBorder rounded-xl p-2 flex">
              <button
                onClick={() => setActiveTab('upcoming')}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
                  activeTab === 'upcoming'
                    ? 'bg-accentPrimary text-background'
                    : 'text-textSecondary hover:text-textDefault'
                }`}
              >
                Upcoming Events
              </button>
              <button
                onClick={() => setActiveTab('past')}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
                  activeTab === 'past'
                    ? 'bg-accentPrimary text-background'
                    : 'text-textSecondary hover:text-textDefault'
                }`}
              >
                Past Events
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Events Content */}
      <section className="px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-7xl mx-auto">
          {activeTab === 'upcoming' ? (
            <>
              {/* Featured Events */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="mb-12"
              >
                <h2 className="text-3xl font-heading font-bold mb-8 text-center">
                  <span className="gradient-text">Featured Events</span>
                </h2>
                <div className="grid md:grid-cols-2 gap-8">
                  {upcomingEvents.filter(event => event.featured).map((event, index) => {
                    const Icon = event.icon
                    const participationPercentage = (event.registeredParticipants / event.maxParticipants) * 100
                    
                    return (
                      <motion.div
                        key={event.id}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                      >
                        <Card className="group overflow-hidden">
                          {/* Event Image */}
                          <div className="relative overflow-hidden rounded-xl mb-6">
                            <img
                              src={event.image}
                              alt={event.title}
                              className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                            <div className="absolute top-4 left-4">
                              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getEventTypeColor(event.type)}`}>
                                {event.type}
                              </span>
                            </div>
                            <div className="absolute top-4 right-4 bg-accentPrimary text-background px-2 py-1 rounded-full text-xs font-bold">
                              FEATURED
                            </div>
                          </div>

                          {/* Event Content */}
                          <div className="space-y-4">
                            <div className="flex items-start justify-between">
                              <h3 className="text-2xl font-heading font-semibold text-textDefault">
                                {event.title}
                              </h3>
                              <Icon className="w-6 h-6 text-accentPrimary flex-shrink-0 ml-2" />
                            </div>

                            <p className="text-textSecondary leading-relaxed">
                              {event.description}
                            </p>

                            {/* Event Details */}
                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <div className="flex items-center text-textSecondary">
                                <Calendar className="w-4 h-4 mr-2 text-accentPrimary" />
                                {formatDate(event.date)}
                              </div>
                              <div className="flex items-center text-textSecondary">
                                <Clock className="w-4 h-4 mr-2 text-accentSecondary" />
                                {event.time} ({event.duration})
                              </div>
                              <div className="flex items-center text-textSecondary">
                                <MapPin className="w-4 h-4 mr-2 text-accentTertiary" />
                                {event.location}
                              </div>
                              <div className="flex items-center text-textSecondary">
                                <Users className="w-4 h-4 mr-2 text-accentPrimary" />
                                {event.registeredParticipants}/{event.maxParticipants} registered
                              </div>
                            </div>

                            {/* Registration Progress */}
                            <div>
                              <div className="flex justify-between items-center mb-2">
                                <span className="text-sm text-textSecondary">Registration Progress</span>
                                <span className="text-sm font-semibold text-textDefault">
                                  {Math.round(participationPercentage)}%
                                </span>
                              </div>
                              <div className="w-full bg-cardBorder rounded-full h-2">
                                <div 
                                  className="bg-accentPrimary h-2 rounded-full transition-all duration-300"
                                  style={{ width: `${participationPercentage}%` }}
                                />
                              </div>
                            </div>

                            {/* Tags */}
                            <div className="flex flex-wrap gap-2">
                              {event.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="px-2 py-1 bg-accentSecondary/20 text-accentSecondary text-xs rounded-md font-medium"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>

                            {/* Register Button */}
                            <motion.a
                              href={event.registrationUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="w-full flex items-center justify-center px-6 py-3 bg-accentPrimary hover:bg-accentSecondary text-background rounded-lg transition-colors duration-200 font-semibold"
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                            >
                              Register Now
                              <ExternalLink className="ml-2 w-4 h-4" />
                            </motion.a>
                          </div>
                        </Card>
                      </motion.div>
                    )
                  })}
                </div>
              </motion.div>

              {/* Other Upcoming Events */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <h2 className="text-3xl font-heading font-bold mb-8 text-center">
                  Other <span className="gradient-text">Upcoming Events</span>
                </h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
                  {upcomingEvents.filter(event => !event.featured).map((event, index) => {
                    const Icon = event.icon
                    const participationPercentage = (event.registeredParticipants / event.maxParticipants) * 100
                    
                    return (
                      <motion.div
                        key={event.id}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                      >
                        <Card className="h-full flex flex-col group">
                          {/* Event Image */}
                          <div className="relative overflow-hidden rounded-xl mb-6">
                            <img
                              src={event.image}
                              alt={event.title}
                              className="w-full h-40 object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                            <div className="absolute top-4 left-4">
                              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getEventTypeColor(event.type)}`}>
                                {event.type}
                              </span>
                            </div>
                          </div>

                          {/* Event Content */}
                          <div className="flex-1 space-y-4">
                            <div className="flex items-start justify-between">
                              <h3 className="text-xl font-heading font-semibold text-textDefault">
                                {event.title}
                              </h3>
                              <Icon className="w-5 h-5 text-accentPrimary flex-shrink-0 ml-2" />
                            </div>

                            <p className="text-textSecondary text-sm leading-relaxed">
                              {event.description}
                            </p>

                            {/* Event Details */}
                            <div className="space-y-2 text-sm">
                              <div className="flex items-center text-textSecondary">
                                <Calendar className="w-4 h-4 mr-2 text-accentPrimary" />
                                {formatDate(event.date)}
                              </div>
                              <div className="flex items-center text-textSecondary">
                                <Clock className="w-4 h-4 mr-2 text-accentSecondary" />
                                {event.time} ({event.duration})
                              </div>
                              <div className="flex items-center text-textSecondary">
                                <MapPin className="w-4 h-4 mr-2 text-accentTertiary" />
                                {event.location}
                              </div>
                            </div>

                            {/* Registration Progress */}
                            <div>
                              <div className="flex justify-between items-center mb-2">
                                <span className="text-sm text-textSecondary">
                                  {event.registeredParticipants}/{event.maxParticipants} registered
                                </span>
                                <span className="text-sm font-semibold text-textDefault">
                                  {Math.round(participationPercentage)}%
                                </span>
                              </div>
                              <div className="w-full bg-cardBorder rounded-full h-2">
                                <div 
                                  className="bg-accentPrimary h-2 rounded-full transition-all duration-300"
                                  style={{ width: `${participationPercentage}%` }}
                                />
                              </div>
                            </div>

                            {/* Tags */}
                            <div className="flex flex-wrap gap-2">
                              {event.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="px-2 py-1 bg-accentSecondary/20 text-accentSecondary text-xs rounded-md font-medium"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Register Button */}
                          <motion.a
                            href={event.registrationUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full flex items-center justify-center px-4 py-2 bg-transparent border-2 border-accentPrimary text-accentPrimary hover:bg-accentPrimary hover:text-background rounded-lg transition-all duration-200 font-semibold mt-4"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                          >
                            Register
                            <ArrowRight className="ml-2 w-4 h-4" />
                          </motion.a>
                        </Card>
                      </motion.div>
                    )
                  })}
                </div>
              </motion.div>
            </>
          ) : (
            /* Past Events */
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-heading font-bold mb-8 text-center">
                Past <span className="gradient-text">Events Gallery</span>
              </h2>
              <div className="space-y-8">
                {pastEvents.map((event, index) => {
                  const Icon = event.icon
                  
                  return (
                    <motion.div
                      key={event.id}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                    >
                      <Card className="overflow-hidden">
                        <div className="grid md:grid-cols-2 gap-8">
                          {/* Event Info */}
                          <div className="space-y-6">
                            <div className="flex items-start justify-between">
                              <div>
                                <div className="flex items-center space-x-3 mb-2">
                                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getEventTypeColor(event.type)}`}>
                                    {event.type}
                                  </span>
                                  <Icon className="w-5 h-5 text-accentPrimary" />
                                </div>
                                <h3 className="text-2xl font-heading font-semibold text-textDefault mb-2">
                                  {event.title}
                                </h3>
                                <p className="text-textSecondary mb-4">
                                  {event.description}
                                </p>
                              </div>
                            </div>

                            {/* Event Details */}
                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <div className="flex items-center text-textSecondary">
                                <Calendar className="w-4 h-4 mr-2 text-accentPrimary" />
                                {formatDate(event.date)}
                              </div>
                              <div className="flex items-center text-textSecondary">
                                <Users className="w-4 h-4 mr-2 text-accentSecondary" />
                                {event.participants} participants
                              </div>
                              <div className="flex items-center text-textSecondary">
                                <Clock className="w-4 h-4 mr-2 text-accentTertiary" />
                                {event.duration}
                              </div>
                              <div className="flex items-center text-textSecondary">
                                <MapPin className="w-4 h-4 mr-2 text-accentPrimary" />
                                {event.location}
                              </div>
                            </div>

                            {/* Highlights */}
                            <div>
                              <h4 className="text-lg font-heading font-semibold mb-3 text-textDefault">
                                Event Highlights
                              </h4>
                              <ul className="space-y-2">
                                {event.highlights.map((highlight, idx) => (
                                  <li key={idx} className="flex items-center text-textSecondary">
                                    <div className="w-2 h-2 bg-accentPrimary rounded-full mr-3 flex-shrink-0" />
                                    {highlight}
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* Tags */}
                            <div className="flex flex-wrap gap-2">
                              {event.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="px-2 py-1 bg-accentSecondary/20 text-accentSecondary text-xs rounded-md font-medium"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Event Gallery */}
                          <div className="space-y-4">
                            <div className="relative overflow-hidden rounded-xl">
                              <img
                                src={event.image}
                                alt={event.title}
                                className="w-full h-48 object-cover"
                              />
                            </div>
                            <div className="grid grid-cols-3 gap-2">
                              {event.gallery.map((image, idx) => (
                                <div key={idx} className="relative overflow-hidden rounded-lg">
                                  <img
                                    src={image}
                                    alt={`${event.title} gallery ${idx + 1}`}
                                    className="w-full h-20 object-cover hover:scale-110 transition-transform duration-300"
                                  />
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </Card>
                    </motion.div>
                  )
                })}
              </div>
            </motion.div>
          )}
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
              Don't Miss Out on <span className="gradient-text">Future Events</span>
            </h2>
            <p className="text-xl text-textSecondary mb-8">
              Stay connected with Galgotias Tech Council to get notified about upcoming workshops, 
              hackathons, and seminars. Be part of our growing community!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button href="/contact" variant="primary" size="lg">
                Get Event Notifications
              </Button>
              <Button href="/clubs" variant="secondary" size="lg">
                Join Our Clubs
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default EventsPage