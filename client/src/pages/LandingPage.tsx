import { memo, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { api } from '../lib/api'
import './LandingPage.css'

// ============================================
// DATA
// ============================================
const schemeCategories = [
  { id: 'msme-credit', title: 'MSME Credit', amount: 'Up to Rs 50L', eligibility: 'Registered MSMEs with 2+ years filings' },
  { id: 'innovation-grants', title: 'Innovation Grants', amount: 'Rs 25L to Rs 2Cr', eligibility: 'Tech-enabled products with IP potential' },
  { id: 'export-boost', title: 'Export Incentives', amount: 'Up to Rs 1Cr', eligibility: 'Businesses with active IEC and invoices' },
  { id: 'women-led', title: 'Women-Led Funding', amount: 'Up to Rs 75L', eligibility: '51% women ownership or leadership' },
  { id: 'green-growth', title: 'Green Growth', amount: 'Up to Rs 3Cr', eligibility: 'Clean energy, circular economy, or ESG focus' },
  { id: 'agri-tech', title: 'Agri-Tech Support', amount: 'Up to Rs 1.5Cr', eligibility: 'Agriculture value chain innovation' },
  { id: 'manufacturing', title: 'Manufacturing Upgrade', amount: 'Up to Rs 5Cr', eligibility: 'Capex and productivity improvement projects' },
  { id: 'research-dev', title: 'Research and R&D', amount: 'Up to Rs 2.5Cr', eligibility: 'Academic or industry R&D partnerships' },
]

const howItWorks = [
  { id: 'profile', title: 'Share your profile', text: 'Capture sector, size, location, and intent in 2 minutes.' },
  { id: 'match', title: 'Expert analysis', text: 'Our consultants review your profile against 130+ schemes.' },
  { id: 'apply', title: 'Apply with confidence', text: 'Get document checklists and submission-ready guidance.' },
]

const stats = [
  { value: '130+', label: 'Active Schemes' },
  { value: '28', label: 'States Mapped' },
  { value: '92%', label: 'Match Accuracy' },
  { value: '500+', label: 'Businesses Helped' },
]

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
// ICONS (Custom SVG - Phosphor-style bold weight)
// ============================================
const Icons = {
  Search: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
    </svg>
  ),
  ArrowRight: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M12 5l7 7-7 7"/>
    </svg>
  ),
  Menu: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/>
    </svg>
  ),
  Close: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 6 6 18M6 6l12 12"/>
    </svg>
  ),
  Check: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  ),
  Building: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M8 10h.01M16 10h.01M12 10h.01M8 14h.01M16 14h.01M12 14h.01"/>
    </svg>
  ),
  Sparkle: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M5.6 18.4 18.4 5.6"/>
    </svg>
  ),
  Globe: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/><path d="M2 12h20"/>
    </svg>
  ),
  Users: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
  ),
  Target: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>
    </svg>
  ),
  Zap: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
    </svg>
  ),
  Shield: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    </svg>
  ),
  FileText: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/>
    </svg>
  ),
  MessageSquare: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
    </svg>
  ),
}

const schemeIcons: Record<string, React.FC> = {
  'msme-credit': Icons.Building,
  'innovation-grants': Icons.Sparkle,
  'export-boost': Icons.Globe,
  'women-led': Icons.Users,
  'green-growth': Icons.Target,
  'agri-tech': Icons.Zap,
  'manufacturing': Icons.Shield,
  'research-dev': Icons.FileText,
}

// ============================================
// COMPONENTS
// ============================================

// Header Component
const Header = memo(() => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Services', href: '/services' },
    { label: 'About', href: '/about' },
    { label: 'Blog', href: '/blog' },
  ]

  return (
    <header className={`site-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        <a href="/" className="brand">
          <span className="brand-mark">IN</span>
          <span className="brand-name">Infou Consultancy</span>
        </a>

        <nav className={`nav ${isMobileMenuOpen ? 'nav-open' : ''}`}>
          {navLinks.map((link) => (
            link.href.startsWith('/') ? (
              <a key={link.href} href={link.href} onClick={() => setIsMobileMenuOpen(false)}>
                {link.label}
              </a>
            ) : (
              <a key={link.href} href={link.href} onClick={() => setIsMobileMenuOpen(false)}>
                {link.label}
              </a>
            )
          ))}
        </nav>

        <div className="header-actions">
          <button className="btn btn-ghost" onClick={() => navigate('/login')}>
            Log in
          </button>
          <button className="btn btn-primary" onClick={() => navigate('/login')}>
            Get Started
          </button>
        </div>

        <button 
          className="mobile-menu-btn"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <Icons.Close /> : <Icons.Menu />}
        </button>
      </div>
    </header>
  )
})

Header.displayName = 'Header'

// Hero Section with Fund Finder
const HeroSection = memo(() => {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')

  const filteredSchemes = schemeCategories.filter(scheme => 
    searchQuery === '' || scheme.title.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <section className="hero-section">
      <div className="hero-bg-texture" />
      
      <div className="container">
        <motion.div 
          className="hero-center"
          initial="hidden"
          animate="visible"
          variants={stagger}
        >
          <motion.div className="hero-copy hero-copy-center" variants={fadeInUp}>
            {/* <span className="hero-eyebrow">Funding Discovery Platform</span> */}
            <h1 className="hero-title">
              Find the right funding
              <br />
              for your business
            </h1>
            <p className="hero-subtitle">
              Expert-guided scheme matching for Indian startups and MSMEs. 
              Discover grants, loans, and incentives tailored to your profile.
            </p>
          </motion.div>

          <motion.div className="hero-finder" variants={fadeInUp}>
            <div className="hero-composer" role="search">
              <div className="composer-inputRow">
                <span className="composer-icon" aria-hidden="true"><Icons.Search /></span>
                <input
                  type="text"
                  placeholder="Describe your business or search schemes…"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="composer-input"
                />
                <button className="composer-action" onClick={() => navigate('/login')} aria-label="Find schemes">
                  <span>Find schemes</span>
                  <Icons.ArrowRight />
                </button>
              </div>

              <div className="composer-suggestions" aria-label="Suggestions">
                {['MSME credit', 'Innovation grants', 'Export incentives', 'Women-led funding', 'Green growth'].map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    className="composer-pill"
                    onClick={() => setSearchQuery(tag)}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            {searchQuery.trim() !== '' && (
              <div className="composer-results" aria-label="Top matches">
                {filteredSchemes.slice(0, 4).map((scheme) => {
                  const IconComponent = schemeIcons[scheme.id] || Icons.FileText
                  return (
                    <div key={scheme.id} className="scheme-item">
                      <div className="scheme-icon">
                        <IconComponent />
                      </div>
                      <div className="scheme-content">
                        <span className="scheme-name">{scheme.title}</span>
                        <span className="scheme-amount">{scheme.amount}</span>
                      </div>
                      <span className="scheme-arrow"><Icons.ArrowRight /></span>
                    </div>
                  )
                })}
              </div>
            )}

            <div className="hero-stats hero-stats-center" aria-label="Platform stats">
              {stats.map((stat) => (
                <div key={stat.label} className="stat-item">
                  <span className="stat-value">{stat.value}</span>
                  <span className="stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
})

HeroSection.displayName = 'HeroSection'

// How It Works Section
const HowItWorksSection = memo(() => (
  <section className="how-section" id="how-it-works">
    <div className="container">
      <motion.div 
        className="section-header"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={stagger}
      >
        <motion.span className="section-eyebrow" variants={fadeInUp}>How It Works</motion.span>
        <motion.h2 className="section-title" variants={fadeInUp}>
          From profile to funding
          <br />
          in three steps
        </motion.h2>
      </motion.div>

      <motion.div 
        className="steps-grid"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={stagger}
      >
        {howItWorks.map((step, index) => (
          <motion.div key={step.id} className="step-card" variants={fadeInUp}>
            <div className="step-number">
              <span>0{index + 1}</span>
            </div>
            <h3 className="step-title">{step.title}</h3>
            <p className="step-text">{step.text}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
))

HowItWorksSection.displayName = 'HowItWorksSection'

// CTA Section
const CTASection = memo(() => {
  const navigate = useNavigate()
  
  return (
    <section className="cta-section">
      <div className="container">
        <motion.div 
          className="cta-content"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <span className="section-eyebrow">Get Started</span>
          <h2 className="cta-title">
            Ready to find your funding?
          </h2>
          <p className="cta-text">
            Connect with our experts and discover the best schemes for your business.
          </p>
          <div className="cta-actions">
            <button className="btn btn-primary btn-lg" onClick={() => navigate('/login')}>
              Start Free Assessment
              <Icons.ArrowRight />
            </button>
            <button className="btn btn-outline btn-lg" onClick={() => navigate('/contact')}>
              Talk to Expert
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
})

CTASection.displayName = 'CTASection'

// Footer
const Footer = memo(() => (
  <footer className="site-footer">
    <div className="container">
      <div className="footer-grid">
        <div className="footer-brand">
          <a href="/" className="brand">
            <span className="brand-mark">IN</span>
            <span className="brand-name">Infou Consultancy</span>
          </a>
          <p className="footer-tagline">
            Funding intelligence for Indian startups and MSMEs.
          </p>
        </div>

        <div className="footer-links">
          <h4>Product</h4>
          <a href="#how-it-works">How It Works</a>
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

// Contact Modal
interface ContactModalProps {
  isOpen: boolean
  onClose: () => void
}

const ContactModal = memo(({ isOpen, onClose }: ContactModalProps) => {
  const emptyForm = {
    name: '',
    email: '',
    message: '',
  }

  const [formData, setFormData] = useState({
    ...emptyForm,
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null)

  useEffect(() => {
    if (!isOpen) {
      setFormData(emptyForm)
      setIsSubmitting(false)
      setFeedback(null)
    }
  }, [isOpen])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (isSubmitting) return

    setIsSubmitting(true)
    setFeedback(null)

    try {
      await api.post('/contact-messages', {
        ...formData,
        sourcePage: window.location.pathname,
      })

      setFeedback({
        type: 'success',
        message: 'Thanks. Your message has been sent and we will get back to you shortly.',
      })
      setFormData(emptyForm)
    } catch (error) {
      const apiError = error as { response?: { data?: { error?: string } } }
      setFeedback({
        type: 'error',
        message: apiError.response?.data?.error || 'We could not send your message. Please try again.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!isOpen) return null

  return (
    <AnimatePresence>
      <motion.div 
        className="chat-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div 
          className="contact-modal"
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.98 }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="chat-header">
            <div className="chat-title">
              <Icons.Users />
              <span>Contact Us</span>
            </div>
            <button className="chat-close" onClick={onClose}>
              <Icons.Close />
            </button>
          </div>

          {feedback && (
            <div className={`contact-feedback ${feedback.type}`} role="status" aria-live="polite">
              {feedback.message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group">
              <label>Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Your name"
                required
              />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="your@email.com"
                required
              />
            </div>
            <div className="form-group">
              <label>Message</label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="How can we help you?"
                rows={4}
                required
              />
            </div>
            <button type="submit" className="btn btn-primary btn-full" disabled={isSubmitting}>
              {isSubmitting ? 'Sending...' : 'Send Message'}
              <Icons.ArrowRight />
            </button>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
})

ContactModal.displayName = 'ContactModal'

// Floating Contact Button
const FloatingContactButton = memo(() => {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <>
      <motion.button
        className="floating-ai-btn"
        onClick={() => setIsModalOpen(true)}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: 'spring', stiffness: 200 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Icons.MessageSquare />
      </motion.button>
      <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  )
})

FloatingContactButton.displayName = 'FloatingContactButton'

// ============================================
// MAIN LANDING PAGE
// ============================================
function LandingPage() {
  return (
    <div className="landing-page">
      <Header />
      <main>
        <HeroSection />
        <HowItWorksSection />
        <CTASection />
      </main>
      <Footer />
      <FloatingContactButton />
    </div>
  )
}

export default LandingPage
