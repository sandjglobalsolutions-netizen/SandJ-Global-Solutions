import React, { useState } from 'react';

const PRINCIPLES = [
  {
    title: 'Integrity',
    desc: 'We believe in honesty, transparency and ethical practices in every relationship and business decision.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    title: 'Quality',
    desc: 'We are committed to delivering reliable, high-quality services that create lasting value.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="8" r="5.5" />
        <path d="m8.5 12.5-1 8L12 18l4.5 2.5-1-8" />
      </svg>
    ),
  },
  {
    title: 'Innovation',
    desc: 'We continuously explore new ideas, technologies and approaches to deliver smarter solutions.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M9 18h6" />
        <path d="M10 22h4" />
        <path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2V17h6v-.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2z" />
      </svg>
    ),
  },
  {
    title: 'Commitment',
    desc: 'We take ownership of our responsibilities and remain dedicated to fulfilling our promises.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1" />
      </svg>
    ),
  },
  {
    title: 'Collaboration',
    desc: 'We believe in strong partnerships, teamwork and working together towards shared success.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    title: 'Growth',
    desc: 'We encourage continuous learning, improvement and sustainable growth for our clients, partners and people.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="m3 17 6-6 4 4 8-8" />
        <path d="M15 7h6v6" />
      </svg>
    ),
  },
];

export default function PrinciplesSection() {
  const [featuredTitle, setFeaturedTitle] = useState(null);

  return (
    <section className="principles-section" id="principles">
      <div className="container">
        <div className="principles-heading reveal">
          <div className="eyebrow no-diamond">What Defines Us</div>
          <h2 className="section-title">Our Core Values</h2>
          <p>The principles that shape our culture and guide everything we do.</p>
        </div>

        <div className="principles-grid reveal" id="principlesGrid">
          {PRINCIPLES.map((item) => (
            <div
              key={item.title}
              className={`principle-card${featuredTitle === item.title ? ' featured' : ''}`}
              onClick={() => setFeaturedTitle(item.title)}
            >
              <div className="principle-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
