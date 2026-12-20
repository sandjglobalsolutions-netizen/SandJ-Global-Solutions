import React, { useEffect, useState } from 'react';
import { SERVICE_DATA, SERVICE_TABS } from '../data/siteData';

function ServiceVisual({ data }) {
  if (data.visual === 'stack') {
    return (
      <div className="service-stack-window">
        <div className="service-terminal-head">
          <div className="terminal-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <span className="terminal-label">SANDJ / TECHNOLOGY-STACK</span>
        </div>
        <div className="service-stack-list">
          {data.items.map((item) => (
            <div className="service-stack-row" key={item.label}>
              <span className="stack-item-label">
                <span className="stack-check" aria-hidden="true">
                  ✓
                </span>
                {item.label}
              </span>
              <span className="stack-status">{item.status}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (data.visual === 'code') {
    return (
      <div className="service-code-window">
        <div className="service-terminal-head">
          <div className="terminal-dots code-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <span className="terminal-label">SOLUTION.JS</span>
        </div>
        <pre className="service-code">
          <code>
            <span className="service-code-line">
              <span className="code-keyword">const</span>{' '}
              <span className="code-variable">growth</span> = await sandj.build(&#123;
            </span>
            <span className="service-code-line">
              {'  '}
              <span className="code-property">talent</span>:{'   '}
              <span className="code-string">&apos;right people, right roles&apos;</span>,
            </span>
            <span className="service-code-line">
              {'  '}
              <span className="code-property">platform</span>:{' '}
              <span className="code-string">&apos;web · mobile · cloud&apos;</span>,
            </span>
            <span className="service-code-line">
              {'  '}
              <span className="code-property">advisory</span>:{' '}
              <span className="code-string">&apos;strategy → execution&apos;</span>,
            </span>
            <span className="service-code-line">
              {'  '}
              <span className="code-property">scale</span>:{'    '}
              <span className="code-string">&apos;beyond horizons&apos;</span>,
            </span>
            <span className="service-code-line">&#125;);</span>
            <span className="service-code-line">
              <span className="code-comment">
                // functionality · performance · scalable technology
              </span>
            </span>
          </code>
        </pre>
        <div className="service-code-tags">
          {data.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>
    );
  }

  if (data.visual === 'process') {
    return (
      <div className="service-process-grid">
        {data.stages.map((stage, index) => (
          <div
            className="service-process-stage"
            key={stage.quarter}
            aria-label={`${stage.quarter} – ${stage.title}`}
          >
            <div className="process-stage-head">
              <span>{stage.quarter}</span>
              <small>{String(index + 1).padStart(2, '0')}</small>
            </div>
            <strong>{stage.title}</strong>
            <span className="process-stage-rule" aria-hidden="true" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="service-media-split">
      <div className="service-photo">
        <img src={data.img} alt={data.alt} />
      </div>
      <div className="service-caps">
        {data.caps.map((cap) => (
          <div className="cap-tile" key={cap}>
            {cap}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ServicesSection({ activeServiceKey, onSelectService }) {
  const [displayedKey, setDisplayedKey] = useState(activeServiceKey);
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    if (activeServiceKey === displayedKey) return undefined;

    setIsUpdating(true);
    const timer = setTimeout(() => {
      setDisplayedKey(activeServiceKey);
      setIsUpdating(false);
    }, 160);

    return () => clearTimeout(timer);
  }, [activeServiceKey, displayedKey]);

  const data = SERVICE_DATA[displayedKey] || SERVICE_DATA.recruitment;

  return (
    <section className="services-section" id="services">
      <div className="container">
        <div className="section-head-split reveal">
          <div className="head-left">
            <div className="eyebrow dark no-diamond">Our Core Services</div>
            <h2 className="section-title light">
              We bring together talent,
              <br />
              technology and business expertise.
            </h2>
          </div>
          <div className="head-right light" />
        </div>

        <div className="services-grid reveal">
          <div className="service-nav" role="tablist" aria-label="Core Services">
            {SERVICE_TABS.map((tab) => {
              const isActive = activeServiceKey === tab.key;
              return (
                <button
                  type="button"
                  key={tab.key}
                  className={`service-tab${isActive ? ' active' : ''}`}
                  role="tab"
                  aria-selected={isActive}
                  data-service={tab.key}
                  onClick={() => onSelectService(tab.key)}
                >
                  <span className="num">{tab.num}</span>
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div
            className={`service-panel${isUpdating ? ' updating' : ''}`}
            id="servicePanel"
            role="tabpanel"
          >
            <div className="service-panel-top">
              <span className="service-badge" id="srvBadge">
                {data.badge}
              </span>
              <span className="service-idx" id="srvIdx">
                {data.idx}
              </span>
            </div>
            <h3 className="service-panel-title" id="srvTitle">
              {data.title}
            </h3>

            <div className="service-visual" id="srvVisual">
              <ServiceVisual data={data} />
            </div>

            <p className="service-desc" id="srvDesc">
              {data.desc}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
