import { schemeCategories } from '../../data/schemes';
import './Schemes.css';

export default function Schemes() {
  return (
    <section id="schemes" className="schemes section">
      <div className="container">
        <div className="section-header text-center">
          <div className="eyebrow">Scheme directory</div>
          <h2>Explore funding options by category.</h2>
          <p className="section-subtitle mt-md">
            Comprehensive coverage across public grants and private lending programs.
          </p>
        </div>

        <div className="grid grid-4 mt-2xl">
          {schemeCategories.map((scheme) => (
            <div key={scheme.id} className="card scheme-card">
              <h3>{scheme.title}</h3>
              <p className="scheme-range mt-md">{scheme.amount}</p>
              <p className="scheme-eligibility mt-md">{scheme.eligibility}</p>
              <button className="link-button mt-md" type="button">
                View schemes
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
