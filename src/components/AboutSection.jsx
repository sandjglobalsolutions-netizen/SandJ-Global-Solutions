import React from 'react';

export default function AboutSection() {
  return (
    <section className="about-section" id="about">
      <div className="container about-grid">
        <div className="about-left reveal">
          <div className="eyebrow about-eyebrow no-diamond">About SandJ Global Solutions</div>
          <h2 className="section-title">
            Empowering organisations through <em>people, technology</em> and innovative solutions.
          </h2>
          <p className="about-lead">
            SandJ Global Solutions is a multi-service business solutions company committed to
            empowering organisations through people, technology and innovative solutions. We strive
            to bridge the gap between business requirements and the right resources by delivering
            reliable, flexible and value-driven services across diverse industries.
          </p>

          <p className="about-lead">
            At SandJ Global Solutions, our primary focus is Recruitment and Staffing, helping
            organisations identify, attract, and connect with the right talent to meet their
            workforce requirements. Beyond recruitment, we extend our expertise into IT Services,
            Business Process Outsourcing (BPO), Project Support, and Business Consulting, delivering
            tailored solutions that support business operations and growth. We believe every
            business has unique requirements, and our approach is centred on understanding client
            needs, providing suitable solutions, and building meaningful, long-term business
            relationships.
          </p>
        </div>

        <div className="about-media reveal">
          <div className="about-image-frame">
            <img
              src="assets/about-office.png"
              alt="Business professionals collaborating around a table in a modern office"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
