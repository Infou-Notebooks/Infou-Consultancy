import './HowItWorks.css';

export default function HowItWorks() {
  const steps = [
    {
      number: 1,
      title: "Share your profile",
      description: "Tell us about your business, stage, and funding needs in a simple form.",
    },
    {
      number: 2,
      title: "AI matches schemes",
      description: "Our AI analyzes 130+ schemes and finds the best matches for you.",
    },
    {
      number: 3,
      title: "Get recommendations",
      description: "Receive a prioritized list with compliance requirements and next steps.",
    },
  ];

  return (
    <section id="how-it-works" className="how-it-works section">
      <div className="container">
        <div className="section-header text-center">
          <div className="eyebrow">Simple process</div>
          <h2>Get scheme recommendations in three steps.</h2>
        </div>

        <div className="steps-grid mt-2xl">
          {steps.map((step) => (
            <div key={step.number} className="step-card">
              <div className="step-number">{step.number}</div>
              <h3>{step.title}</h3>
              <p className="mt-md">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
