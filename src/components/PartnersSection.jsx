import React from 'react';
import { PARTNERS } from '../data/siteData';

const REVERSED_PARTNERS = [...PARTNERS].reverse();

function PartnerTrack({ items, ariaHidden = false }) {
  return (
    <div className="partner-track" aria-hidden={ariaHidden || undefined}>
      {items.map((partner) => (
        <div className="partner-slot" key={`${partner.alt}-${ariaHidden ? 'dup' : 'orig'}`}>
          <img className="partner-logo" src={partner.src} alt={partner.alt} />
        </div>
      ))}
    </div>
  );
}

export default function PartnersSection() {
  return (
    <section className="partners-section" id="partners">
      <div className="container">
        <div className="partners-heading reveal">
          <div className="eyebrow no-diamond">Global Partners &amp; Clients</div>
          <h2 className="section-title">We partner with the best</h2>
          <p>
            Building meaningful business relationships and collaborations that strengthen
            capabilities and deliver lasting value.
          </p>
        </div>

        <div className="partners-marquee is-ready reveal" aria-label="Partner logos">
          <div className="partner-marquee-row partner-marquee-forward">
            <PartnerTrack items={PARTNERS} />
            <PartnerTrack items={PARTNERS} ariaHidden />
          </div>
          <div className="partner-marquee-row partner-marquee-reverse" aria-hidden="true">
            <PartnerTrack items={REVERSED_PARTNERS} />
            <PartnerTrack items={REVERSED_PARTNERS} ariaHidden />
          </div>
        </div>

        <div className="partners-footer reveal">
          <a href="#contact" className="inline-link">
            Become a Strategic Partner
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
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
