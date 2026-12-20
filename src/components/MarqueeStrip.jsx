import React from 'react';
import { MARQUEE_ITEMS } from '../data/siteData';

export default function MarqueeStrip() {
  const repeatedItems = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="marquee-strip" aria-label="Primary Services Highlights">
      <div className="marquee-track">
        {repeatedItems.map((item, idx) => (
          <div className="marquee-item" key={`${item}-${idx}`}>
            {item} <span className="marquee-dot" />
          </div>
        ))}
      </div>
    </div>
  );
}
