import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import LandingLayout from '../components/landing/LandingLayout'
import { AnimatedSection, AnimatedCard, ScrollReveal, staggerContainer } from '../components/animations'
import {
  ChartBarIcon,
  DevicePhoneMobileIcon,
  SparklesIcon,
  CheckCircleIcon,
  ArrowRightIcon,
  PlayCircleIcon,
  UserGroupIcon,
  CurrencyDollarIcon,
  ClockIcon
} from '@heroicons/react/24/outline'

// Company logos for the trusted by section
const companies = [
  { name: 'Microsoft', logo: 'Microsoft' },
  { name: 'Walmart', logo: 'Walmart' },
  { name: 'Zara', logo: 'ZARA' },
  { name: 'Hyundai', logo: 'HYUNDAI' },
  { name: 'Philips', logo: 'PHILIPS' },
]

const features = [
  {
    name: 'Control Business Financials',
    description: 'Gain visibility into revenue streams, expenses, and financial health, empowering you to make informed decisions and drive financial success.',
    icon: CurrencyDollarIcon,
  },
  {
    name: 'Mobile Accessibility',
    description: 'Stay connected to your team and customers on the go, whether you\'re in the office, on the road, or working remotely.',
    icon: DevicePhoneMobileIcon,
  },
  {
    name: 'Futuristic and Clean Design',
    description: 'Boasts a futuristic interface that combines cutting-edge technology with minimalist aesthetics, creating a visually stunning and intuitive UX.',
    icon: SparklesIcon,
  },
]

const stats = [
  { value: '15K+', label: 'Active Users' },
  { value: '5,000+', label: 'Companies Trust Us' },
  { value: '99.9%', label: 'Uptime Guarantee' },
  { value: '24/7', label: 'Customer Support' },
]

const testimonials = [
  {
    content: "Clientify has transformed how we manage our customer relationships. The intuitive interface and powerful features have boosted our sales by 40%.",
    author: "Sarah Johnson",
    role: "Sales Director",
    company: "TechCorp Inc.",
  },
  {
    content: "The best CRM we've ever used. It's simple, powerful, and the support team is incredibly responsive. Highly recommended!",
    author: "Michael Chen",
    role: "CEO",
    company: "StartupX",
  },
  {
    content: "We've tried many CRM solutions, but Clientify stands out with its clean design and excellent analytics. It's a game-changer.",
    author: "Emily Davis",
    role: "Marketing Manager",
    company: "GrowthLabs",
  },
]

export default function Home() {
  return (
    <LandingLayout>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary-500/10 via-transparent to-transparent" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-16 sm:pt-24 sm:pb-20 lg:pt-32 lg:pb-28">
          <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
            {/* Left content */}
            <div className="text-center lg:text-left">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center rounded-full bg-primary-500/10 border border-primary-500/20 px-4 py-1.5 mb-6"
              >
                <span className="text-sm font-medium text-primary-400">15K USERS AROUND THE WORLD</span>
              </motion.div>

              {/* Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight"
              >
                CRM that Cares:{' '}
                <span className="text-primary-400">Putting People</span> at the Heart of Business
              </motion.h1>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mt-6 text-lg text-gray-400 max-w-xl mx-auto lg:mx-0"
              >
                Our intuitive CRM software empowers businesses to build stronger connections,
                drive growth, and enhance customer experiences like never before.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              >
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center rounded-full bg-primary-500 px-8 py-3.5 text-base font-semibold text-black hover:bg-primary-400 transition-colors"
                  >
                    Get Started
                    <ArrowRightIcon className="ml-2 h-5 w-5" />
                  </Link>
                </motion.div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-8 py-3.5 text-base font-semibold text-white hover:bg-white/10 transition-colors"
                >
                  <PlayCircleIcon className="mr-2 h-5 w-5" />
                  Watch the Demo
                </motion.button>
              </motion.div>
            </div>

            {/* Right content - Dashboard mockup */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-12 lg:mt-0 relative"
            >
              <div className="relative mx-auto max-w-lg lg:max-w-none">
                {/* Main dashboard card */}
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.3 }}
                  className="bg-[#1a1a1a] rounded-2xl border border-white/10 p-4 shadow-2xl"
                >
                  {/* Dashboard header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-white">Overview</span>
                      <span className="text-xs text-gray-500">Monthly Earning</span>
                    </div>
                    <select className="bg-transparent text-xs text-gray-400 border-0 focus:ring-0">
                      <option>Quarterly</option>
                    </select>
                  </div>

                  {/* Chart placeholder */}
                  <div className="h-40 flex items-end justify-between gap-2 px-4">
                    {[40, 55, 45, 70, 60, 85, 95, 75, 65, 80, 90, 70].map((height, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: 0 }}
                        animate={{ height: `${height}%` }}
                        transition={{ duration: 0.8, delay: i * 0.05 }}
                        className={`w-full rounded-t ${i === 6 ? 'bg-primary-500' : 'bg-gray-700'}`}
                      />
                    ))}
                  </div>

                  {/* Stats row */}
                  <div className="grid grid-cols-2 gap-4 mt-4">
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6 }}
                      className="bg-[#262626] rounded-lg p-3"
                    >
                      <p className="text-xs text-gray-500">Profit Total</p>
                      <p className="text-xl font-bold text-white">$293k</p>
                      <span className="text-xs text-primary-400">+42.8% this month</span>
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.7 }}
                      className="bg-[#262626] rounded-lg p-3"
                    >
                      <p className="text-xs text-gray-500">Expense Total</p>
                      <p className="text-xl font-bold text-white">$53k</p>
                      <span className="text-xs text-red-400">-2% this month</span>
                    </motion.div>
                  </div>
                </motion.div>

                {/* Floating card - Customers */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                  whileHover={{ scale: 1.05 }}
                  className="absolute -top-4 -right-4 bg-[#1a1a1a] rounded-xl border border-white/10 p-4 shadow-xl"
                >
                  <p className="text-xs text-gray-500 mb-2">Customers</p>
                  <div className="flex items-center gap-4">
                    <div className="relative w-16 h-16">
                      <svg className="w-16 h-16 transform -rotate-90">
                        <circle cx="32" cy="32" r="28" fill="none" stroke="#262626" strokeWidth="6" />
                        <motion.circle
                          cx="32"
                          cy="32"
                          r="28"
                          fill="none"
                          stroke="#84cc16"
                          strokeWidth="6"
                          strokeDasharray="176"
                          initial={{ strokeDashoffset: 176 }}
                          animate={{ strokeDashoffset: 62 }}
                          transition={{ duration: 1.5, delay: 1 }}
                        />
                      </svg>
                      <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-white">65%</span>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Total New Customers</p>
                      <p className="text-lg font-bold text-white">8.2K</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trusted By Section */}
      <AnimatedSection className="py-12 border-y border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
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
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.1, color: '#84cc16' }}
                  className="text-xl sm:text-2xl font-bold text-gray-500 cursor-default"
                >
                  {company.logo}
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </AnimatedSection>

      {/* Core Features Section */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section header */}
          <ScrollReveal className="text-center max-w-3xl mx-auto mb-16">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center rounded-full bg-primary-500/10 border border-primary-500/20 px-4 py-1.5 mb-6"
            >
              <span className="text-sm font-medium text-primary-400">CORE FEATURES</span>
            </motion.div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Convert Leads into Sales Opportunities Effortlessly
            </h2>
            <p className="text-gray-400">
              Our intuitive CRM software empowers businesses to build stronger connections,
              drive growth, and enhance customer experiences like never before.
            </p>
          </ScrollReveal>

          {/* Features grid */}
          <div className="grid md:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <AnimatedCard
                key={feature.name}
                delay={i * 0.1}
                className="bg-[#1a1a1a] rounded-2xl p-6 border border-white/5 hover:border-primary-500/30 transition-colors"
              >
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                  className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center mb-4"
                >
                  <CheckCircleIcon className="w-6 h-6 text-primary-400" />
                </motion.div>
                <h3 className="text-xl font-semibold text-white mb-2">{feature.name}</h3>
                <p className="text-gray-400 text-sm">{feature.description}</p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Sales Process Section */}
      <section className="py-20 sm:py-24 bg-[#0f0f0f]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
            {/* Left - Dashboard mockup */}
            <ScrollReveal direction="left" className="relative mb-12 lg:mb-0">
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="bg-[#1a1a1a] rounded-2xl border border-white/10 p-6 shadow-xl"
              >
                {/* Chart */}
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-medium text-white">Overview</span>
                    <span className="text-xs text-gray-500">Monthly Earning</span>
                  </div>
                  <div className="h-32 flex items-end justify-between gap-2">
                    {[30, 45, 35, 60, 50, 75, 85, 65, 55, 70, 80, 60].map((height, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: 0 }}
                        whileInView={{ height: `${height}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: i * 0.05 }}
                        className={`w-full rounded-t ${i === 6 ? 'bg-primary-500' : 'bg-gray-700'}`}
                      />
                    ))}
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-[#262626] rounded-lg p-4">
                    <p className="text-xs text-gray-500">Profit Total</p>
                    <p className="text-2xl font-bold text-white">$293k</p>
                  </div>
                  <div className="bg-[#262626] rounded-lg p-4">
                    <p className="text-xs text-gray-500">Expense Total</p>
                    <p className="text-2xl font-bold text-white">$53k</p>
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>

            {/* Right - Content */}
            <ScrollReveal direction="right">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                Efficiently manage your sales process
              </h2>

              <motion.div
                variants={staggerContainer}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                className="space-y-6"
              >
                {[
                  { icon: ChartBarIcon, title: 'Customize Your Pipeline Stages', desc: 'Our flexible customization options empower you to map out your pipeline stages according to your business needs.' },
                  { icon: ClockIcon, title: 'Track Opportunities in Real-Time', desc: 'Receive automatic notifications when opportunities are updated or moved to different stages, ensuring that you never miss a beat.' },
                  { icon: CurrencyDollarIcon, title: 'Drive Revenue Growth', desc: 'With Clientify Sales Pipeline Management feature, you have the tools you need to maximize your sales potential and achieve success.' },
                ].map((item, i) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15 }}
                    className="flex gap-4"
                  >
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary-500/10 flex items-center justify-center"
                    >
                      <item.icon className="w-5 h-5 text-primary-400" />
                    </motion.div>
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-1">{item.title}</h3>
                      <p className="text-gray-400 text-sm">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, type: 'spring', stiffness: 100 }}
                className="text-center"
              >
                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  className="text-4xl sm:text-5xl font-bold text-primary-400"
                >
                  {stat.value}
                </motion.p>
                <p className="mt-2 text-sm text-gray-400">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 sm:py-24 bg-[#0f0f0f]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center rounded-full bg-primary-500/10 border border-primary-500/20 px-4 py-1.5 mb-6">
              <span className="text-sm font-medium text-primary-400">TESTIMONIALS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              What Our Customers Say
            </h2>
            <p className="text-gray-400">
              Don't just take our word for it. Here's what our customers have to say about their experience with Clientify.
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <AnimatedCard
                key={index}
                delay={index * 0.1}
                className="bg-[#1a1a1a] rounded-2xl p-6 border border-white/5"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <motion.svg
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 + i * 0.05 }}
                      className="w-5 h-5 text-primary-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </motion.svg>
                  ))}
                </div>
                <p className="text-gray-300 mb-6">"{testimonial.content}"</p>
                <div className="flex items-center gap-3">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="w-10 h-10 rounded-full bg-primary-500/20 flex items-center justify-center"
                  >
                    <span className="text-sm font-semibold text-primary-400">
                      {testimonial.author.split(' ').map(n => n[0]).join('')}
                    </span>
                  </motion.div>
                  <div>
                    <p className="text-sm font-semibold text-white">{testimonial.author}</p>
                    <p className="text-xs text-gray-500">{testimonial.role}, {testimonial.company}</p>
                  </div>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <AnimatedSection className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary-600 to-primary-500 px-6 py-16 sm:px-16 sm:py-24 text-center"
          >
            {/* Background decoration */}
            <div className="absolute inset-0 opacity-10">
              <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute top-0 left-0 w-72 h-72 bg-white rounded-full blur-3xl"
              />
              <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
                transition={{ duration: 4, repeat: Infinity, delay: 2 }}
                className="absolute bottom-0 right-0 w-72 h-72 bg-white rounded-full blur-3xl"
              />
            </div>

            <div className="relative">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl sm:text-4xl font-bold text-black mb-4"
              >
                Ready to Transform Your Business?
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-black/70 max-w-2xl mx-auto mb-8"
              >
                Join thousands of businesses already using Clientify to manage their customer relationships and drive growth.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex flex-col sm:flex-row gap-4 justify-center"
              >
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center rounded-full bg-black px-8 py-3.5 text-base font-semibold text-white hover:bg-black/80 transition-colors"
                  >
                    Get Started Free
                    <ArrowRightIcon className="ml-2 h-5 w-5" />
                  </Link>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center rounded-full border-2 border-black/20 px-8 py-3.5 text-base font-semibold text-black hover:bg-black/10 transition-colors"
                  >
                    Contact Sales
                  </Link>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </AnimatedSection>
    </LandingLayout>
  )
}
