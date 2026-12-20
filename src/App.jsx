import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import MarqueeStrip from './components/MarqueeStrip';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import IndustriesSection from './components/IndustriesSection';
import GlobalSection from './components/GlobalSection';
import PartnersSection from './components/PartnersSection';
import PrinciplesSection from './components/PrinciplesSection';
import PurposeSection from './components/PurposeSection';
import CtaBanner from './components/CtaBanner';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import LegalModal from './components/LegalModal';

export default function App() {
  const [activeServiceKey, setActiveServiceKey] = useState('recruitment');
  const [legalModal, setLegalModal] = useState({
    isOpen: false,
    title: 'Privacy Policy',
    text: 'SandJ Global Solutions respects your privacy. This placeholder policy notice should be replaced with your official legal terms prior to public launch.',
  });

  useEffect(() => {
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in-view');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealEls.forEach((el) => observer.observe(el));
      return () => observer.disconnect();
    }

    revealEls.forEach((el) => el.classList.add('in-view'));
    return undefined;
  }, []);

  const openPrivacy = () => {
    setLegalModal({
      isOpen: true,
      title: 'Privacy Policy',
      text: 'SandJ Global Solutions values confidentiality and collects contact details solely to respond to business enquiries submitted via the website.',
    });
  };

  const openTerms = () => {
    setLegalModal({
      isOpen: true,
      title: 'Terms & Conditions',
      text: 'Use of this website is subject to standard corporate terms. Content, service descriptions and visual materials remain the property of SandJ Global Solutions.',
    });
  };

  const closeModal = () => {
    setLegalModal((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <>
      <Header />
      <main>
        <Hero />
        <MarqueeStrip />
        <AboutSection />
        <ServicesSection
          activeServiceKey={activeServiceKey}
          onSelectService={setActiveServiceKey}
        />
        <IndustriesSection />
        <GlobalSection />
        <PartnersSection />
        <PrinciplesSection />
        <PurposeSection />
        <CtaBanner />
        <ContactSection />
      </main>
      <Footer
        onSelectService={setActiveServiceKey}
        onOpenPrivacy={openPrivacy}
        onOpenTerms={openTerms}
      />
      <LegalModal
        isOpen={legalModal.isOpen}
        title={legalModal.title}
        text={legalModal.text}
        onClose={closeModal}
      />
    </>
  );
}
