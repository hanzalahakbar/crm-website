import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import LandingLayout from '../components/landing/LandingLayout'
import {
  GlobeAltIcon,
  UserGroupIcon,
  TrophyIcon,
  HeartIcon,
  LightBulbIcon,
  RocketLaunchIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline'

const impactStats = [
  {
    value: '50',
    label: 'countries around the world',
    description: 'Applied in',
    highlight: true,
  },
  {
    value: '30%',
    label: 'improvement in customer retention rates, fostering long-term relationships and loyalty that drive sustainable business growth',
    description: 'Contribute to a',
    highlight: true,
  },
  {
    value: '15',
    label: 'years of experience in the industry',
    description: 'With',
    highlight: true,
  },
  {
    value: '95%',
    label: 'of our users report significant improvements in their workflow efficiency',
    description: '',
    highlight: true,
  },
  {
    value: '10,000+',
    label: 'businesses transformed',
    description: 'Over',
    highlight: true,
  },
]

const values = [
  {
    icon: HeartIcon,
    title: 'Customer First',
    description: 'We put our customers at the center of everything we do, ensuring their success is our success.',
  },
  {
    icon: LightBulbIcon,
    title: 'Innovation',
    description: 'We continuously push boundaries to deliver cutting-edge solutions that keep you ahead of the curve.',
  },
  {
    icon: UserGroupIcon,
    title: 'Collaboration',
    description: 'We believe in the power of teamwork, both within our organization and with our clients.',
  },
  {
    icon: TrophyIcon,
    title: 'Excellence',
    description: 'We strive for excellence in every aspect of our work, from product development to customer support.',
  },
]

const team = [
  {
    name: 'Alex Thompson',
    role: 'CEO & Co-Founder',
    image: null,
  },
  {
    name: 'Sarah Chen',
    role: 'CTO',
    image: null,
  },
  {
    name: 'Michael Rodriguez',
    role: 'Head of Product',
    image: null,
  },
  {
    name: 'Emily Watson',
    role: 'Head of Customer Success',
    image: null,
  },
]

// Company logos
const companies = [
  { name: 'Microsoft', logo: 'Microsoft' },
  { name: 'Walmart', logo: 'Walmart' },
  { name: 'Zara', logo: 'ZARA' },
  { name: 'Hyundai', logo: 'HYUNDAI' },
  { name: 'Philips', logo: 'PHILIPS' },
]

// Animation variants
const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
}

const staggerContainer = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
}

export default function About() {
  return (
    <LandingLayout>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary-500/10 via-transparent to-transparent" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-16 sm:pt-24 sm:pb-20">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center rounded-full bg-primary-500/10 border border-primary-500/20 px-4 py-1.5 mb-6"
            >
              <span className="text-sm font-medium text-primary-400">ABOUT OUR COMPANY</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
            >
              Empowering Growth Through{' '}
              <span className="text-primary-400">Connected Relationships</span>: Our Story at Clientify
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-lg text-gray-400 max-w-2xl mx-auto mb-8"
            >
              Communicates the essence of the CRM company's mission, emphasizing the
              focus on relationships, empowerment, and the unique story that sets Clientify
              apart in the industry.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center rounded-full bg-primary-500 px-8 py-3.5 text-base font-semibold text-black hover:bg-primary-400 transition-colors"
                >
                  Join The Team
                  <ArrowRightIcon className="ml-2 h-5 w-5" />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to="/features"
                  className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-8 py-3.5 text-base font-semibold text-white hover:bg-white/10 transition-colors"
                >
                  Learn More
                </Link>
              </motion.div>
            </motion.div>

            {/* Floating stats card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              whileHover={{ y: -5 }}
              className="mt-12 inline-flex items-center gap-4 bg-[#1a1a1a] rounded-xl border border-white/10 p-4"
            >
              <div className="text-left">
                <p className="text-xs text-gray-500">Professionals in their field</p>
                <div className="flex -space-x-2 mt-2">
                  {[...Array(4)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: 0.6 + i * 0.1 }}
                      className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 border-2 border-[#1a1a1a] flex items-center justify-center text-xs font-bold text-black"
                    >
                      {String.fromCharCode(65 + i)}
                    </motion.div>
                  ))}
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: 1 }}
                    className="w-8 h-8 rounded-full bg-primary-500/20 border-2 border-[#1a1a1a] flex items-center justify-center text-xs font-medium text-primary-400"
                  >
                    50+
                  </motion.div>
                </div>
              </div>
              <div className="border-l border-white/10 pl-4">
                <p className="text-xs text-gray-500">Total Customers</p>
                <p className="text-xl font-bold text-white">20,345</p>
                <div className="flex items-center gap-1 mt-1">
                  <span className="w-2 h-2 rounded-full bg-primary-500" />
                  <span className="text-xs text-primary-400">100% Active Users</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Trusted By Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="py-12 border-y border-white/5"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-[#1a1a1a] rounded-2xl py-8 px-6"
          >
            <p className="text-center text-sm font-medium text-gray-400 mb-8">
              TRUSTED BY 5,000+ COMPANIES AROUND THE WORLD
            </p>
            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6"
            >
              {companies.map((company, i) => (
                <motion.div
                  key={company.name}
                  variants={fadeInUp}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="text-xl sm:text-2xl font-bold text-gray-500"
                >
                  {company.logo}
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Our Impact Section */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-12"
          >
            <div>
              <div className="inline-flex items-center rounded-full bg-primary-500/10 border border-primary-500/20 px-4 py-1.5 mb-4">
                <span className="text-sm font-medium text-primary-400">OUR IMPACT</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white">
                Our Impact in Number
              </h2>
              <p className="mt-2 text-gray-400 max-w-xl">
                Discover the measurable impact that Clientify has had on businesses like yours.
              </p>
            </div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
              <Link
                to="/features"
                className="mt-6 lg:mt-0 inline-flex items-center rounded-full bg-primary-500 px-6 py-2.5 text-sm font-semibold text-black hover:bg-primary-400 transition-colors"
              >
                Learn More
                <ArrowRightIcon className="ml-2 h-4 w-4" />
              </Link>
            </motion.div>
          </motion.div>

          {/* Impact grid */}
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {/* Large stat card 1 */}
            <motion.div
              variants={fadeInUp}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
              className="bg-[#1a1a1a] rounded-2xl p-6 border border-white/5"
            >
              <div className="inline-flex items-center rounded-full bg-primary-500/10 border border-primary-500/20 px-3 py-1 mb-4">
                <span className="text-xs font-medium text-primary-400">WORLDWIDE</span>
              </div>
              <p className="text-gray-400 text-sm mb-2">Applied in</p>
              <p className="text-4xl font-bold text-primary-400 mb-1">50</p>
              <p className="text-white font-medium">countries around the world</p>
            </motion.div>

            {/* Large stat card 2 - spans 2 columns */}
            <motion.div
              variants={fadeInUp}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
              className="bg-[#1a1a1a] rounded-2xl p-6 border border-white/5 lg:col-span-2"
            >
              <div className="inline-flex items-center rounded-full bg-primary-500/10 border border-primary-500/20 px-3 py-1 mb-4">
                <span className="text-xs font-medium text-primary-400">MEASURED</span>
              </div>
              <p className="text-gray-400 text-sm mb-2">Contribute to a</p>
              <p className="text-4xl font-bold text-primary-400 mb-1">30%</p>
              <p className="text-white">improvement in customer retention rates, fostering long-term relationships and loyalty that drive sustainable business growth</p>
            </motion.div>

            {/* Stat card 3 */}
            <motion.div
              variants={fadeInUp}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
              className="bg-[#1a1a1a] rounded-2xl p-6 border border-white/5"
            >
              <div className="inline-flex items-center rounded-full bg-primary-500/10 border border-primary-500/20 px-3 py-1 mb-4">
                <span className="text-xs font-medium text-primary-400">EXPERIENCE</span>
              </div>
              <p className="text-gray-400 text-sm mb-2">With</p>
              <p className="text-4xl font-bold text-primary-400 mb-1">15</p>
              <p className="text-white font-medium">years of experience in the industry</p>
            </motion.div>

            {/* Stat card 4 */}
            <motion.div
              variants={fadeInUp}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
              className="bg-[#1a1a1a] rounded-2xl p-6 border border-white/5"
            >
              <div className="inline-flex items-center rounded-full bg-primary-500/10 border border-primary-500/20 px-3 py-1 mb-4">
                <span className="text-xs font-medium text-primary-400">EFFICIENCY</span>
              </div>
              <p className="text-4xl font-bold text-primary-400 mb-1">95%</p>
              <p className="text-white">of our users report significant improvements in their workflow efficiency</p>
            </motion.div>

            {/* Stat card 5 */}
            <motion.div
              variants={fadeInUp}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
              className="bg-[#1a1a1a] rounded-2xl p-6 border border-white/5"
            >
              <div className="inline-flex items-center rounded-full bg-primary-500/10 border border-primary-500/20 px-3 py-1 mb-4">
                <span className="text-xs font-medium text-primary-400">BUSINESSES</span>
              </div>
              <p className="text-gray-400 text-sm mb-2">Over</p>
              <p className="text-4xl font-bold text-primary-400 mb-1">10,000</p>
              <p className="text-white font-medium">businesses transformed</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-20 sm:py-24 bg-[#0f0f0f]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <div className="inline-flex items-center rounded-full bg-primary-500/10 border border-primary-500/20 px-4 py-1.5 mb-6">
              <span className="text-sm font-medium text-primary-400">OUR VALUES</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              What We Stand For
            </h2>
            <p className="text-gray-400">
              Our core values guide everything we do, from product development to customer service.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                variants={fadeInUp}
                whileHover={{ y: -5, borderColor: 'rgba(132, 204, 22, 0.3)' }}
                transition={{ duration: 0.3 }}
                className="bg-[#1a1a1a] rounded-2xl p-6 border border-white/5 transition-colors text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.1, type: 'spring' }}
                  className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center mx-auto mb-4"
                >
                  <value.icon className="w-6 h-6 text-primary-400" />
                </motion.div>
                <h3 className="text-lg font-semibold text-white mb-2">{value.title}</h3>
                <p className="text-gray-400 text-sm">{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid lg:grid-cols-2 gap-8"
          >
            {/* Vision */}
            <motion.div
              variants={fadeInUp}
              whileHover={{ y: -5 }}
              className="bg-[#1a1a1a] rounded-2xl p-8 border border-white/5"
            >
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, type: 'spring' }}
                className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center mb-6"
              >
                <GlobeAltIcon className="w-6 h-6 text-primary-400" />
              </motion.div>
              <h3 className="text-2xl font-bold text-white mb-4">Our Vision</h3>
              <p className="text-gray-400">
                To be the world's most trusted CRM platform, enabling businesses of all sizes to
                build meaningful, lasting relationships with their customers. We envision a future
                where technology seamlessly connects people and businesses, fostering growth and
                mutual success.
              </p>
            </motion.div>

            {/* Mission */}
            <motion.div
              variants={fadeInUp}
              whileHover={{ y: -5 }}
              className="bg-[#1a1a1a] rounded-2xl p-8 border border-white/5"
            >
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1, type: 'spring' }}
                className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center mb-6"
              >
                <RocketLaunchIcon className="w-6 h-6 text-primary-400" />
              </motion.div>
              <h3 className="text-2xl font-bold text-white mb-4">Our Mission</h3>
              <p className="text-gray-400">
                To empower businesses with intuitive, powerful CRM tools that simplify customer
                relationship management. We are committed to continuous innovation, exceptional
                customer support, and delivering solutions that drive real business results.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 sm:py-24 bg-[#0f0f0f]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <div className="inline-flex items-center rounded-full bg-primary-500/10 border border-primary-500/20 px-4 py-1.5 mb-6">
              <span className="text-sm font-medium text-primary-400">OUR TEAM</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Meet the People Behind Clientify
            </h2>
            <p className="text-gray-400">
              Our talented team is passionate about building the best CRM solution for your business.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                variants={fadeInUp}
                whileHover={{ y: -5 }}
                className="bg-[#1a1a1a] rounded-2xl p-6 border border-white/5 text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.1, type: 'spring' }}
                  whileHover={{ scale: 1.05 }}
                  className="w-24 h-24 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 mx-auto mb-4 flex items-center justify-center text-2xl font-bold text-black"
                >
                  {member.name.split(' ').map(n => n[0]).join('')}
                </motion.div>
                <h3 className="text-lg font-semibold text-white">{member.name}</h3>
                <p className="text-sm text-gray-400">{member.role}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary-600 to-primary-500 px-6 py-16 sm:px-16 sm:py-24 text-center"
          >
            <div className="absolute inset-0 opacity-10">
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.1, 0.2, 0.1]
                }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute top-0 left-0 w-72 h-72 bg-white rounded-full blur-3xl"
              />
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.1, 0.2, 0.1]
                }}
                transition={{ duration: 4, repeat: Infinity, delay: 2 }}
                className="absolute bottom-0 right-0 w-72 h-72 bg-white rounded-full blur-3xl"
              />
            </div>

            <div className="relative">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-3xl sm:text-4xl font-bold text-black mb-4"
              >
                Want to Join Our Team?
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-black/70 max-w-2xl mx-auto mb-8"
              >
                We're always looking for talented individuals who are passionate about building
                great products and helping businesses succeed.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center rounded-full bg-black px-8 py-3.5 text-base font-semibold text-white hover:bg-black/80 transition-colors"
                >
                  View Open Positions
                  <ArrowRightIcon className="ml-2 h-5 w-5" />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </LandingLayout>
  )
}
