import './Hero.css';

export default function Hero() {
  return (
    <section className="hero section">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-left">
            <div className="eyebrow">AI-first funding discovery</div>
            <h1>Scheme matching for Indian startups and MSMEs, built for enterprise teams.</h1>
            <p className="subtitle mt-lg">
              Find grants and lending programs aligned to your profile, compliance, and growth stage in minutes.
            </p>
            
            <div className="hero-actions mt-2xl">
              <button className="btn btn-accent">Get started</button>
              <button className="btn btn-outline">Explore schemes</button>
            </div>

            <p className="proof-line mt-2xl">
              Trusted by policy partners, incubators, and enterprise advisors.
            </p>
          </div>

          <div className="hero-right">
            <div className="card mb-lg">
              <div className="eyebrow">Coverage snapshot</div>
              <div className="metrics-grid">
                <div className="metric">
                  <div className="metric-value">130+</div>
                  <div className="metric-label">Active schemes</div>
                </div>
                <div className="metric">
                  <div className="metric-value">28</div>
                  <div className="metric-label">States mapped</div>
                </div>
                <div className="metric">
                  <div className="metric-value">92%</div>
                  <div className="metric-label">Match accuracy</div>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="eyebrow">Today's AI briefing</div>
              <p className="mt-md">
                New export incentive added for electronics MSMEs. Review now to update your shortlist.
              </p>
              <button className="btn btn-outline mt-lg" style={{ width: '100%' }}>
                View briefing
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
