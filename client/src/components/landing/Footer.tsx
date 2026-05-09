import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-column">
            <div className="footer-brand">
              <div className="brand-mark">IN</div>
              <span>Infou Consultancy</span>
            </div>
            <p className="mt-md">
              AI-powered scheme discovery platform for Indian startups and MSMEs.
            </p>
          </div>

          <div className="footer-column">
            <h4 className="footer-heading">Product</h4>
            <ul className="footer-links">
              <li><a href="#schemes">Scheme directory</a></li>
              <li><a href="#ai">AI assistant</a></li>
              <li><a href="#features">Enterprise features</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4 className="footer-heading">Resources</h4>
            <ul className="footer-links">
              <li><a href="#how-it-works">How it works</a></li>
              <li><a href="#contact">Request demo</a></li>
              <li><a href="#security">Security overview</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4 className="footer-heading">Legal</h4>
            <ul className="footer-links">
              <li><a href="#privacy">Privacy policy</a></li>
              <li><a href="#terms">Terms of service</a></li>
              <li><a href="#compliance">Compliance</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2024 Infou Consultancy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
