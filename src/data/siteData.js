export const NAV_ITEMS = [
  { href: '#home', id: 'home', label: 'Home' },
  { href: '#about', id: 'about', label: 'About Us' },
  { href: '#services', id: 'services', label: 'Services' },
  { href: '#partners', id: 'partners', label: 'Our Partners' },
];

export const MARQUEE_ITEMS = [
  'Recruitment & Staffing',
  'Technology Solutions',
  'Business Consulting',
  'Global Business Solutions',
  'Talent Acquisition',
];

export const SERVICE_TABS = [
  { key: 'recruitment', num: '01', label: 'Recruitment & Staffing' },
  { key: 'technology', num: '02', label: 'IT & Technology Solutions' },
  { key: 'consulting', num: '03', label: 'Software Development Solutions' },
  { key: 'global', num: '04', label: 'Business Process Solutions' },
];

export const SERVICE_DATA = {
  recruitment: {
    idx: '01',
    badge: 'Human Capital',
    title: 'Recruitment & Staffing',
    dropdown: 'Recruitment & Staffing',
    img: 'assets/service-recruitment.png',
    alt: 'Recruitment and staffing collaboration',
    caps: ['Executive Search', 'Contract Staffing', 'RPO Solutions', 'Global Relocation'],
    desc: 'Connecting organisations with the right talent through recruitment and staffing solutions. We help businesses identify, attract and build the workforce they need to succeed.',
  },
  technology: {
    idx: '02',
    badge: 'Infrastructure & Cloud',
    title: 'IT & Technology Solutions',
    dropdown: 'Technology Solutions',
    img: 'assets/service-technology.png',
    alt: 'Cloud architects analyzing technology systems',
    visual: 'stack',
    items: [
      { label: 'Cloud & Infrastructure Modernisation', status: 'Ready' },
      { label: 'Enterprise Cybersecurity Posture', status: 'Active' },
      { label: 'DevOps Pipelines & Automation', status: 'Active' },
      { label: 'Managed IT & End-User Support', status: 'Ready' },
      { label: 'Digital Workplace Enablement', status: 'Ready' },
    ],
    desc: 'Delivering technology-driven solutions that help businesses improve operations, embrace innovation and adapt to changing digital environments.',
  },
  consulting: {
    idx: '03',
    badge: 'Custom Engineering',
    title: 'Software Development Solutions',
    dropdown: 'Business Consulting',
    img: 'assets/service-consulting.png',
    alt: 'Senior business consultants in executive boardroom',
    visual: 'code',
    tags: ['Web Platforms', 'Mobile Apps', 'API Integrations', 'AI & Automation'],
    desc: 'Developing modern digital solutions tailored to business requirements, focusing on functionality, performance and scalable technology.',
  },
  global: {
    idx: '04',
    badge: 'OPERATIONAL EXCELLENCE',
    title: 'Business Process Solutions',
    dropdown: 'Global Business Solutions',
    img: 'assets/service-global.png',
    alt: 'Software engineers collaborating across global teams',
    visual: 'process',
    stages: [
      { quarter: 'Q1', title: 'Understand' },
      { quarter: 'Q2', title: 'Optimise' },
      { quarter: 'Q3', title: 'Execute' },
      { quarter: 'Q4', title: 'Improve' },
    ],
    desc: 'Helping organisations streamline business operations through efficient process management, operational support, workflow optimisation and business process outsourcing (BPO), enabling improved productivity and sustainable business growth.',
  },
};

export const INDUSTRIES = [
  {
    idx: '01',
    img: 'assets/IT_image.jpg',
    title: 'Information Technology',
    desc: 'Product engineering, SaaS platforms, cloud infrastructure and AI-driven technical teams.',
  },
  {
    idx: '02',
    img: 'assets/Manufacturing_image.jpg',
    title: 'Manufacturing',
    desc: 'Smart factory systems, supply-chain visibility and specialised technical talent.',
  },
  {
    idx: '03',
    img: 'assets/healthcare_image.avif',
    title: 'Healthcare',
    desc: 'HealthTech systems, hospital IT support and clinical research informatics professionals.',
  },
  {
    idx: '04',
    img: 'assets/Finance_images.avif',
    title: 'Finance',
    desc: 'Financial operations, FinTech engineering, compliance advisory and analytical talent.',
  },
  {
    idx: '06',
    img: 'assets/Education_image.avif',
    title: 'Education',
    desc: 'EdTech platforms, institutional staffing and digital campus transformation programs.',
  },
  {
    idx: '07',
    img: 'assets/Retail & Commerce_image.jpg',
    title: 'Retail & Commerce',
    desc: 'Omnichannel platforms, logistics coordination, supply planning and digital storefronts.',
  },
  {
    idx: '08',
    img: 'assets/industry-other.svg',
    title: 'Other Industries',
    desc: 'Telecom, energy, logistics and emerging deep-tech markets tailored to client goals.',
  },
];

export const PARTNERS = [
  { src: 'assets/partner-sasken.png', alt: 'Sasken logo' },
  { src: 'assets/partner-m2p.png', alt: 'M2P logo' },
  { src: 'assets/partner-globallogic.png', alt: 'GlobalLogic logo' },
  { src: 'assets/partner-sutherland.png', alt: 'Sutherland logo' },
  { src: 'assets/partner-ust-global.png', alt: 'UST Global logo' },
  { src: 'assets/partner-bahwan-cybertek.png', alt: 'Bahwan CyberTek logo' },
  { src: 'assets/partner-ntt-data.png', alt: 'NTT DATA logo' },
  { src: 'assets/partner-mphasis.png', alt: 'Mphasis logo' },
  { src: 'assets/partner-valuelabs.png', alt: 'ValueLabs logo' },
  { src: 'assets/partner-qualitest.png', alt: 'Qualitest logo' },
  { src: 'assets/partner-transworld.png', alt: 'Transworld logo' },
];
