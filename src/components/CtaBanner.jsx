import React from 'react';

export default function CtaBanner() {
  return (
    <section className="cta-banner">
      <div className="cta-bg">
        <img src="assets/Office_bg_01.jpg" alt="Modern glass corporate skyscrapers at twilight" />
      </div>
      <div className="container">
        <div className="cta-content reveal">
          <div className="eyebrow dark no-diamond">SandJ Global Solutions</div>
          <h2>Turning Vision Into Value.</h2>
          <p>
            At SandJ Global Solutions, we believe every business has the potential to grow beyond
            boundaries. By bringing together people, technology and business expertise, we aim to
            transform opportunities into meaningful outcomes.
          </p>
          <a href="#contact" className="btn btn-cyan">
            Contact Us
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7 17 17 7" />
              <path d="M7 7h10v10" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
