import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import LandingLayout from '../components/landing/LandingLayout'
import {
  ChartBarIcon,
  DevicePhoneMobileIcon,
  SparklesIcon,
  CurrencyDollarIcon,
  ClockIcon,
  UserGroupIcon,
  BoltIcon,
  ShieldCheckIcon,
  ArrowRightIcon,
  PlayCircleIcon,
  Cog6ToothIcon,
  ChartPieIcon,
  BellAlertIcon,
  CloudArrowUpIcon
} from '@heroicons/react/24/outline'

const mainFeatures = [
  {
    icon: ChartBarIcon,
    title: 'Customize Your Pipeline Stages',
    description: 'Our flexible customization options empower you to map out your pipeline stages according to your business needs.',
  },
  {
    icon: ClockIcon,
    title: 'Track Opportunities in Real-Time',
    description: 'Receive automatic notifications when opportunities are updated or moved to different stages, ensuring that you never miss a beat.',
  },
  {
    icon: CurrencyDollarIcon,
    title: 'Drive Revenue Growth',
    description: 'With Clientify Sales Pipeline Management feature, you have the tools you need to maximize your sales potential and achieve success.',
  },
]

const allFeatures = [
  {
    icon: ChartPieIcon,
    title: 'Advanced Analytics',
    description: 'Get deep insights into your sales performance with comprehensive dashboards and reports.',
  },
  {
    icon: UserGroupIcon,
    title: 'Contact Management',
    description: 'Organize and manage all your customer information in one centralized location.',
  },
  {
    icon: BoltIcon,
    title: 'Workflow Automation',
    description: 'Automate repetitive tasks and streamline your business processes for maximum efficiency.',
  },
  {
    icon: DevicePhoneMobileIcon,
    title: 'Mobile Access',
    description: 'Access your CRM data from anywhere with our fully responsive mobile experience.',
  },
  {
    icon: BellAlertIcon,
    title: 'Smart Notifications',
    description: 'Stay informed with intelligent alerts that keep you updated on important activities.',
  },
  {
    icon: ShieldCheckIcon,
    title: 'Enterprise Security',
    description: 'Your data is protected with bank-level security and compliance standards.',
  },
  {
    icon: CloudArrowUpIcon,
    title: 'Cloud Sync',
    description: 'Your data is automatically synced across all devices in real-time.',
  },
  {
    icon: Cog6ToothIcon,
    title: 'Custom Integrations',
    description: 'Connect with your favorite tools through our extensive API and integration options.',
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

const fadeInLeft = {
  initial: { opacity: 0, x: -30 },
  animate: { opacity: 1, x: 0 },
}

const fadeInRight = {
  initial: { opacity: 0, x: 30 },
  animate: { opacity: 1, x: 0 },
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

export default function Features() {
  return (
    <LandingLayout>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary-500/10 via-transparent to-transparent" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-16 sm:pt-24 sm:pb-20 lg:pt-32 lg:pb-28">
          <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
            {/* Left content */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="text-center lg:text-left"
            >
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="inline-flex items-center rounded-full bg-primary-500/10 border border-primary-500/20 px-4 py-1.5 mb-6"
              >
                <span className="text-sm font-medium text-primary-400">DISCOVER THE POWERFUL FEATURES</span>
              </motion.div>

              {/* Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight"
              >
                Unlock Growth Potential with Our{' '}
                <span className="text-primary-400">Advanced CRM Features</span>
              </motion.h1>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="mt-6 text-lg text-gray-400 max-w-xl mx-auto lg:mx-0"
              >
                Discover the powerful features that make Clientify the preferred choice for businesses
                looking to streamline operations, enhance customer relationships, and drive growth.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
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
            </motion.div>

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
                  {/* Dashboard sidebar mockup */}
                  <div className="flex gap-4">
                    {/* Sidebar */}
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.5 }}
                      className="w-48 bg-[#262626] rounded-lg p-3 hidden sm:block"
                    >
                      <div className="flex items-center gap-2 mb-4">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                          className="w-6 h-6 rounded-full bg-primary-500"
                        />
                        <span className="text-sm font-medium text-white">Clientify</span>
                      </div>
                      <nav className="space-y-1">
                        {['Dashboard', 'Product', 'Customers', 'Income', 'Promote', 'Help'].map((item, i) => (
                          <motion.div
                            key={item}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.3, delay: 0.6 + i * 0.05 }}
                            className={`px-3 py-2 rounded-lg text-sm ${
                              i === 0
                                ? 'bg-primary-500/20 text-primary-400'
                                : 'text-gray-400 hover:text-white'
                            }`}
                          >
                            {item}
                          </motion.div>
                        ))}
                      </nav>
                    </motion.div>

                    {/* Main content */}
                    <div className="flex-1">
                      {/* Stats row */}
                      <motion.div
                        variants={staggerContainer}
                        initial="initial"
                        animate="animate"
                        className="grid grid-cols-4 gap-2 mb-4"
                      >
                        {[
                          { label: 'Total Customers', value: '20,345' },
                          { label: 'Active Customers', value: '10,345' },
                          { label: 'Profit', value: '$293k' },
                          { label: 'Expense', value: '$53k' },
                        ].map((stat, i) => (
                          <motion.div
                            key={stat.label}
                            variants={fadeInUp}
                            transition={{ delay: 0.7 + i * 0.1 }}
                            className="bg-[#262626] rounded-lg p-2 text-center"
                          >
                            <p className="text-xs text-gray-500">{stat.label}</p>
                            <p className="text-sm font-bold text-white">{stat.value}</p>
                          </motion.div>
                        ))}
                      </motion.div>

                      {/* Chart area */}
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.9 }}
                        className="bg-[#262626] rounded-lg p-3"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-xs font-medium text-white">Overview</span>
                          <span className="text-xs text-gray-500">Monthly</span>
                        </div>
                        <div className="h-24 flex items-end justify-between gap-1">
                          {[40, 55, 45, 70, 60, 85, 95, 75, 65, 80, 90, 70].map((height, i) => (
                            <motion.div
                              key={i}
                              initial={{ height: 0 }}
                              animate={{ height: `${height}%` }}
                              transition={{ duration: 0.5, delay: 1 + i * 0.05 }}
                              className={`w-full rounded-t ${i === 6 ? 'bg-primary-500' : 'bg-gray-600'}`}
                            />
                          ))}
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>

                {/* Floating card - Customers donut */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 1.2 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="absolute -bottom-4 -right-4 bg-[#1a1a1a] rounded-xl border border-white/10 p-4 shadow-xl"
                >
                  <div className="flex items-center gap-3">
                    <div className="relative w-14 h-14">
                      <svg className="w-14 h-14 transform -rotate-90">
                        <circle cx="28" cy="28" r="24" fill="none" stroke="#262626" strokeWidth="5" />
                        <motion.circle
                          cx="28"
                          cy="28"
                          r="24"
                          fill="none"
                          stroke="#84cc16"
                          strokeWidth="5"
                          strokeDasharray="150"
                          initial={{ strokeDashoffset: 150 }}
                          animate={{ strokeDashoffset: 52 }}
                          transition={{ duration: 1.5, delay: 1.3 }}
                        />
                      </svg>
                      <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white">65%</span>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Growth</p>
                      <p className="text-sm font-bold text-white">+12.5%</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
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

      {/* Sales Process Section */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
            {/* Left - Dashboard mockup */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative mb-12 lg:mb-0"
            >
              <motion.div
                whileHover={{ y: -5 }}
                className="bg-[#1a1a1a] rounded-2xl border border-white/10 p-6 shadow-xl"
              >
                {/* Chart */}
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-medium text-white">Overview</span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-500">Monthly Earning</span>
                      <select className="bg-[#262626] text-xs text-gray-400 border-0 rounded px-2 py-1 focus:ring-0">
                        <option>Quarterly</option>
                      </select>
                    </div>
                  </div>
                  <div className="h-40 flex items-end justify-between gap-2">
                    {[30, 45, 35, 60, 50, 75, 85, 65, 55, 70, 80, 60].map((height, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: 0 }}
                        whileInView={{ height: `${height}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 + i * 0.05 }}
                        className={`w-full rounded-t ${i === 6 ? 'bg-primary-500' : 'bg-gray-700'}`}
                      />
                    ))}
                  </div>
                  <div className="flex justify-between mt-2 text-xs text-gray-600">
                    {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((month) => (
                      <span key={month}>{month}</span>
                    ))}
                  </div>
                </div>

                {/* Stats */}
                <motion.div
                  variants={staggerContainer}
                  initial="initial"
                  whileInView="animate"
                  viewport={{ once: true }}
                  className="grid grid-cols-2 gap-4"
                >
                  <motion.div variants={fadeInUp} className="bg-[#262626] rounded-lg p-4">
                    <p className="text-xs text-gray-500 mb-1">Profit Total</p>
                    <p className="text-2xl font-bold text-white">$293k</p>
                    <div className="flex items-center gap-1 mt-1">
                      <span className="text-xs text-primary-400">+42.8%</span>
                      <span className="text-xs text-gray-500">this month</span>
                    </div>
                  </motion.div>
                  <motion.div variants={fadeInUp} className="bg-[#262626] rounded-lg p-4">
                    <p className="text-xs text-gray-500 mb-1">Expense Total</p>
                    <p className="text-2xl font-bold text-white">$53k</p>
                    <div className="flex items-center gap-1 mt-1">
                      <span className="text-xs text-red-400">-2%</span>
                      <span className="text-xs text-gray-500">this month</span>
                    </div>
                  </motion.div>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Right - Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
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
                {mainFeatures.map((feature, i) => (
                  <motion.div
                    key={feature.title}
                    variants={fadeInUp}
                    className="flex gap-4"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.2 + i * 0.1, type: 'spring' }}
                      className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary-500/10 flex items-center justify-center"
                    >
                      <feature.icon className="w-5 h-5 text-primary-400" />
                    </motion.div>
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-1">{feature.title}</h3>
                      <p className="text-gray-400 text-sm">{feature.description}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* All Features Grid */}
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
              <span className="text-sm font-medium text-primary-400">ALL FEATURES</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Everything You Need to Succeed
            </h2>
            <p className="text-gray-400">
              Our comprehensive suite of features is designed to help you manage every aspect of your customer relationships.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {allFeatures.map((feature, i) => (
              <motion.div
                key={feature.title}
                variants={fadeInUp}
                whileHover={{ y: -5, borderColor: 'rgba(132, 204, 22, 0.3)' }}
                transition={{ duration: 0.3 }}
                className="bg-[#1a1a1a] rounded-2xl p-6 border border-white/5 transition-colors"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1 + i * 0.05, type: 'spring' }}
                  className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center mb-4"
                >
                  <feature.icon className="w-6 h-6 text-primary-400" />
                </motion.div>
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Integration Section */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
            {/* Left - Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-12 lg:mb-0"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="inline-flex items-center rounded-full bg-primary-500/10 border border-primary-500/20 px-4 py-1.5 mb-6"
              >
                <span className="text-sm font-medium text-primary-400">INTEGRATIONS</span>
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-3xl sm:text-4xl font-bold text-white mb-6"
              >
                Connect with your favorite tools
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="text-gray-400 mb-8"
              >
                Clientify seamlessly integrates with hundreds of popular business applications,
                allowing you to create a unified workflow and boost productivity.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center rounded-full bg-primary-500 px-8 py-3.5 text-base font-semibold text-black hover:bg-primary-400 transition-colors"
                >
                  Explore Integrations
                  <ArrowRightIcon className="ml-2 h-5 w-5" />
                </Link>
              </motion.div>
            </motion.div>

            {/* Right - Integration icons grid */}
            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="grid grid-cols-4 gap-4"
            >
              {[
                'Slack', 'Zoom', 'Gmail', 'Drive',
                'Teams', 'Notion', 'Figma', 'GitHub',
                'Stripe', 'HubSpot', 'Mailchimp', 'Zapier'
              ].map((tool, i) => (
                <motion.div
                  key={tool}
                  variants={fadeInUp}
                  whileHover={{ scale: 1.05, borderColor: 'rgba(132, 204, 22, 0.3)' }}
                  transition={{ duration: 0.2 }}
                  className="aspect-square bg-[#1a1a1a] rounded-xl border border-white/5 flex items-center justify-center transition-colors"
                >
                  <span className="text-xs text-gray-400 font-medium">{tool}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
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
                Ready to Experience These Features?
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-black/70 max-w-2xl mx-auto mb-8"
              >
                Start your free trial today and discover how Clientify can transform your business.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-4 justify-center"
              >
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center rounded-full bg-black px-8 py-3.5 text-base font-semibold text-white hover:bg-black/80 transition-colors"
                  >
                    Start Free Trial
                    <ArrowRightIcon className="ml-2 h-5 w-5" />
                  </Link>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center rounded-full border-2 border-black/20 px-8 py-3.5 text-base font-semibold text-black hover:bg-black/10 transition-colors"
                  >
                    Schedule a Demo
                  </Link>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </LandingLayout>
  )
}
