import { features } from '../../data/features';
import './Features.css';

export default function Features() {
  return (
    <section id="features" className="features section">
      <div className="container">
        <div className="section-header text-center">
          <div className="eyebrow">Enterprise capabilities</div>
          <h2>Built for compliance-led teams and advisors.</h2>
        </div>

        <div className="grid grid-4 mt-2xl">
          {features.map((feature) => (
            <div key={feature.id} className="card feature-card">
              <h3>{feature.title}</h3>
              <p className="mt-md">{feature.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
