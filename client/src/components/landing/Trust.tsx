import { trustLogos } from '../../data/trust';
import './Trust.css';

export default function Trust() {
  return (
    <section className="trust section">
      <div className="container">
        <p className="trust-label">Working with leading ecosystem partners</p>
        <div className="trust-logos">
          {trustLogos.map((logo) => (
            <span key={logo} className="trust-logo">
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
