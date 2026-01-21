import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import LandingLayout from '../components/landing/LandingLayout'
import { AnimatedSection, AnimatedCard, ScrollReveal, staggerContainer } from '../components/animations'
import {
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
  ChatBubbleLeftRightIcon,
  DocumentTextIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline'

// Company logos
const companies = [
  { name: 'Microsoft', logo: 'Microsoft' },
  { name: 'Walmart', logo: 'Walmart' },
  { name: 'Zara', logo: 'ZARA' },
  { name: 'Hyundai', logo: 'HYUNDAI' },
  { name: 'Philips', logo: 'PHILIPS' },
]

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [contactMethod, setContactMethod] = useState(null)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        message: '',
      })
    }, 3000)
  }

  return (
    <LandingLayout>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary-500/10 via-transparent to-transparent" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-16 sm:pt-24 sm:pb-20">
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center rounded-full bg-primary-500/10 border border-primary-500/20 px-4 py-1.5 mb-6"
            >
              <span className="text-sm font-medium text-primary-400">WELCOME TO OUR CONTACT PAGE</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
            >
              Get In Touch the relation between your business and{' '}
              <span className="text-primary-400">your customer perfectly</span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg text-gray-400 max-w-2xl mx-auto mb-8"
            >
              We're delighted to connect with you and assist you with any questions, feedback, or
              inquiries you may have regarding our CRM solutions.
            </motion.p>

            {/* Contact method buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setContactMethod('chat')}
                className={`inline-flex items-center justify-center rounded-full px-8 py-3.5 text-base font-semibold transition-colors ${
                  contactMethod === 'chat'
                    ? 'bg-primary-500 text-black'
                    : 'bg-primary-500 text-black hover:bg-primary-400'
                }`}
              >
                <ChatBubbleLeftRightIcon className="mr-2 h-5 w-5" />
                Via Chat
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setContactMethod('form')}
                className={`inline-flex items-center justify-center rounded-full px-8 py-3.5 text-base font-semibold transition-colors ${
                  contactMethod === 'form'
                    ? 'bg-white text-black'
                    : 'border border-white/20 bg-white/5 text-white hover:bg-white/10'
                }`}
              >
                <DocumentTextIcon className="mr-2 h-5 w-5" />
                Via Contact Form
              </motion.button>
            </motion.div>

            {/* Success message popup */}
            <AnimatePresence>
              {submitted && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 flex items-center justify-center z-50 bg-black/50"
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8, y: 20 }}
                    transition={{ type: 'spring', damping: 20 }}
                    className="bg-[#1a1a1a] rounded-2xl p-8 border border-white/10 text-center max-w-sm mx-4"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                      className="w-16 h-16 rounded-full bg-primary-500/20 flex items-center justify-center mx-auto mb-4"
                    >
                      <CheckCircleIcon className="w-8 h-8 text-primary-400" />
                    </motion.div>
                    <motion.h3
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      className="text-xl font-bold text-white mb-2"
                    >
                      Woo hoo!!
                    </motion.h3>
                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                      className="text-gray-400 mb-6"
                    >
                      Congrats! we have successfully sent your message.
                    </motion.p>
                    <motion.button
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSubmitted(false)}
                      className="w-full px-6 py-3 bg-primary-500 rounded-full text-black font-semibold hover:bg-primary-400 transition-colors"
                    >
                      Done
                    </motion.button>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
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

      {/* Contact Form Section */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16">
            {/* Left - Contact info */}
            <ScrollReveal direction="left" className="mb-12 lg:mb-0">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-flex items-center rounded-full bg-primary-500/10 border border-primary-500/20 px-4 py-1.5 mb-6"
              >
                <span className="text-sm font-medium text-primary-400">CONTACT US</span>
              </motion.div>

              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Feel free to reach out to us by filling out the contact form
              </h2>

              <p className="text-gray-400 mb-8">
                Our dedicated team is here to provide you with the support and
                assistance you need to leverage the power of CRM for your
                business success.
              </p>

              {/* Contact details */}
              <motion.div
                variants={staggerContainer}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                className="space-y-4"
              >
                {[
                  { icon: EnvelopeIcon, label: 'Email', value: 'hello@yoursite.io', href: 'mailto:hello@yoursite.io' },
                  { icon: PhoneIcon, label: 'Phone', value: '(123) 456-7890', href: 'tel:+11234567890' },
                  { icon: MapPinIcon, label: 'Address', value: '123 Business Street, Suite 100\nSan Francisco, CA 94102', href: null },
                ].map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="w-10 h-10 rounded-lg bg-primary-500/10 flex items-center justify-center flex-shrink-0"
                    >
                      <item.icon className="w-5 h-5 text-primary-400" />
                    </motion.div>
                    <div>
                      <p className="text-sm text-gray-500">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} className="text-white hover:text-primary-400 transition-colors whitespace-pre-line">
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-white whitespace-pre-line">{item.value}</p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </ScrollReveal>

            {/* Right - Contact form */}
            <ScrollReveal direction="right">
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3 }}
                className="bg-[#1a1a1a] rounded-2xl p-6 sm:p-8 border border-white/5"
              >
                <h3 className="text-xl font-semibold text-white mb-2">Get in Touch</h3>
                <p className="text-sm text-gray-500 mb-6">You can reach us anytime</p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name row */}
                  <div className="grid grid-cols-2 gap-4">
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 }}
                    >
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        placeholder="First Name"
                        className="w-full px-4 py-3 bg-[#262626] border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                        required
                      />
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.15 }}
                    >
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        placeholder="Last Name"
                        className="w-full px-4 py-3 bg-[#262626] border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                        required
                      />
                    </motion.div>
                  </div>

                  {/* Email */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="relative"
                  >
                    <EnvelopeIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Your Email"
                      className="w-full pl-12 pr-4 py-3 bg-[#262626] border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                      required
                    />
                  </motion.div>

                  {/* Phone */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.25 }}
                    className="flex gap-2"
                  >
                    <select className="px-3 py-3 bg-[#262626] border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all">
                      <option>+62</option>
                      <option>+1</option>
                      <option>+44</option>
                      <option>+91</option>
                    </select>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Phone Number"
                      className="flex-1 px-4 py-3 bg-[#262626] border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                    />
                  </motion.div>

                  {/* Message */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                  >
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="How can we help?"
                      rows={4}
                      className="w-full px-4 py-3 bg-[#262626] border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all resize-none"
                      required
                    />
                  </motion.div>

                  {/* Submit button */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.35 }}
                  >
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="w-full px-6 py-3.5 bg-primary-500 rounded-lg text-black font-semibold hover:bg-primary-400 transition-colors"
                    >
                      Submit
                    </motion.button>
                  </motion.div>
                </form>
              </motion.div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 sm:py-24 bg-[#0f0f0f]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center rounded-full bg-primary-500/10 border border-primary-500/20 px-4 py-1.5 mb-6">
              <span className="text-sm font-medium text-primary-400">FAQ</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-400">
              Find answers to common questions about Clientify and our CRM solutions.
            </p>
          </ScrollReveal>

          <div className="max-w-3xl mx-auto space-y-4">
            {[
              {
                question: 'What is Clientify?',
                answer: 'Clientify is a modern CRM software designed to help businesses manage customer relationships, streamline sales processes, and drive growth through intuitive tools and powerful analytics.',
              },
              {
                question: 'How much does Clientify cost?',
                answer: 'We offer flexible pricing plans to suit businesses of all sizes. Contact our sales team for detailed pricing information and to find the best plan for your needs.',
              },
              {
                question: 'Is there a free trial available?',
                answer: 'Yes! We offer a 14-day free trial with full access to all features. No credit card required to get started.',
              },
              {
                question: 'Can I integrate Clientify with other tools?',
                answer: 'Absolutely! Clientify integrates seamlessly with hundreds of popular business applications including Slack, Gmail, Zapier, and many more.',
              },
              {
                question: 'How secure is my data?',
                answer: 'We take security seriously. Clientify uses bank-level encryption, regular security audits, and complies with GDPR and other data protection regulations.',
              },
            ].map((faq, index) => (
              <AnimatedCard
                key={index}
                delay={index * 0.1}
                className="bg-[#1a1a1a] rounded-2xl border border-white/5 overflow-hidden"
              >
                <details className="group">
                  <summary className="flex items-center justify-between p-6 cursor-pointer">
                    <h3 className="text-lg font-semibold text-white pr-4">{faq.question}</h3>
                    <motion.span
                      className="text-primary-400 flex-shrink-0"
                      whileHover={{ scale: 1.1 }}
                    >
                      <svg className="w-6 h-6 transition-transform group-open:rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </motion.span>
                  </summary>
                  <div className="px-6 pb-6">
                    <p className="text-gray-400">{faq.answer}</p>
                  </div>
                </details>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <AnimatedSection className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.3 }}
            className="bg-[#1a1a1a] rounded-2xl border border-white/5 overflow-hidden"
          >
            <div className="aspect-video sm:aspect-[21/9] bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <MapPinIcon className="w-12 h-12 text-primary-400 mx-auto mb-4" />
                </motion.div>
                <p className="text-gray-400">Interactive Map</p>
                <p className="text-sm text-gray-500">123 Business Street, San Francisco, CA</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </AnimatedSection>
    </LandingLayout>
  )
}
