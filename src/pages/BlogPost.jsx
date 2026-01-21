import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import LandingLayout from '../components/landing/LandingLayout'
import { ArrowLeftIcon, CalendarIcon, ChatBubbleLeftIcon, ShareIcon } from '@heroicons/react/24/outline'

// Mock blog post data
const blogPosts = {
  1: {
    id: 1,
    title: 'CRM Trends to Watch Out for in 2024',
    category: 'News',
    date: '20 September 2023',
    readTime: '8 min read',
    author: {
      name: 'Frank Jhonny',
      role: 'Business Development',
    },
    content: `
      <p>As businesses continue to adapt to evolving customer expectations and market dynamics, the role of Customer Relationship Management (CRM) software becomes increasingly pivotal. In 2024, several emerging trends are poised to shape the future of CRM, driving innovation, efficiency, and customer-centricity. Here are the key trends to watch out for:</p>

      <h2>1. Artificial Intelligence (AI) and Machine Learning (ML) Integration</h2>
      <p>AI and ML technologies are revolutionizing CRM by enabling predictive analytics, automated workflows, and personalized customer experiences. In 2024, expect to see CRM systems leveraging AI and ML algorithms to analyze customer data, anticipate trends, and automate routine tasks, empowering businesses to make data-driven decisions and deliver hyper-personalized interactions at scale.</p>

      <h2>2. Voice and Conversational CRM</h2>
      <p>Voice assistants and conversational interfaces are transforming how customers interact with businesses. In 2024, CRM systems will increasingly integrate voice-enabled features and chatbots, allowing customers to engage naturally through voice commands and text-based conversations. This trend promises to enhance customer engagement, streamline support interactions, and drive efficiency across sales and service functions.</p>

      <h2>3. Omnichannel Customer Engagement</h2>
      <p>Customers expect seamless experiences across multiple channels, from social media and email to phone and in-person interactions. In 2024, CRM systems will focus on delivering unified omnichannel experiences, enabling businesses to track customer journeys across touchpoints, maintain consistent messaging, and provide personalized support regardless of the channel used.</p>

      <h2>4. Data Privacy and Compliance</h2>
      <p>With growing concerns around data privacy and regulations like GDPR and CCPA, CRM systems must prioritize data protection and compliance. In 2024, expect to see enhanced security features, granular consent management tools, and robust data governance capabilities integrated into CRM platforms, helping businesses build trust and maintain compliance while leveraging customer data effectively.</p>

      <h2>5. Mobile-First CRM</h2>
      <p>The mobile workforce continues to grow, and CRM systems must adapt accordingly. In 2024, mobile-first CRM solutions will gain prominence, offering full-featured mobile apps, offline capabilities, and optimized user experiences for on-the-go professionals. This trend enables sales teams to access critical customer information, update records, and manage relationships from anywhere, at any time.</p>

      <h2>Conclusion</h2>
      <p>The CRM landscape is evolving rapidly, driven by technological advancements and changing customer expectations. By staying ahead of these trends and adopting innovative CRM solutions, businesses can strengthen customer relationships, improve operational efficiency, and achieve sustainable growth in 2024 and beyond.</p>
    `,
    relatedPosts: [2, 3, 4],
  },
  2: {
    id: 2,
    title: 'CRM for Small Businesses: How to Choose the Right Solution',
    category: 'Insight',
    date: '20 August 2023',
    readTime: '6 min read',
    author: {
      name: 'Frank Jhonny',
      role: 'Business Development',
    },
    content: `
      <p>Finding the right CRM solution for your small business can be challenging. With so many options available, it's important to understand your specific needs and evaluate solutions accordingly. Here's a comprehensive guide to help you make the right decision.</p>

      <h2>Understand Your Business Needs</h2>
      <p>Before evaluating CRM solutions, take time to understand your business requirements. Consider factors like team size, budget, integration needs, and specific features that would benefit your operations.</p>

      <h2>Key Features to Look For</h2>
      <p>Essential CRM features for small businesses include contact management, lead tracking, email integration, reporting and analytics, and mobile access. Prioritize features that align with your business goals.</p>

      <h2>Scalability Matters</h2>
      <p>Choose a CRM that can grow with your business. Look for solutions that offer flexible pricing plans and the ability to add features and users as your needs evolve.</p>

      <h2>Ease of Use</h2>
      <p>A CRM is only effective if your team actually uses it. Prioritize solutions with intuitive interfaces, good onboarding support, and minimal learning curves.</p>
    `,
    relatedPosts: [1, 3, 5],
  },
  3: {
    id: 3,
    title: 'The Role of CRM in Improving Customer Retention',
    category: 'Insight',
    date: '20 June 2023',
    readTime: '5 min read',
    author: {
      name: 'Frank Jhonny',
      role: 'Business Development',
    },
    content: `
      <p>Customer retention is crucial for business growth. Learn how CRM systems can help you build lasting relationships with your customers and improve retention rates.</p>

      <h2>Understanding Customer Behavior</h2>
      <p>CRM systems provide valuable insights into customer behavior, preferences, and purchase history. By analyzing this data, businesses can identify patterns and tailor their approach to meet customer needs effectively.</p>

      <h2>Personalized Communication</h2>
      <p>With CRM data at your fingertips, you can create personalized communication strategies that resonate with individual customers. This personalization builds stronger relationships and increases customer loyalty.</p>

      <h2>Proactive Customer Service</h2>
      <p>CRM systems enable proactive customer service by alerting teams to potential issues before they escalate. This proactive approach demonstrates care and commitment to customer satisfaction.</p>
    `,
    relatedPosts: [1, 2, 6],
  },
}

const allPosts = [
  { id: 1, title: 'CRM Trends to Watch Out for in 2024', category: 'News', date: '20 September 2023' },
  { id: 2, title: 'CRM for Small Businesses: How to Choose the Right Solution', category: 'Insight', date: '20 August 2023' },
  { id: 3, title: 'The Role of CRM in Improving Customer Retention', category: 'Insight', date: '20 June 2023' },
  { id: 4, title: '10 Ways to Maximize Your CRM Investment', category: 'Tutorials', date: '15 June 2023' },
  { id: 5, title: 'The Future of AI in Customer Relationship Management', category: 'News', date: '10 June 2023' },
  { id: 6, title: 'Building a Customer-Centric Culture with CRM', category: 'Knowledge', date: '5 June 2023' },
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

export default function BlogPost() {
  const { id } = useParams()
  const post = blogPosts[id] || blogPosts[1]

  const relatedPostsData = post.relatedPosts
    ? post.relatedPosts.map(postId => allPosts.find(p => p.id === postId)).filter(Boolean)
    : []

  return (
    <LandingLayout>
      {/* Article Header */}
      <section className="relative">
        <div className="absolute inset-0 bg-gradient-to-b from-primary-500/10 via-transparent to-transparent" />

        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pt-20 pb-8 sm:pt-24">
          {/* Back link */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8"
            >
              <ArrowLeftIcon className="w-4 h-4" />
              All Articles
            </Link>
          </motion.div>

          {/* Featured image placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="aspect-video bg-gradient-to-br from-gray-700 to-gray-800 rounded-2xl mb-8 flex items-center justify-center overflow-hidden"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3, type: 'spring' }}
              className="text-center"
            >
              <div className="w-20 h-20 rounded-full bg-primary-500/20 flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">📊</span>
              </div>
              <p className="text-gray-400">Featured Image</p>
            </motion.div>
          </motion.div>

          {/* Meta info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-wrap items-center gap-4 mb-6"
          >
            <span className="px-3 py-1 rounded-full bg-primary-500/10 text-primary-400 text-sm font-medium">
              {post.category}
            </span>
            <span className="text-gray-500 text-sm">{post.date}</span>
            <span className="text-gray-500 text-sm">{post.readTime}</span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-8"
          >
            {post.title}
          </motion.h1>

          {/* Author info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex items-center justify-between border-y border-white/10 py-4"
          >
            <div className="flex items-center gap-3">
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-lg font-bold text-black"
              >
                {post.author.name.split(' ').map(n => n[0]).join('')}
              </motion.div>
              <div>
                <p className="font-medium text-white">{post.author.name}</p>
                <p className="text-sm text-gray-500">{post.author.role}</p>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
            >
              <ShareIcon className="w-5 h-5" />
              <span className="text-sm">Share</span>
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Article Content */}
      <section className="pb-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <motion.article
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="prose prose-invert prose-lg max-w-none
              prose-headings:font-bold prose-headings:text-white
              prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4
              prose-p:text-gray-300 prose-p:leading-relaxed
              prose-a:text-primary-400 prose-a:no-underline hover:prose-a:underline
              prose-strong:text-white
              prose-ul:text-gray-300 prose-ol:text-gray-300
              prose-li:marker:text-primary-400"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Tags */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-12 pt-8 border-t border-white/10"
          >
            <p className="text-sm text-gray-500 mb-3">Tags:</p>
            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="flex flex-wrap gap-2"
            >
              {['CRM', 'Business', 'Technology', '2024 Trends'].map((tag, i) => (
                <motion.span
                  key={tag}
                  variants={fadeInUp}
                  whileHover={{ scale: 1.05 }}
                  className="px-3 py-1 rounded-full bg-[#1a1a1a] text-gray-400 text-sm border border-white/10 cursor-pointer hover:border-primary-500/30 transition-colors"
                >
                  {tag}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>

          {/* Author bio */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            whileHover={{ y: -5 }}
            className="mt-12 bg-[#1a1a1a] rounded-2xl p-6 border border-white/5"
          >
            <div className="flex items-start gap-4">
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-xl font-bold text-black flex-shrink-0"
              >
                {post.author.name.split(' ').map(n => n[0]).join('')}
              </motion.div>
              <div>
                <h3 className="text-lg font-semibold text-white">{post.author.name}</h3>
                <p className="text-sm text-gray-500 mb-2">{post.author.role}</p>
                <p className="text-gray-400 text-sm">
                  An experienced professional with expertise in business development and CRM strategies.
                  Passionate about helping businesses build stronger customer relationships.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Related Posts */}
      {relatedPostsData.length > 0 && (
        <section className="py-16 bg-[#0f0f0f]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-2xl font-bold text-white mb-8"
            >
              Related Articles
            </motion.h2>
            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="grid md:grid-cols-3 gap-6"
            >
              {relatedPostsData.map((relatedPost, i) => (
                <motion.div
                  key={relatedPost.id}
                  variants={fadeInUp}
                  whileHover={{ y: -5 }}
                >
                  <Link
                    to={`/blog/${relatedPost.id}`}
                    className="block bg-[#1a1a1a] rounded-2xl p-6 border border-white/5 hover:border-primary-500/30 transition-colors h-full"
                  >
                    <span className="px-2.5 py-0.5 rounded-full bg-primary-500/10 text-primary-400 text-xs font-medium">
                      {relatedPost.category}
                    </span>
                    <h3 className="text-lg font-semibold text-white mt-4 mb-2 hover:text-primary-400 transition-colors">
                      {relatedPost.title}
                    </h3>
                    <p className="text-sm text-gray-500">{relatedPost.date}</p>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* Newsletter CTA */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto"
          >
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-2xl font-bold text-white mb-4"
            >
              Enjoyed this article?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-gray-400 mb-6"
            >
              Subscribe to our newsletter for more insights delivered to your inbox.
            </motion.p>
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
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
