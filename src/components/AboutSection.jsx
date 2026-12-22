
import React from 'react';

export default function AboutSection() {
  return (
    <section className="about-section" id="about">
      <div className="container about-grid">

        <div className="about-left reveal">

          <div className="eyebrow about-eyebrow no-diamond">
            About SandJ Global Solutions
          </div>

          <h2 className="section-title">
            Connecting businesses with the right
            <em> people, technology and opportunities.</em>
          </h2>

          <p className="about-lead">
            SandJ Global Solutions is a multi-service business
            solutions company focused on helping organisations
            grow through people, technology and strategic business
            support. We aim to connect businesses with the right
            talent, resources and solutions through reliable,
            flexible and value-driven services.
          </p>

          <p className="about-lead">
            Our primary focus is Recruitment and Staffing.
            We support organisations with talent acquisition,
            workforce requirements and recruitment solutions
            designed to connect the right candidates with the
            right opportunities.
          </p>

          <p className="about-lead">
            In addition to recruitment, SandJ Global Solutions
            offers IT Services, Business Process Outsourcing
            (BPO), Project Support and Business Consulting.
            Our approach is built around understanding business
            requirements, delivering suitable solutions and
            developing long-term professional partnerships.
          </p>

        </div>

        <div className="about-media reveal">
          <div className="about-image-frame">
            <img
              src="assets/about-office.png"
              alt="SandJ Global Solutions business professionals collaborating in a modern office environment"
              loading="lazy"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
