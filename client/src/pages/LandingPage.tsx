import { memo, useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './LandingPage.css'
import { schemeCategories } from '../data/schemes'
import { features } from '../data/features'
import { howItWorks } from '../data/howItWorks'
import { testimonials } from '../data/testimonials'

// Header Component
const Header = memo(() => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [showSchemesPreview, setShowSchemesPreview] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const previewTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }

  return (
    <header className={`site-header ${isScrolled ? 'header-scrolled' : ''}`}>
      <div className="container header-inner">
        <div className="brand">
          <span className="brand-mark">IN</span>
          <span className="brand-name">Infou Consultancy</span>
        </div>
        <nav className={`nav ${isMobileMenuOpen ? 'nav-open' : ''}`}>
          <div
            className="nav-item-with-preview"
            onMouseEnter={() => {
              if (previewTimeoutRef.current) clearTimeout(previewTimeoutRef.current)
              setShowSchemesPreview(true)
            }}
            onMouseLeave={() => {
              previewTimeoutRef.current = setTimeout(() => {
                setShowSchemesPreview(false)
              }, 300)
            }}
          >
            <a href="#schemes" onClick={closeMobileMenu}>
              Schemes
            </a>
            {showSchemesPreview && (
              <div className="schemes-preview">
                {schemeCategories.map((scheme) => (
                  <a
                    key={scheme.id}
                    href="#schemes"
                    className="preview-item"
                    onClick={closeMobileMenu}
                  >
                    <div className="preview-title">{scheme.title}</div>
                    <div className="preview-amount">{scheme.amount}</div>
                  </a>
                ))}
              </div>
            )}
          </div>
          <a href="#how" onClick={closeMobileMenu}>
            How it works
          </a>
          <a href="#features" onClick={closeMobileMenu}>
            Features
          </a>
          <a href="#contact" onClick={closeMobileMenu}>
            Contact
          </a>
        </nav>
        <div className="header-actions">
          <button className="btn btn-outline" type="button">
            Request demo
          </button>
          <button className="btn btn-primary" type="button" onClick={() => navigate('/login')}>
            Get started
          </button>
        </div>
        <button
          className={`hamburger ${isMobileMenuOpen ? 'hamburger-open' : ''}`}
          type="button"
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
          aria-expanded={isMobileMenuOpen}
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>
      </div>
    </header>
  )
})

Header.displayName = 'Header'

// Hero Component
const Hero = memo(() => {
  const navigate = useNavigate()
  
  return (
    <section className="section hero" id="top">
      <div className="container hero-grid">
        <div className="hero-copy">
          {/* <p className="eyebrow">AI-first funding discovery</p> */}
          <h1>
            Scheme matching for Indian startups and MSMEs, built for enterprise
            teams.
          </h1>
          <p className="hero-subtitle">
            Find grants and lending programs aligned to your profile, compliance,
            and growth stage in minutes.
          </p>
          <div className="hero-actions">
            <button className="btn btn-primary" type="button" onClick={() => navigate('/login')}>
              Get started
            </button>
            <button className="btn btn-outline" type="button">
              Explore schemes
            </button>
          </div>
          <p className="hero-proof">
            Trusted by policy partners, incubators, and enterprise advisors.
          </p>
        </div>
        <div className="hero-panel">
          <div className="panel-card">
            <p className="panel-title">Coverage snapshot</p>
            <div className="panel-grid">
              <div>
                <p className="panel-value">130+</p>
                <p className="panel-label">Active schemes</p>
              </div>
              <div>
                <p className="panel-value">28</p>
                <p className="panel-label">States mapped</p>
              </div>
              <div>
                <p className="panel-value">92%</p>
                <p className="panel-label">Match accuracy</p>
              </div>
            </div>
        </div>
        <div className="panel-card panel-card-secondary">
          <p className="panel-title">Today's AI briefing</p>
          <p className="panel-text">
            New export incentive added for electronics MSMEs. Review now to
            update your shortlist.
          </p>
          <button className="btn btn-outline" type="button">
            View briefing
          </button>
        </div>
      </div>
    </div>
  </section>
  )
})

Hero.displayName = 'Hero'

// Schemes Component
const Schemes = memo(() => (
  <section className="section schemes" id="schemes">
    <div className="container">
      <div className="section-head">
        <p className="eyebrow">Scheme directory</p>
        <h2>Explore funding options by category.</h2>
        <p className="section-subtitle">
          Comprehensive coverage across public grants and private lending
          programs.
        </p>
      </div>
      <div className="scheme-grid">
        {schemeCategories.map((item) => (
          <div key={item.id} className="card scheme-card">
            <p className="card-title">{item.title}</p>
            <p className="card-amount">{item.amount}</p>
            <p className="card-text">{item.eligibility}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
))

Schemes.displayName = 'Schemes'

// HowItWorks Component
const HowItWorksSection = memo(() => (
  <section className="section how" id="how">
    <div className="container">
      <div className="section-head">
        <p className="eyebrow">How it works</p>
        <h2>From profile to shortlist in three steps.</h2>
      </div>
      <div className="step-grid">
        {howItWorks.map((step, index) => (
          <div key={step.id} className="card step-card">
            <p className="step-index">0{index + 1}</p>
            <p className="card-title">{step.title}</p>
            <p className="card-text">{step.text}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
))

HowItWorksSection.displayName = 'HowItWorks'

// AI Component
const AI = memo(() => (
  <section className="section ai-section" id="ai">
    <div className="container ai-grid">
      <div className="ai-copy">
        <p className="eyebrow">AI recommendation engine</p>
        <h2>Personalized guidance with explainable matches.</h2>
        <p className="section-subtitle">
          The assistant interprets eligibility rules and keeps a full audit
          trail for enterprise workflows.
        </p>
        <ul className="ai-list">
          <li>Multi-turn conversations capture intent.</li>
          <li>Suggested schemes ranked by match score.</li>
          <li>Eligibility gaps and next actions flagged clearly.</li>
        </ul>
        <button className="btn btn-primary" type="button">
          Talk to the AI
        </button>
      </div>
      <div className="chat-preview">
        <div className="chat-card">
          <div className="chat-line chat-ai">
            We recommend the Export Incentive 2024 scheme based on your IEC
            status and invoices.
          </div>
          <div className="chat-line chat-user">What documents are required?</div>
          <div className="chat-line chat-ai">
            Upload your GST returns, IEC certificate, and shipment proofs. We
            will generate a checklist.
          </div>
        </div>
        <div className="suggested">
          <p className="suggested-title">Suggested schemes</p>
          <div className="suggested-item">
            Export Incentive 2024
            <span>Match 92%</span>
          </div>
          <div className="suggested-item">
            MSME Credit Line Plus
            <span>Match 88%</span>
          </div>
          <div className="suggested-item">
            State Logistics Support
            <span>Match 82%</span>
          </div>
        </div>
      </div>
    </div>
  </section>
))

AI.displayName = 'AI'

// Features Component
const FeaturesSection = memo(() => (
  <section className="section features" id="features">
    <div className="container">
      <div className="section-head">
        <p className="eyebrow">Enterprise capabilities</p>
        <h2>Built for compliance-led teams and advisors.</h2>
      </div>
      <div className="feature-grid">
        {features.map((feature) => (
          <div key={feature.id} className="card feature-card">
            <p className="card-title">{feature.title}</p>
            <p className="card-text">{feature.text}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
))

FeaturesSection.displayName = 'Features'

// Testimonials Component
const TestimonialsSection = memo(() => (
  <section className="section testimonials">
    <div className="container">
      <div className="section-head">
        <p className="eyebrow">Customer stories</p>
        <h2>Results that scale with you.</h2>
      </div>
      <div className="testimonial-grid">
        {testimonials.map((item) => (
          <div key={item.id} className="card testimonial-card">
            <p className="testimonial-quote">"{item.quote}"</p>
            <p className="testimonial-name">{item.name}</p>
            <p className="testimonial-role">{item.role}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
))

TestimonialsSection.displayName = 'Testimonials'

// CTA Component
const CTA = memo(() => {
  const navigate = useNavigate()
  
  return (
    <section className="section cta" id="contact">
      <div className="container cta-band">
        <div>
          <p className="eyebrow">Ready to begin</p>
          <h2>Unlock the right funding path for every portfolio company.</h2>
        </div>
        <div className="cta-actions">
          <button className="btn btn-primary" type="button" onClick={() => navigate('/login')}>
            Get started
          </button>
          <button className="btn btn-outline" type="button">
            Explore schemes
          </button>
        </div>
      </div>
    </section>
  )
})

CTA.displayName = 'CTA'

// Footer Component
const Footer = memo(() => (
  <footer className="site-footer">
    <div className="container footer-grid">
      <div>
        <p className="footer-title">Infou Consultancy</p>
        <p className="footer-text">
          Funding intelligence for Indian startups and MSMEs.
        </p>
      </div>
      <div>
        <p className="footer-title">Product</p>
        <a href="#schemes">Scheme directory</a>
        <a href="#ai">AI assistant</a>
        <a href="#features">Enterprise features</a>
      </div>
      <div>
        <p className="footer-title">Resources</p>
        <a href="#how">How it works</a>
        <a href="#contact">Request a demo</a>
        <a href="#">Security overview</a>
      </div>
      <div>
        <p className="footer-title">Legal</p>
        <a href="#">Privacy</a>
        <a href="#">Terms</a>
        <a href="#">Compliance</a>
      </div>
    </div>
    <div className="container footer-bottom">
      <p>2026 Infou Consultancy. All rights reserved.</p>
    </div>
  </footer>
))

Footer.displayName = 'Footer'

// ChatModal Component
interface ChatMessage {
  type: 'user' | 'assistant'
  content: string
  sources?: string[]
}

interface ChatModalProps {
  isOpen: boolean
  onClose: () => void
}

const ChatModal = memo(({ isOpen, onClose }: ChatModalProps) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      type: 'assistant',
      content:
        "Hi! I'm here to help you find information about government schemes. What would you like to know?",
    },
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  if (!isOpen) return null

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    const userMessage = input.trim()
    setInput('')
    setMessages((prev) => [...prev, { type: 'user', content: userMessage }])
    setIsLoading(true)

    try {
      const response = await fetch('http://127.0.0.1:8000/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query: userMessage }),
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()
      
      setMessages((prev) => [
        ...prev,
        {
          type: 'assistant',
          content: data.answer || 'I could not find an answer to your question.',
          sources: data.referenced_sources || [],
        },
      ])
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          type: 'assistant',
          content: 'Sorry, I encountered an error connecting to the AI service. Please ensure the AI server is running.',
        },
      ])
      console.error('Chat error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="chat-modal-overlay">
      <div className="chat-modal">
        <div className="chat-modal-header">
          <h2>Scheme Assistant</h2>
          <button
            className="chat-modal-close"
            onClick={onClose}
            type="button"
            aria-label="Close chat"
          >
            ✕
          </button>
        </div>
        <div className="chat-messages">
          {messages.map((msg, idx) => (
            <div key={idx} className={`chat-message chat-message-${msg.type}`}>
              <div className="chat-message-content">{msg.content}</div>
              {msg.sources && msg.sources.length > 0 && (
                <div className="chat-sources">
                  <small>Sources: {msg.sources.join(', ')}</small>
                </div>
              )}
            </div>
          ))}
          {isLoading && (
            <div className="chat-message chat-message-assistant">
              <div className="chat-message-content">
                <span className="chat-loading">Thinking...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
        <form onSubmit={handleSubmit} className="chat-form">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about schemes..."
            disabled={isLoading}
            className="chat-input"
          />
          <button type="submit" disabled={isLoading} className="chat-submit">
            Send
          </button>
        </form>
      </div>
    </div>
  )
})

ChatModal.displayName = 'ChatModal'

// FloatingAIBot Component
const FloatingAIBot = memo(() => {
  const [isChatOpen, setIsChatOpen] = useState(false)

  return (
    <>
      <button
        className="floating-ai-bot"
        type="button"
        aria-label="Open AI Assistant"
        title="Talk to the AI"
        onClick={() => setIsChatOpen(true)}
      >
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Robot head */}
          <rect
            x="4"
            y="6"
            width="16"
            height="12"
            rx="2"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          {/* Left eye */}
          <circle cx="9" cy="10" r="1.5" />
          {/* Right eye */}
          <circle cx="15" cy="10" r="1.5" />
          {/* Mouth */}
          <path
            d="M 9 13 Q 12 14 15 13"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="none"
            strokeLinecap="round"
          />
          {/* Left antenna */}
          <line
            x1="7"
            y1="5"
            x2="7"
            y2="2"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="7" cy="1.5" r="0.75" fill="currentColor" />
          {/* Right antenna */}
          <line
            x1="17"
            y1="5"
            x2="17"
            y2="2"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="17" cy="1.5" r="0.75" fill="currentColor" />
          {/* Body */}
          <rect
            x="7"
            y="18"
            width="10"
            height="4"
            rx="1"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      </button>
      <ChatModal isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </>
  )
})

FloatingAIBot.displayName = 'FloatingAIBot'

// Main LandingPage Component
function LandingPage() {
  return (
    <div className="page">
      <Header />
      <main>
        <Hero />
        <Schemes />
        <HowItWorksSection />
        <AI />
        <FeaturesSection />
        <TestimonialsSection />
        <CTA />
      </main>
      <Footer />
      <FloatingAIBot />
    </div>
  )
}

export default LandingPage
