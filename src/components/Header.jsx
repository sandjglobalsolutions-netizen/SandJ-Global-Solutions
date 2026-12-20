import React, { useEffect, useState } from 'react';
import { NAV_ITEMS } from '../data/siteData';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    function updateHeader() {
      setScrolled(window.scrollY > 40);
      const scrollPos = window.scrollY + 140;
      let currentId = 'home';

      NAV_ITEMS.forEach((item) => {
        const sec = document.getElementById(item.id);
        if (sec && sec.offsetTop <= scrollPos) {
          currentId = sec.id;
        }
      });

      setActiveId(currentId);
    }

    window.addEventListener('scroll', updateHeader, { passive: true });
    updateHeader();

    return () => window.removeEventListener('scroll', updateHeader);
  }, []);

  const closeDrawer = () => setDrawerOpen(false);

  return (
    <>
      <header className={`site-header${scrolled ? ' scrolled' : ''}`} id="siteHeader">
        <div className="container header-inner">
          <a href="#home" className="brand-link">
            <img
              className="brand-logo"
              src="assets/sandj-logo-header.png"
              alt="SandJ Global Solutions — Innovation Beyond Boundaries, Together"
            />
          </a>

          <nav aria-label="Primary Navigation">
            <ul className="nav-links" id="navLinks">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a href={item.href} className={activeId === item.id ? 'active' : ''}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-actions">
            <a href="#contact" className="btn btn-cyan btn-sm">
              Let&apos;s Talk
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
            <button
              type="button"
              className="menu-toggle"
              id="menuToggle"
              aria-label="Toggle Menu"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen((prev) => !prev)}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <div
        className={`mobile-drawer${drawerOpen ? ' open' : ''}`}
        id="mobileDrawer"
        aria-hidden={!drawerOpen}
      >
        {NAV_ITEMS.map((item) => (
          <a key={item.id} href={item.href} onClick={closeDrawer}>
            {item.label}
          </a>
        ))}
        <a href="#contact" className="btn btn-cyan btn-sm" onClick={closeDrawer}>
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
    </>
  );
}
