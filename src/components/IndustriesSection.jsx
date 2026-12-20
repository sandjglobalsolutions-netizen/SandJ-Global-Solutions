import React, { useState } from 'react';
import { INDUSTRIES } from '../data/siteData';

export default function IndustriesSection() {
  const [featuredIdx, setFeaturedIdx] = useState('03');

  return (
    <section className="industries-section" id="industries">
      <div className="container">
        <div className="section-head-split reveal">
          <div className="head-left">
            <div className="eyebrow no-diamond">Industries We Support</div>
            <h2 className="section-title">Built to support a range of sectors.</h2>
          </div>
          <div className="head-right">
            Cross-disciplinary knowledge adapted to the pace, compliance and technology demands of
            each industry we serve.
          </div>
        </div>

        <div className="industries-grid reveal" id="industriesGrid">
          {INDUSTRIES.map((industry) => (
            <div
              key={industry.idx}
              className={`industry-card${featuredIdx === industry.idx ? ' featured' : ''}`}
              data-idx={industry.idx}
              onClick={() => setFeaturedIdx(industry.idx)}
            >
              <img className="industry-image" src={industry.img} alt="" aria-hidden="true" />
              <h3>{industry.title}</h3>
              <p>{industry.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
