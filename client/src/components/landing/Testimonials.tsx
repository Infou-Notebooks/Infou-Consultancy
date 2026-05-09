import { testimonials } from '../../data/testimonials';
import './Testimonials.css';

export default function Testimonials() {
  return (
    <section className="testimonials section">
      <div className="container">
        <div className="section-header text-center">
          <div className="eyebrow">Customer stories</div>
          <h2>Results that scale with you.</h2>
        </div>

        <div className="testimonials-grid mt-2xl">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="card testimonial-card">
              <p className="testimonial-quote">"{testimonial.quote}"</p>
              <div className="testimonial-author mt-lg">
                <div className="author-name">{testimonial.name}</div>
                <div className="author-role">{testimonial.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
