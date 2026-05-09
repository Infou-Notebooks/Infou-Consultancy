import './CTA.css';

export default function CTA() {
  return (
    <section className="cta section">
      <div className="container">
        <div className="cta-content text-center">
          <h2>Ready to unlock your funding potential?</h2>
          <p className="subtitle mt-lg">Start matching with schemes in minutes.</p>
          
          <div className="cta-actions mt-2xl">
            <button className="btn btn-accent">Get started</button>
            <button className="btn btn-outline">Request a demo</button>
          </div>
        </div>
      </div>
    </section>
  );
}
