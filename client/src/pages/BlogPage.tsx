import { memo, useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import './BlogPage.css'

// ============================================
// DATA
// ============================================
const categories = ['All', 'Policy Updates', 'Guides', 'Analysis', 'Case Studies']

const posts = [
  {
    id: 1,
    title: 'New Export Incentives for Electronics MSMEs in 2024',
    excerpt: 'A comprehensive guide to the latest export incentive schemes and how to maximize your benefits under the new policy framework.',
    category: 'Policy Updates',
    date: 'Jan 15, 2024',
    readTime: '5 min',
    featured: true
  },
  {
    id: 2,
    title: 'How to Prepare Your Startup for Government Grants',
    excerpt: 'Essential documentation and strategies to improve your grant application success rate.',
    category: 'Guides',
    date: 'Jan 10, 2024',
    readTime: '7 min',
    featured: false
  },
  {
    id: 3,
    title: 'Understanding the PLI Scheme for Manufacturing',
    excerpt: 'Breaking down the Production Linked Incentive scheme and eligibility requirements for manufacturing businesses.',
    category: 'Analysis',
    date: 'Jan 5, 2024',
    readTime: '6 min',
    featured: false
  },
  {
    id: 4,
    title: 'Case Study: How TechFlow Secured Rs 2 Cr in Funding',
    excerpt: 'A detailed look at how one startup navigated multiple schemes to secure significant funding for expansion.',
    category: 'Case Studies',
    date: 'Dec 28, 2023',
    readTime: '8 min',
    featured: false
  },
  {
    id: 5,
    title: 'MSME Registration: A Step-by-Step Guide',
    excerpt: 'Everything you need to know about MSME registration and its benefits for accessing government schemes.',
    category: 'Guides',
    date: 'Dec 20, 2023',
    readTime: '4 min',
    featured: false
  },
  {
    id: 6,
    title: 'State-Level Schemes You Should Know About',
    excerpt: 'A roundup of lesser-known state government schemes that can provide significant funding opportunities.',
    category: 'Policy Updates',
    date: 'Dec 15, 2023',
    readTime: '6 min',
    featured: false
  },
]

// ============================================
// ICONS
// ============================================
const Icons = {
  Calendar: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/>
    </svg>
  ),
  Clock: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
    </svg>
  ),
  ArrowRight: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M12 5l7 7-7 7"/>
    </svg>
  ),
}

// ============================================
// ANIMATION VARIANTS
// ============================================
const fadeInUp = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const } }
}

const stagger = {
  visible: { transition: { staggerChildren: 0.08 } }
}

// ============================================
// COMPONENTS
// ============================================

const Header = memo(() => {
  const navigate = useNavigate()
  
  return (
    <header className="site-header">
      <div className="header-container">
        <a href="/" className="brand">
          <span className="brand-mark">IN</span>
          <span className="brand-name">Infou Consultancy</span>
        </a>
        <nav className="nav">
          <a href="/#how-it-works">How It Works</a>
          <a href="/services">Services</a>
          <a href="/about">About</a>
          <a href="/blog" className="active">Blog</a>
        </nav>
        <div className="header-actions">
          <button className="btn btn-ghost" onClick={() => navigate('/login')}>Log in</button>
          <button className="btn btn-primary" onClick={() => navigate('/login')}>Get Started</button>
        </div>
      </div>
    </header>
  )
})

Header.displayName = 'Header'

const Footer = memo(() => (
  <footer className="site-footer">
    <div className="container">
      <div className="footer-grid">
        <div className="footer-brand">
          <a href="/" className="brand">
            <span className="brand-mark">IN</span>
            <span className="brand-name">Infou Consultancy</span>
          </a>
          <p className="footer-tagline">Funding intelligence for Indian startups and MSMEs.</p>
        </div>
        <div className="footer-links">
          <h4>Product</h4>
          <a href="/#how-it-works">How It Works</a>
          <a href="/services">Services</a>
          <a href="/login">Get Started</a>
        </div>
        <div className="footer-links">
          <h4>Company</h4>
          <a href="/about">About Us</a>
          <a href="/blog">Blog</a>
          <a href="/contact">Contact</a>
        </div>
        <div className="footer-links">
          <h4>Legal</h4>
          <a href="/privacy">Privacy Policy</a>
          <a href="/terms">Terms of Service</a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>2024 Infou Consultancy. All rights reserved.</p>
      </div>
    </div>
  </footer>
))

Footer.displayName = 'Footer'

// ============================================
// MAIN PAGE
// ============================================
function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  
  const filteredPosts = selectedCategory === 'All' 
    ? posts 
    : posts.filter(post => post.category === selectedCategory)

  return (
    <div className="blog-page">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="hero-section">
          <div className="container">
            <motion.div 
              className="hero-content"
              initial="hidden"
              animate="visible"
              variants={stagger}
            >
              <motion.span className="section-eyebrow" variants={fadeInUp}>Blog</motion.span>
              <motion.h1 className="hero-title" variants={fadeInUp}>
                Insights and updates
                <br />
                for your funding journey
              </motion.h1>
              <motion.p className="hero-subtitle" variants={fadeInUp}>
                Policy changes, guides, and analysis to help you navigate 
                the government funding landscape.
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* Posts Section */}
        <section className="posts-section">
          <div className="container">
            {/* Category Filter */}
            <motion.div 
              className="category-filter"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              {categories.map((category) => (
                <button
                  key={category}
                  className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </motion.div>

            {/* Posts Grid */}
            <motion.div 
              className="posts-grid"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              {filteredPosts.map((post) => (
                <motion.article 
                  key={post.id} 
                  className={`post-card ${post.featured ? 'featured' : ''}`}
                  variants={fadeInUp}
                >
                  {post.featured && <span className="featured-badge">Featured</span>}
                  <span className="post-category">{post.category}</span>
                  <h3 className="post-title">{post.title}</h3>
                  <p className="post-excerpt">{post.excerpt}</p>
                  <div className="post-meta">
                    <span><Icons.Calendar /> {post.date}</span>
                    <span><Icons.Clock /> {post.readTime}</span>
                  </div>
                  <a href="#" className="post-link">
                    Read Article <Icons.ArrowRight />
                  </a>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="newsletter-section">
          <div className="container">
            <motion.div 
              className="newsletter-content"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <span className="section-eyebrow">Newsletter</span>
              <h2 className="newsletter-title">
                Stay updated on funding opportunities
              </h2>
              <p className="newsletter-text">
                Get weekly insights on new schemes, policy changes, and application deadlines.
              </p>
              <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="newsletter-input"
                />
                <button type="submit" className="btn btn-primary">
                  Subscribe
                </button>
              </form>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default BlogPage
