'use client'

import { motion } from 'framer-motion'
import { 
  Brain, 
  Code, 
  Smartphone, 
  Shield, 
  Gamepad2, 
  Cpu, 
  Database, 
  Palette,
  Users,
  Calendar,
  Trophy,
  ArrowRight
} from 'lucide-react'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'

const ClubsPage = () => {
  const clubs = [
    {
      id: 1,
      name: 'AI & Machine Learning Club',
      description: 'Exploring the frontiers of artificial intelligence, machine learning, and deep learning technologies.',
      icon: Brain,
      color: 'text-accentPrimary',
      bgColor: 'bg-accentPrimary/20',
      members: 120,
      events: 15,
      projects: 8,
      activities: [
        'Weekly ML workshops',
        'AI research projects',
        'Kaggle competitions',
        'Guest lectures from industry experts'
      ],
      coreTeam: [
        { name: 'Arjun Sharma', role: 'President' },
        { name: 'Priya Patel', role: 'Vice President' },
        { name: 'Rahul Kumar', role: 'Technical Lead' }
      ]
    },
    {
      id: 2,
      name: 'Web Development Club',
      description: 'Building modern, responsive web applications using cutting-edge technologies and frameworks.',
      icon: Code,
      color: 'text-accentSecondary',
      bgColor: 'bg-accentSecondary/20',
      members: 95,
      events: 20,
      projects: 12,
      activities: [
        'Full-stack development workshops',
        'Open source contributions',
        'Hackathons and coding challenges',
        'UI/UX design sessions'
      ],
      coreTeam: [
        { name: 'Sneha Gupta', role: 'President' },
        { name: 'Vikash Singh', role: 'Vice President' },
        { name: 'Anita Raj', role: 'Technical Lead' }
      ]
    },
    {
      id: 3,
      name: 'Mobile Development Club',
      description: 'Creating innovative mobile applications for Android and iOS platforms.',
      icon: Smartphone,
      color: 'text-accentTertiary',
      bgColor: 'bg-accentTertiary/20',
      members: 75,
      events: 12,
      projects: 6,
      activities: [
        'Native and cross-platform development',
        'Flutter and React Native workshops',
        'App deployment strategies',
        'Mobile UI/UX best practices'
      ],
      coreTeam: [
        { name: 'Rohan Mehta', role: 'President' },
        { name: 'Kavya Sharma', role: 'Vice President' },
        { name: 'Amit Verma', role: 'Technical Lead' }
      ]
    },
    {
      id: 4,
      name: 'Cybersecurity Club',
      description: 'Defending digital frontiers through ethical hacking, security research, and awareness.',
      icon: Shield,
      color: 'text-red-400',
      bgColor: 'bg-red-400/20',
      members: 60,
      events: 10,
      projects: 4,
      activities: [
        'Ethical hacking workshops',
        'CTF competitions',
        'Security audits and penetration testing',
        'Cybersecurity awareness campaigns'
      ],
      coreTeam: [
        { name: 'Rajesh Kumar', role: 'President' },
        { name: 'Neha Singh', role: 'Vice President' },
        { name: 'Suresh Patel', role: 'Technical Lead' }
      ]
    },
    {
      id: 5,
      name: 'Game Development Club',
      description: 'Creating immersive gaming experiences using modern game engines and technologies.',
      icon: Gamepad2,
      color: 'text-purple-400',
      bgColor: 'bg-purple-400/20',
      members: 45,
      events: 8,
      projects: 5,
      activities: [
        'Unity and Unreal Engine workshops',
        'Game design and storytelling',
        'Indie game development',
        'Game jam events'
      ],
      coreTeam: [
        { name: 'Karan Joshi', role: 'President' },
        { name: 'Pooja Agarwal', role: 'Vice President' },
        { name: 'Harsh Gupta', role: 'Technical Lead' }
      ]
    },
    {
      id: 6,
      name: 'Robotics & IoT Club',
      description: 'Building intelligent systems that bridge the physical and digital worlds.',
      icon: Cpu,
      color: 'text-orange-400',
      bgColor: 'bg-orange-400/20',
      members: 55,
      events: 9,
      projects: 7,
      activities: [
        'Arduino and Raspberry Pi projects',
        'IoT sensor integration',
        'Autonomous robotics',
        'Smart home automation'
      ],
      coreTeam: [
        { name: 'Abhishek Yadav', role: 'President' },
        { name: 'Ritika Sharma', role: 'Vice President' },
        { name: 'Gaurav Singh', role: 'Technical Lead' }
      ]
    },
    {
      id: 7,
      name: 'Data Science Club',
      description: 'Extracting insights from data using statistical analysis, visualization, and machine learning.',
      icon: Database,
      color: 'text-blue-400',
      bgColor: 'bg-blue-400/20',
      members: 80,
      events: 14,
      projects: 9,
      activities: [
        'Data analysis workshops',
        'Statistical modeling',
        'Data visualization techniques',
        'Big data technologies'
      ],
      coreTeam: [
        { name: 'Shreya Agarwal', role: 'President' },
        { name: 'Manish Kumar', role: 'Vice President' },
        { name: 'Divya Patel', role: 'Technical Lead' }
      ]
    },
    {
      id: 8,
      name: 'UI/UX Design Club',
      description: 'Crafting beautiful and intuitive user experiences through design thinking and creativity.',
      icon: Palette,
      color: 'text-pink-400',
      bgColor: 'bg-pink-400/20',
      members: 65,
      events: 11,
      projects: 10,
      activities: [
        'Design thinking workshops',
        'Prototyping and wireframing',
        'User research methods',
        'Design system creation'
      ],
      coreTeam: [
        { name: 'Aakash Sharma', role: 'President' },
        { name: 'Riya Singh', role: 'Vice President' },
        { name: 'Vishal Gupta', role: 'Technical Lead' }
      ]
    }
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
              Our <span className="gradient-text">Technical Clubs</span>
            </h1>
            <p className="text-xl text-textSecondary max-w-3xl mx-auto">
              Join specialized communities of passionate students exploring different areas of technology. 
              Learn, collaborate, and grow together in your field of interest.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
          >
            <div className="bg-cardBg border border-cardBorder rounded-xl p-6">
              <div className="text-3xl font-heading font-bold text-accentPrimary mb-2">8</div>
              <div className="text-textSecondary">Active Clubs</div>
            </div>
            <div className="bg-cardBg border border-cardBorder rounded-xl p-6">
              <div className="text-3xl font-heading font-bold text-accentSecondary mb-2">595</div>
              <div className="text-textSecondary">Total Members</div>
            </div>
            <div className="bg-cardBg border border-cardBorder rounded-xl p-6">
              <div className="text-3xl font-heading font-bold text-accentTertiary mb-2">99</div>
              <div className="text-textSecondary">Events Organized</div>
            </div>
            <div className="bg-cardBg border border-cardBorder rounded-xl p-6">
              <div className="text-3xl font-heading font-bold text-accentPrimary mb-2">61</div>
              <div className="text-textSecondary">Projects Completed</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Clubs Grid */}
      <section className="px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {clubs.map((club, index) => {
              const Icon = club.icon
              return (
                <motion.div
                  key={club.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="h-full group">
                    {/* Club Header */}
                    <div className="flex items-start space-x-4 mb-6">
                      <div className={`p-3 rounded-xl ${club.bgColor} group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className={`w-8 h-8 ${club.color}`} />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-heading font-semibold mb-2 text-textDefault">
                          {club.name}
                        </h3>
                        <p className="text-textSecondary leading-relaxed">
                          {club.description}
                        </p>
                      </div>
                    </div>

                    {/* Club Stats */}
                    <div className="grid grid-cols-3 gap-4 mb-6">
                      <div className="text-center">
                        <div className="flex items-center justify-center mb-2">
                          <Users className="w-4 h-4 text-accentPrimary mr-1" />
                          <span className="font-semibold text-textDefault">{club.members}</span>
                        </div>
                        <span className="text-sm text-textSecondary">Members</span>
                      </div>
                      <div className="text-center">
                        <div className="flex items-center justify-center mb-2">
                          <Calendar className="w-4 h-4 text-accentSecondary mr-1" />
                          <span className="font-semibold text-textDefault">{club.events}</span>
                        </div>
                        <span className="text-sm text-textSecondary">Events</span>
                      </div>
                      <div className="text-center">
                        <div className="flex items-center justify-center mb-2">
                          <Trophy className="w-4 h-4 text-accentTertiary mr-1" />
                          <span className="font-semibold text-textDefault">{club.projects}</span>
                        </div>
                        <span className="text-sm text-textSecondary">Projects</span>
                      </div>
                    </div>

                    {/* Activities */}
                    <div className="mb-6">
                      <h4 className="text-lg font-heading font-semibold mb-3 text-textDefault">
                        Key Activities
                      </h4>
                      <ul className="space-y-2">
                        {club.activities.map((activity, idx) => (
                          <li key={idx} className="flex items-center text-textSecondary">
                            <div className="w-2 h-2 bg-accentPrimary rounded-full mr-3 flex-shrink-0" />
                            {activity}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Core Team */}
                    <div className="mb-6">
                      <h4 className="text-lg font-heading font-semibold mb-3 text-textDefault">
                        Core Team
                      </h4>
                      <div className="space-y-2">
                        {club.coreTeam.map((member, idx) => (
                          <div key={idx} className="flex justify-between items-center">
                            <span className="text-textSecondary">{member.name}</span>
                            <span className="text-sm text-accentPrimary">{member.role}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Join Button */}
                    <div className="mt-auto">
                      <motion.button
                        className="w-full flex items-center justify-center px-6 py-3 bg-transparent border-2 border-accentPrimary text-accentPrimary hover:bg-accentPrimary hover:text-background rounded-lg transition-all duration-300 font-semibold"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        Join {club.name}
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </motion.button>
                    </div>
                  </Card>
                </motion.div>
              )
            })}
          </div>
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
              Want to Start a <span className="gradient-text">New Club</span>?
            </h2>
            <p className="text-xl text-textSecondary mb-8">
              Have an idea for a new technical club? We're always looking to expand our community 
              and explore new areas of technology. Reach out to us with your proposal.
            </p>
            <Button href="/contact" variant="primary" size="lg">
              Propose a Club
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default ClubsPage