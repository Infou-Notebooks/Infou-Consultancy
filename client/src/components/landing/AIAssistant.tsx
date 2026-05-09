import './AIAssistant.css';

export default function AIAssistant() {
  return (
    <section className="ai-assistant section">
      <div className="container">
        <div className="section-header text-center">
          <div className="eyebrow">Intelligent matching</div>
          <h2>AI that understands your funding needs.</h2>
        </div>

        <div className="ai-grid mt-2xl">
          <div className="chat-container">
            <div className="chat-bubble user">
              <p>We're a 5-person deeptech startup in Bangalore, founded 2 years ago. Looking for R&D grants and early-stage funding.</p>
            </div>
            <div className="chat-bubble ai">
              <p>Based on your profile, I found 12 relevant schemes. Here are the top 3:</p>
              <div className="suggested-schemes mt-md">
                <div className="scheme-item">
                  <span className="scheme-name">DSIR R&D Grant</span>
                  <span className="scheme-amount">₹50L - ₹1Cr</span>
                </div>
                <div className="scheme-item">
                  <span className="scheme-name">Startup India Fund</span>
                  <span className="scheme-amount">₹10L - ₹5Cr</span>
                </div>
                <div className="scheme-item">
                  <span className="scheme-name">Tech Innovation Grant</span>
                  <span className="scheme-amount">₹25L - ₹2Cr</span>
                </div>
              </div>
            </div>
          </div>

          <div className="ai-illustration">
            <div className="illustration-placeholder">
              <div className="placeholder-text">Product Screenshot</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
