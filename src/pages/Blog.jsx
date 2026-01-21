import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import LandingLayout from '../components/landing/LandingLayout'
import { ArrowRightIcon, ChatBubbleLeftIcon } from '@heroicons/react/24/outline'

const categories = ['All', 'News', 'Insights', 'Knowledge', 'Tutorials']

const blogPosts = [
  {
    id: 1,
    title: 'CRM Trends to Watch Out for in 2024',
    excerpt: 'As businesses continue to adapt to evolving customer expectations and market dynamics, the role of Customer Relationship Management (CRM) software becomes increasingly pivotal.',
    category: 'Knowledge',
    date: '20 September 2023',
    author: {
      name: 'Frank Jhonny',
      role: 'Business Development',
    },
    comments: 5,
    featured: true,
    image: null,
  },
  {
    id: 2,
    title: 'CRM for Small Businesses: How to Choose the Right Solution',
    excerpt: 'Finding the right CRM solution for your small business can be challenging. Here\'s a comprehensive guide to help you make the right decision.',
    category: 'Insight',
    date: '20 August 2023',
    author: {
      name: 'Frank Jhonny',
      role: 'Business Development',
    },
    comments: 7,
    featured: false,
    image: null,
  },
  {
    id: 3,
    title: 'The Role of CRM in Improving Customer Retention',
    excerpt: 'Customer retention is crucial for business growth. Learn how CRM systems can help you build lasting relationships with your customers.',
    category: 'Insight',
    date: '20 June 2023',
    author: {
      name: 'Frank Jhonny',
      role: 'Business Development',
    },
    comments: 3,
    featured: false,
    image: null,
  },
  {
    id: 4,
    title: '10 Ways to Maximize Your CRM Investment',
    excerpt: 'Get the most out of your CRM software with these proven strategies that successful businesses use to drive results.',
    category: 'Tutorials',
    date: '15 June 2023',
    author: {
      name: 'Sarah Chen',
      role: 'Product Manager',
    },
    comments: 12,
    featured: false,
    image: null,
  },
  {
    id: 5,
    title: 'The Future of AI in Customer Relationship Management',
    excerpt: 'Artificial intelligence is transforming CRM. Discover how AI-powered features can revolutionize your customer interactions.',
    category: 'News',
    date: '10 June 2023',
    author: {
      name: 'Michael Rodriguez',
      role: 'Tech Lead',
    },
    comments: 8,
    featured: false,
    image: null,
  },
  {
    id: 6,
    title: 'Building a Customer-Centric Culture with CRM',
    excerpt: 'A customer-centric approach is essential for modern businesses. Learn how to leverage your CRM to build a culture focused on customer success.',
    category: 'Knowledge',
    date: '5 June 2023',
    author: {
      name: 'Emily Watson',
      role: 'Customer Success',
    },
    comments: 6,
    featured: false,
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
  exit: { opacity: 0, y: -20 },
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

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [email, setEmail] = useState('')

  const filteredPosts = selectedCategory === 'All'
    ? blogPosts
    : blogPosts.filter(post => post.category === selectedCategory)

  const featuredPost = blogPosts.find(post => post.featured)
  const recentPosts = filteredPosts.filter(post => !post.featured)

  const handleSubscribe = (e) => {
    e.preventDefault()
    alert(`Subscribed with: ${email}`)
    setEmail('')
  }

  return (
    <LandingLayout>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary-500/10 via-transparent to-transparent" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-16 sm:pt-24 sm:pb-20">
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
                <span className="text-sm font-medium text-primary-400">BLOG</span>
              </motion.div>

              {/* Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight"
              >
                Welcome Aboard Our Voyage of{' '}
                <span className="text-primary-400">Knowledge and Discovery</span>
              </motion.h1>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="mt-6 text-lg text-gray-400 max-w-xl mx-auto lg:mx-0"
              >
                Explore the latest trends, insights, and best practices in customer relationship
                management (CRM) with our dedicated blog.
              </motion.p>

              {/* Email subscription */}
              <motion.form
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                onSubmit={handleSubscribe}
                className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto lg:mx-0"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter Your Email"
                  className="flex-1 px-4 py-3 bg-[#1a1a1a] border border-white/10 rounded-full text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  required
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="px-6 py-3 bg-primary-500 rounded-full text-black font-semibold hover:bg-primary-400 transition-colors"
                >
                  Subscribe
                </motion.button>
              </motion.form>
            </motion.div>

            {/* Right content - Featured article card */}
            {featuredPost && (
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="mt-12 lg:mt-0"
              >
                <motion.div whileHover={{ y: -5 }} transition={{ duration: 0.3 }}>
                  <Link
                    to={`/blog/${featuredPost.id}`}
                    className="block bg-[#1a1a1a] rounded-2xl border border-white/10 overflow-hidden hover:border-primary-500/30 transition-colors"
                  >
                    {/* Image placeholder */}
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.3 }}
                      className="aspect-video bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center overflow-hidden"
                    >
                      <div className="text-center p-6">
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ duration: 0.5, delay: 0.5, type: 'spring' }}
                          className="w-16 h-16 rounded-full bg-primary-500/20 flex items-center justify-center mx-auto mb-4"
                        >
                          <span className="text-2xl">📊</span>
                        </motion.div>
                        <p className="text-gray-400 text-sm">Featured Article</p>
                      </div>
                    </motion.div>
                    <div className="p-6">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-xs text-gray-500">124 views</span>
                        <span className="text-xs text-gray-500">•</span>
                        <span className="text-xs text-gray-500">1000 reads</span>
                      </div>
                      <h3 className="text-xl font-bold text-white mb-2">{featuredPost.title}</h3>
                      <p className="text-gray-400 text-sm line-clamp-2">{featuredPost.excerpt}</p>
                    </div>
                  </Link>
                </motion.div>
              </motion.div>
            )}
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

      {/* Blog Posts Section */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Recent Blog Posts
            </h2>

            {/* Category filter */}
            <motion.div
              variants={staggerContainer}
              initial="initial"
              animate="animate"
              className="flex flex-wrap gap-2"
            >
              {categories.map((category, i) => (
                <motion.button
                  key={category}
                  variants={fadeInUp}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === category
                      ? 'bg-primary-500 text-black'
                      : 'bg-[#1a1a1a] text-gray-400 hover:text-white border border-white/10'
                  }`}
                >
                  {category}
                </motion.button>
              ))}
            </motion.div>
          </motion.div>

          {/* Blog posts grid */}
          <motion.div
            layout
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {recentPosts.map((post, i) => (
                <motion.div
                  key={post.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                >
                  <motion.div whileHover={{ y: -5 }} transition={{ duration: 0.2 }}>
                    <Link
                      to={`/blog/${post.id}`}
                      className="block bg-[#1a1a1a] rounded-2xl border border-white/5 overflow-hidden hover:border-primary-500/30 transition-colors group h-full"
                    >
                      {/* Image placeholder */}
                      <div className="aspect-video bg-gradient-to-br from-gray-700 to-gray-800 relative overflow-hidden">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <motion.div
                            whileHover={{ scale: 1.1 }}
                            transition={{ duration: 0.3 }}
                            className="w-12 h-12 rounded-full bg-primary-500/20 flex items-center justify-center"
                          >
                            <span className="text-xl">📝</span>
                          </motion.div>
                        </div>
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                      </div>

                      <div className="p-6">
                        {/* Category and date */}
                        <div className="flex items-center gap-3 mb-3">
                          <span className="px-2.5 py-0.5 rounded-full bg-primary-500/10 text-primary-400 text-xs font-medium">
                            {post.category}
                          </span>
                          <span className="text-xs text-gray-500">{post.date}</span>
                        </div>

                        {/* Title */}
                        <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-primary-400 transition-colors">
                          {post.title}
                        </h3>

                        {/* Excerpt */}
                        <p className="text-gray-400 text-sm line-clamp-2 mb-4">
                          {post.excerpt}
                        </p>

                        {/* Author and comments */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <motion.div
                              whileHover={{ scale: 1.1 }}
                              className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-xs font-bold text-black"
                            >
                              {post.author.name.split(' ').map(n => n[0]).join('')}
                            </motion.div>
                            <div>
                              <p className="text-sm font-medium text-white">{post.author.name}</p>
                              <p className="text-xs text-gray-500">{post.author.role}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-1 text-gray-500">
                            <ChatBubbleLeftIcon className="w-4 h-4" />
                            <span className="text-xs">{post.comments}</span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Load more button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-center mt-12"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-8 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              Load More Articles
              <ArrowRightIcon className="ml-2 h-4 w-4" />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 sm:py-24 bg-[#0f0f0f]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center rounded-full bg-primary-500/10 border border-primary-500/20 px-4 py-1.5 mb-6"
            >
              <span className="text-sm font-medium text-primary-400">NEWSLETTER</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-3xl sm:text-4xl font-bold text-white mb-4"
            >
              Stay Updated with CRM Insights
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-gray-400 mb-8"
            >
              Subscribe to our newsletter and get the latest CRM tips, trends, and best practices delivered directly to your inbox.
            </motion.p>
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              onSubmit={handleSubscribe}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter Your Email"
                className="flex-1 px-4 py-3 bg-[#1a1a1a] border border-white/10 rounded-full text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                required
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="px-6 py-3 bg-primary-500 rounded-full text-black font-semibold hover:bg-primary-400 transition-colors"
              >
                Subscribe
              </motion.button>
            </motion.form>
          </motion.div>
        </div>
      </section>
    </LandingLayout>
  )
}
