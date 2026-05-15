import { memo } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import './ServicesPage.css'

// ============================================
// DATA
// ============================================
const services = [
  {
    id: 'scheme-discovery',
    title: 'Scheme Discovery',
    description: 'Expert-led matching to find the perfect funding opportunities for your business across 130+ government and private schemes.',
    features: ['Comprehensive scheme database', 'Personalized recommendations', 'Real-time eligibility assessment', 'Detailed scheme analysis']
  },
  {
    id: 'eligibility-analysis',
    title: 'Eligibility Analysis',
    description: 'Deep compliance checks with precision matching based on your unique business profile, sector, and growth stage.',
    features: ['Multi-parameter analysis', 'Compliance verification', 'Gap identification', 'Actionable insights']
  },
  {
    id: 'document-preparation',
    title: 'Document Preparation',
    description: 'Professional assistance with documentation and templates for hassle-free application submissions.',
    features: ['Smart document checklists', 'Template library', 'Version control', 'Deadline tracking']
  },
  {
    id: 'expert-advisory',
    title: 'Expert Advisory',
    description: 'Connect with seasoned consultants for personalized guidance on complex funding schemes and applications.',
    features: ['1-on-1 consultations', 'Industry experts', 'Strategic planning', 'Ongoing support']
  },
  {
    id: 'compliance-tracking',
    title: 'Compliance Tracking',
    description: 'Enterprise-grade audit trails and scheme criteria monitoring for regulatory adherence.',
    features: ['Audit logging', 'Regulatory updates', 'Compliance reports', 'Risk assessment']
  },
  {
    id: 'application-support',
    title: 'Application Support',
    description: 'End-to-end assistance from scheme discovery to successful fund disbursement with dedicated support.',
    features: ['Application review', 'Follow-up management', 'Status tracking', 'Success optimization']
  },
]

// ============================================
// ICONS
// ============================================
const Icons = {
  Search: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
    </svg>
  ),
  Target: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>
    </svg>
  ),
  FileText: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>
    </svg>
  ),
  Users: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
  ),
  Shield: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    </svg>
  ),
  CheckCircle: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
    </svg>
  ),
  ArrowRight: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M12 5l7 7-7 7"/>
    </svg>
  ),
}

const serviceIcons: Record<string, React.FC> = {
  'scheme-discovery': Icons.Search,
  'eligibility-analysis': Icons.Target,
  'document-preparation': Icons.FileText,
  'expert-advisory': Icons.Users,
  'compliance-tracking': Icons.Shield,
  'application-support': Icons.CheckCircle,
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
          <a href="/services" className="active">Services</a>
          <a href="/about">About</a>
          <a href="/blog">Blog</a>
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

const ServicesGrid = memo(() => (
  <motion.div 
    className="services-grid"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    variants={stagger}
  >
    {services.map((service) => {
      const IconComponent = serviceIcons[service.id] || Icons.CheckCircle
      return (
        <motion.div key={service.id} className="service-card" variants={fadeInUp}>
          <div className="service-icon">
            <IconComponent />
          </div>
          <h3 className="service-title">{service.title}</h3>
          <p className="service-description">{service.description}</p>
          <ul className="service-features">
            {service.features.map((feature) => (
              <li key={feature}>
                <Icons.CheckCircle />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      )
    })}
  </motion.div>
))

ServicesGrid.displayName = 'ServicesGrid'

const CTASection = memo(() => {
  const navigate = useNavigate()
  
  return (
    <motion.div 
      className="cta-section"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeInUp}
    >
      <div className="cta-content">
        <span className="section-eyebrow">Get Started</span>
        <h2 className="cta-title">Ready to find your funding?</h2>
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
      </div>
    </motion.div>
  )
})

CTASection.displayName = 'CTASection'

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
function ServicesPage() {
  return (
    <div className="services-page">
      <Header />
      <main>
        <section className="hero-section">
          <div className="container">
            <motion.div 
              className="section-header centered"
              initial="hidden"
              animate="visible"
              variants={stagger}
            >
              <motion.span className="section-eyebrow" variants={fadeInUp}>Our Services</motion.span>
              <motion.h1 className="hero-title" variants={fadeInUp}>
                Comprehensive funding support
                <br />
                for every business stage
              </motion.h1>
              <motion.p className="hero-subtitle" variants={fadeInUp}>
                From discovery to disbursement, we provide end-to-end assistance 
                tailored to your unique funding journey.
              </motion.p>
            </motion.div>
          </div>
        </section>

        <section className="services-section">
          <div className="container">
            <ServicesGrid />
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </div>
  )
}

export default ServicesPage
