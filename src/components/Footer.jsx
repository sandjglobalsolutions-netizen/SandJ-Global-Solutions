import React from 'react';

export default function Footer({ onSelectService, onOpenPrivacy, onOpenTerms }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <a href="#home" className="footer-logo-box">
              <img
                className="footer-logo"
                src="assets/sandj-logo-footer.png"
                alt="SandJ Global Solutions — Innovation Beyond Boundaries, Together"
              />
            </a>
            <p className="footer-desc">
              Connecting people, businesses and opportunities through talent, technology and
              innovative business solutions.
            </p>
            <div className="social-row">
              <a href="#contact" className="social-link" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a href="#contact" className="social-link" aria-label="X / Twitter">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M4 4l16 16M20 4L4 20" />
                </svg>
              </a>
              <a href="#contact" className="social-link" aria-label="Instagram">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a href="#contact" className="social-link" aria-label="Facebook">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li>
                <a href="#about">About Us</a>
              </li>
              <li>
                <a href="#services">Our Services</a>
              </li>
              <li>
                <a href="#industries">Industries</a>
              </li>
              <li>
                <a href="#global">Global Reach</a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              <li>
                <a href="#services" onClick={() => onSelectService('recruitment')}>
                  Recruitment &amp; Staffing
                </a>
              </li>
              <li>
                <a href="#services" onClick={() => onSelectService('technology')}>
                  IT &amp; Technology Solutions
                </a>
              </li>
              <li>
                <a href="#services" onClick={() => onSelectService('consulting')}>
                  Software Development Solutions
                </a>
              </li>
              <li>
                <a href="#services" onClick={() => onSelectService('global')}>
                  Business Process Solutions
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Connect</h4>
            <ul>
              <li>
                <a href="#contact">Contact Us</a>
              </li>
              <li>
                <a href="#contact">Email Enquiry</a>
              </li>
              <li>
                <a href="#contact">LinkedIn</a>
              </li>
              <li>
                <a href="#partners">Strategic Partners</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-legal">
            <span>&copy; 2026 SandJ Global Solutions. All Rights Reserved.</span>
            <a
              href="#home"
              id="openPrivacy"
              onClick={(e) => {
                e.preventDefault();
                onOpenPrivacy();
              }}
            >
              Privacy Policy
            </a>
            <a
              href="#home"
              id="openTerms"
              onClick={(e) => {
                e.preventDefault();
                onOpenTerms();
              }}
            >
              Terms &amp; Conditions
            </a>
          </div>
          <button type="button" className="back-to-top" id="backToTop" onClick={scrollToTop}>
            Back to Top
            <span className="circle">
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
              >
                <line x1="12" y1="19" x2="12" y2="5" />
                <polyline points="5 12 12 5 19 12" />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
