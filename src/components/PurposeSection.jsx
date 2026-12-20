import React from 'react';

export default function PurposeSection() {
  return (
    <section className="purpose-section" id="purpose">
      <div className="container">
        <div className="section-head-split reveal">
          <div className="head-left">
            <div className="eyebrow no-diamond">Purpose &amp; Vision</div>
            <h2 className="section-title">Purpose Driven. Vision Guided.</h2>
            <p>
              We believe meaningful progress begins with a clear purpose and a strong vision. Our
              focus is on connecting people, technology and business opportunities.
            </p>
          </div>
          <div className="head-right" />
        </div>

        <div className="purpose-grid reveal">
          <div className="purpose-col">
            <div className="purpose-label">Purpose</div>
            <p>Empowering organisations through people, technology and meaningful solutions.</p>
          </div>
          <div className="purpose-col">
            <div className="purpose-label">Vision</div>
            <p>
              Building a globally connected business ecosystem that creates opportunities and
              sustainable growth.
            </p>
          </div>
          <div className="purpose-col">
            <div className="purpose-label">Mission</div>
            <p>
              Delivering quality, integrity and innovative solutions while building long-term
              partnerships.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
