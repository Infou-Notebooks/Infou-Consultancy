import { memo } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import './AboutPage.css'

// ============================================
// DATA
// ============================================
const values = [
  { title: 'Precision', description: 'We deliver accurate, actionable insights that businesses can rely on for critical funding decisions.' },
  { title: 'Transparency', description: 'Every recommendation comes with clear reasoning and documented sources for full auditability.' },
  { title: 'Accessibility', description: 'We make complex funding landscapes understandable and navigable for all business sizes.' },
  { title: 'Partnership', description: 'We work alongside our clients as trusted advisors, not just service providers.' },
]

const team = [
  { name: 'Priya Sharma', role: 'Founder & CEO', bio: 'Former policy advisor with 15 years in government funding programs.' },
  { name: 'Rahul Mehta', role: 'Chief Technology Officer', bio: 'Ex-Google engineer specializing in AI and machine learning systems.' },
  { name: 'Ananya Patel', role: 'Head of Advisory', bio: '15+ years in MSME financing and government scheme implementation.' },
  { name: 'Vikram Singh', role: 'Head of Operations', bio: 'Former banker with expertise in credit and regulatory compliance.' },
]

const milestones = [
  { year: '2018', title: 'Founded', description: 'Started with a mission to simplify government funding discovery.' },
  { year: '2020', title: 'AI Platform Launch', description: 'Introduced AI-powered scheme matching technology.' },
  { year: '2022', title: 'Pan-India Coverage', description: 'Expanded to cover 28 states and 130+ schemes.' },
  { year: '2024', title: '500+ Businesses Funded', description: 'Crossed Rs 250 Cr in total funds facilitated.' },
]

const stats = [
  { value: '500+', label: 'Businesses Funded' },
  { value: 'Rs 250Cr+', label: 'Funds Facilitated' },
  { value: '130+', label: 'Schemes Covered' },
  { value: '95%', label: 'Client Satisfaction' },
]

// ============================================
// ICONS
// ============================================
const Icons = {
  Target: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>
    </svg>
  ),
  Eye: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>
    </svg>
  ),
  Heart: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
    </svg>
  ),
  Users: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
  ),
  ArrowRight: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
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
          <a href="/about" className="active">About</a>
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
function AboutPage() {
  const navigate = useNavigate()
  
  return (
    <div className="about-page">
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
              <motion.span className="section-eyebrow" variants={fadeInUp}>About Us</motion.span>
              <motion.h1 className="hero-title" variants={fadeInUp}>
                Empowering Indian businesses
                <br />
                with funding intelligence
              </motion.h1>
              <motion.p className="hero-subtitle" variants={fadeInUp}>
                We bridge the gap between businesses and funding opportunities, 
                making government schemes accessible, understandable, and actionable.
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="stats-section">
          <div className="container">
            <motion.div 
              className="stats-grid"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              {stats.map((stat) => (
                <motion.div key={stat.label} className="stat-item" variants={fadeInUp}>
                  <span className="stat-value">{stat.value}</span>
                  <span className="stat-label">{stat.label}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="mission-section">
          <div className="container">
            <motion.div 
              className="mission-grid"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              <motion.div className="mission-content" variants={fadeInUp}>
                <span className="section-eyebrow">Our Mission</span>
                <h2 className="section-title">
                  Making funding discovery
                  <br />
                  accessible to all
                </h2>
                <p className="mission-text">
                  Infou Consultancy was founded with a clear purpose: to democratize access 
                  to government funding schemes for Indian businesses. We believe that every 
                  entrepreneur, regardless of their resources or connections, deserves 
                  equal opportunity to discover and access funding that can transform their business.
                </p>
                <p className="mission-text">
                  Our AI-powered platform combines deep policy expertise with cutting-edge 
                  technology to deliver personalized funding recommendations with enterprise-grade 
                  compliance and transparency.
                </p>
              </motion.div>
              <motion.div className="mission-visual" variants={fadeInUp}>
                <div className="visual-card">
                  <div className="visual-header">
                    <span className="status-dot" />
                    <span>System Active</span>
                  </div>
                  <div className="visual-content">
                    <Icons.Target />
                    <div className="visual-stat">
                      <span className="visual-value">92%</span>
                      <span className="visual-label">Match Accuracy</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Values Section */}
        <section className="values-section">
          <div className="container">
            <motion.div 
              className="section-header centered"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              <motion.span className="section-eyebrow" variants={fadeInUp}>Our Values</motion.span>
              <motion.h2 className="section-title" variants={fadeInUp}>
                Principles that guide our work
              </motion.h2>
            </motion.div>

            <motion.div 
              className="values-grid"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              {values.map((value) => (
                <motion.div key={value.title} className="value-card" variants={fadeInUp}>
                  <h3 className="value-title">{value.title}</h3>
                  <p className="value-description">{value.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="timeline-section">
          <div className="container">
            <motion.div 
              className="section-header centered"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              <motion.span className="section-eyebrow" variants={fadeInUp}>Our Journey</motion.span>
              <motion.h2 className="section-title" variants={fadeInUp}>
                Milestones along the way
              </motion.h2>
            </motion.div>

            <motion.div 
              className="timeline"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              {milestones.map((milestone, index) => (
                <motion.div key={milestone.year} className="timeline-item" variants={fadeInUp}>
                  <div className="timeline-marker">
                    <span>{index + 1}</span>
                  </div>
                  <div className="timeline-content">
                    <span className="timeline-year">{milestone.year}</span>
                    <h3 className="timeline-title">{milestone.title}</h3>
                    <p className="timeline-description">{milestone.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Team Section */}
        <section className="team-section">
          <div className="container">
            <motion.div 
              className="section-header centered"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              <motion.span className="section-eyebrow" variants={fadeInUp}>Leadership</motion.span>
              <motion.h2 className="section-title" variants={fadeInUp}>
                The team behind the mission
              </motion.h2>
            </motion.div>

            <motion.div 
              className="team-grid"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              {team.map((member) => (
                <motion.div key={member.name} className="team-card" variants={fadeInUp}>
                  <div className="team-avatar">
                    <span>{member.name.split(' ').map(n => n[0]).join('')}</span>
                  </div>
                  <h3 className="team-name">{member.name}</h3>
                  <span className="team-role">{member.role}</span>
                  <p className="team-bio">{member.bio}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="cta-section">
          <div className="container">
            <motion.div 
              className="cta-content"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <span className="section-eyebrow">Join Us</span>
              <h2 className="cta-title">
                Ready to transform your funding journey?
              </h2>
              <p className="cta-text">
                Start your free assessment today and discover schemes tailored to your business.
              </p>
              <div className="cta-actions">
                <button className="btn btn-primary btn-lg" onClick={() => navigate('/login')}>
                  Get Started
                  <Icons.ArrowRight />
                </button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default AboutPage
