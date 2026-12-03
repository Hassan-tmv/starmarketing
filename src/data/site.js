/**
 * Single source of truth for all homepage content.
 * Copy supplied by the marketing team (Homepage.docx) — section order and
 * wording follow that document. Nothing here is invented except image alt
 * text and icon names, which are presentation concerns.
 */

/* Artwork used by the looped sections is imported here and set straight onto
 * the `art` key, so each entry already carries a real ImageMetadata object.
 * `<Image src={item.art} />` then works with no lookup helper in between. */
import growTheNumbers from '../assets/img/Grow the numbers.png';
import bindTheStory from '../assets/img/Bind the story.png';
import caseSeo from '../assets/img/case-seo.svg';
import caseWeb from '../assets/img/case-web.svg';
import caseBook from '../assets/img/case-book.svg';

export const site = {
  name: '07 Star Marketing',
  tagline: 'Digital Marketing & Book Publishing',
  metaTitle: 'Digital Marketing & Book Publishing Services | 07 Star Marketing',
  metaDescription:
    '07 Star Marketing provides digital marketing and book publishing services across the USA. Grow your online visibility, publish your book, build your brand and reach your audience.',
  canonical: 'https://07starmarketing.com/',
  phone: '(404) 936 - 0252',
  phoneHref: 'tel:+14049360252',
  email: 'hello@07starmarketing.com',
  hours: 'Mon – Fri: 9AM – 6PM (ET)',
};

export const nav = [
  { label: 'Home', href: '/' },
  {
    label: 'Digital Marketing',
    href: '#digital-marketing',
    children: [
      { label: 'Search Engine Optimization', href: '#digital-marketing' },
      { label: 'Paid Advertising', href: '#digital-marketing' },
      { label: 'Social Media Marketing', href: '#digital-marketing' },
      { label: 'Content & Creative', href: '#digital-marketing' },
      { label: 'Web Design & Development', href: '#digital-marketing' },
      { label: 'Email & Automation', href: '#digital-marketing' },
    ],
  },
  {
    label: 'Book Publishing',
    href: '#book-publishing',
    children: [
      { label: 'Writing & Ghostwriting', href: '#book-publishing' },
      { label: 'Editing Services', href: '#book-publishing' },
      { label: 'Book Design', href: '#book-publishing' },
      { label: 'Formatting & Production', href: '#book-publishing' },
      { label: 'Publishing & Distribution', href: '#book-publishing' },
      { label: 'Book Marketing', href: '#book-publishing' },
    ],
  },
  { label: 'Industries', href: '#who-we-help' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'About Us', href: '#why-us' },
];

/* ---- Section 01 / Task 01: Hero ----------------------------------------- */
export const hero = {
  eyebrow: 'Two crafts, one studio',
  title: 'Grow Your Business. Build Your Brand. Publish Your Book.',
  /* rendered as the gold italic run inside the H1 */
  accent: 'Publish Your Book.',
  text:
    '07 Star Marketing provides full-service digital marketing and professional book publishing solutions for businesses, entrepreneurs, authors and organizations across the United States. From SEO and paid advertising to publishing, distribution and book marketing, we help turn ideas into visibility, audiences and measurable growth.',
  cta: { label: 'Get a Free Strategy Consultation', href: '#final-cta' },
};

/* ---- Section 01 / Task 02: Split hero ----------------------------------- */
export const split = {
  panels: [
    {
      side: 'For Businesses',
      title: 'Grow the numbers.',
      text:
        'SEO, paid media, social, content, web, and automation; built around measurable revenue, not vanity metrics.',
      cta: { label: 'Explore digital marketing', href: '#digital-marketing' },
      meta: '6 disciplines · SEO to CRO',
      icon: 'trending-up',
    },
    {
      side: 'For Authors',
      title: 'Bind the story.',
      text:
        'Ghostwriting, editing, cover design, formatting, and distribution; everything between a manuscript and a bookshelf.',
      cta: { label: 'Explore publishing services', href: '#book-publishing' },
      meta: '6 disciplines · Manuscript to market',
      icon: 'book-open',
    },
  ],
  strip: [
    'Full-Service Solutions',
    'U.S.-Focused Strategy',
    'Customized Execution',
    'Performance-Oriented',
  ],
};

/* ---- Section 01b: the two alternating service panels ---------------------
   Marketing runs first: it is the priority service. Each panel names its own
   identity, which is what drives its colour, its ground and which side the
   image sits on. `flip: true` puts the image on the left. */
export const duo = [
  {
    id: 'for-businesses',
    identity: 'marketing',
    eyebrow: 'For Businesses',
    title: 'Grow the numbers.',
    /* the word that takes the identity colour */
    accent: 'numbers.',
    text:
      'SEO, paid media, social, content, web, and automation; built around measurable revenue, not vanity metrics.',
    points: [
      'Search Engine Optimization',
      'PPC & Paid Advertising',
      'Social Media Marketing',
      'Content & Creative',
      'Web Design & Development',
      'Email & Automation',
    ],
    cta: { label: 'Explore digital marketing', href: '#digital-marketing' },
    meta: '6 disciplines · SEO to CRO',
    art: growTheNumbers,
    alt: 'A team working through a campaign plan together around a table.',
    flip: true,   /* image left, content right */
  },
  {
    id: 'for-authors',
    identity: 'publishing',
    eyebrow: 'For Authors',
    title: 'Bind the story.',
    accent: 'story.',
    text:
      'Ghostwriting, editing, cover design, formatting, and distribution; everything between a manuscript and a bookshelf.',
    points: [
      'Writing & Ghostwriting',
      'Editing & Manuscript Development',
      'Cover & Interior Design',
      'Formatting & Production',
      'Publishing & Distribution',
      'Book Marketing',
    ],
    cta: { label: 'Explore publishing services', href: '#book-publishing' },
    meta: '6 disciplines · Manuscript to market',
    art: bindTheStory,
    alt: 'An open notebook and pen on a clean desk, ready for a first draft.',
    flip: false,  /* content left, image right */
  },
];

/* ---- Section 01 / Task 03 + 04: Trust ----------------------------------- */
export const trust = {
  rating: 'Rated by the businesses and authors we work with',
  stats: [
    { value: '120+',   label: 'Client campaigns',            icon: 'megaphone' },
    { value: '340+',   label: 'Books published',             icon: 'book-open' },
    { value: '12 yrs', label: 'Combined studio experience',  icon: 'award' },
    { value: '4.9/5',  label: 'Average client rating',       icon: 'star' },
  ],
  badgeTitle: 'Trusted by Growth-Focused Brands & Established Authors Across the US',
  badges: [
    { label: 'Google Partner', icon: 'badge-check' },
    { label: 'Meta Business Partner', icon: 'megaphone' },
    { label: 'Amazon KDP Experts', icon: 'book-open' },
    { label: 'IngramSpark Preferred', icon: 'library' },
    { label: 'Featured on Forbes', icon: 'newspaper' },
  ],
};

/* ---- Section 02: What We Do --------------------------------------------- */
export const whatWeDo = {
  eyebrow: 'What We Do',
  heading: 'Two Ways We Help You Grow',
  accent: 'Two Ways',
  lead:
    "Whether you're growing a business or bringing a book to market, 07 Star Marketing combines strategy, creative execution and measurable marketing support.",
  cards: [
    {
      kicker: 'Digital Marketing',
      title: 'Get found. Get chosen. Get repeat customers.',
      text:
        'Build online visibility, attract qualified traffic, generate leads and turn digital audiences into customers.',
      items: [
        'SEO',
        'PPC & Paid Advertising',
        'Social Media Marketing',
        'Content & Creative',
        'Web Design & Development',
        'Email & Automation',
      ],
      cta: { label: 'Explore Digital Marketing', href: '#digital-marketing' },
    },
    {
      kicker: 'Book Publishing',
      title: "From first draft to finished book, in reader's hands.",
      text:
        'Turn your manuscript or book idea into a professionally edited, designed, published, distributed and marketed book.',
      items: [
        'Writing & Ghostwriting',
        'Editing & Manuscript Development',
        'Cover & Interior Design',
        'Formatting & Production',
        'Publishing & Distribution',
        'Book Marketing',
      ],
      cta: { label: 'Explore Book Publishing', href: '#book-publishing' },
    },
  ],
};

/* ---- Section 03: Why 07 Star Marketing ---------------------------------- */
export const whyUs = {
  eyebrow: 'Why 07 Star Marketing',
  heading: 'More Than a Service Provider. A Growth Partner.',
  accent: 'A Growth Partner.',
  paras: [
    'We bring strategy, creative execution and marketing expertise together to help businesses, brands and authors move from ideas to measurable outcomes.',
    'Instead of disconnected services, our approach connects the right solutions to your goals, audience and stage of growth.',
  ],
  cta: { label: 'Learn More About Us', href: '#final-cta' },
  points: [
    {
      title: 'Strategy First',
      text: 'Every engagement starts with understanding the audience, opportunity and business objective.',
      icon: 'compass',
    },
    {
      title: 'Full-Service Execution',
      text: 'Marketing, creative and publishing support can be managed through one connected team.',
      icon: 'layers',
    },
    {
      title: 'Audience Focused',
      text: 'We focus on attracting the people most likely to buy, read, engage or convert.',
      icon: 'users',
    },
    {
      title: 'Growth Oriented',
      text: 'We use performance data and ongoing optimization to improve campaigns and outcomes.',
      icon: 'trending-up',
    },
  ],
};

/* ---- Section 04: Digital Marketing Services ----------------------------- */
export const marketing = {
  id: 'digital-marketing',
  eyebrow: 'Digital Marketing Services',
  heading: 'Full-Service Digital Marketing for Growth-Focused Businesses',
  accent: 'Growth-Focused Businesses',
  lead:
    'Increase search visibility, drive targeted traffic, strengthen your brand and turn more visitors into customers with an integrated digital marketing strategy.',
  items: [
    {
      title: 'Search Engine Optimization',
      text: 'Improve organic visibility with technical, local, e-commerce, enterprise and AI search optimization.',
      cta: 'Explore SEO',
      icon: 'search',
    },
    {
      title: 'Paid Advertising',
      text: 'Reach high-intent audiences through Google Ads, Microsoft Ads, paid social, Amazon PPC and retargeting.',
      cta: 'Explore PPC',
      icon: 'target',
    },
    {
      title: 'Social Media Marketing',
      text: 'Build awareness, engagement and community through organic and paid social media campaigns.',
      cta: 'Explore Social',
      icon: 'share-2',
    },
    {
      title: 'Content & Creative',
      text: 'Create strategic content, copy, digital PR and video assets designed to attract and engage your audience.',
      cta: 'Explore Content',
      icon: 'pen-tool',
    },
    {
      title: 'Web Design & Development',
      text: 'Build fast, responsive and conversion-focused websites, landing pages and e-commerce experiences.',
      cta: 'Explore Web',
      icon: 'monitor',
    },
    {
      title: 'Email & Marketing Automation',
      text: 'Nurture prospects and customers with email campaigns, automation, CRM integration and reporting.',
      cta: 'Explore Automation',
      icon: 'mail',
    },
  ],
  cta: { label: 'View All Digital Marketing Services', href: '#final-cta' },
};

/* ---- Section 05: Book Publishing Services ------------------------------- */
export const publishing = {
  id: 'book-publishing',
  eyebrow: 'Book Publishing Services',
  heading: 'Professional Book Publishing From Manuscript to Market',
  accent: 'Manuscript to Market',
  lead:
    'Get support across writing, editing, design, production, publishing, distribution and book marketing.',
  items: [
    {
      title: 'Writing & Ghostwriting',
      text: 'Develop your book idea with ghostwriting, co-writing, manuscript development and book coaching.',
      cta: 'Explore Writing',
      icon: 'feather',
    },
    {
      title: 'Editing Services',
      text: 'Strengthen your manuscript through developmental editing, copyediting, proofreading and evaluation.',
      cta: 'Explore Editing',
      icon: 'square-pen',
    },
    {
      title: 'Book Design',
      text: 'Create professional covers, interiors, typography, illustrations and author branding.',
      cta: 'Explore Design',
      icon: 'palette',
    },
    {
      title: 'Formatting & Production',
      text: 'Prepare print and digital editions for professional publication across major formats.',
      cta: 'Explore Production',
      icon: 'layout',
    },
    {
      title: 'Publishing & Distribution',
      text: 'Navigate self-publishing, print-on-demand, retailer setup and distribution channels.',
      cta: 'Explore Publishing',
      icon: 'globe',
    },
    {
      title: 'Book Marketing',
      text: 'Build awareness with launch campaigns, Amazon optimization, PR, social media and promotional strategies.',
      cta: 'Explore Book Marketing',
      icon: 'megaphone',
    },
  ],
  cta: { label: 'View All Book Publishing Services', href: '#final-cta' },
};

/* ---- Section 06: Our Unique Advantage (dark) ---------------------------- */
export const advantage = {
  eyebrow: 'Our Unique Advantage',
  heading: 'Turn Your Book Into a Brand',
  accent: 'a Brand',
  lead:
    'For entrepreneurs, experts, consultants and speakers, a book can become more than a product. It can become a powerful foundation for authority, content and business growth.',
  steps: [
    { title: 'Book Idea', text: 'Concept & strategy' },
    { title: 'Published Book', text: 'Create & launch' },
    { title: 'Audience', text: 'Readers & followers' },
    { title: 'Authority', text: 'Trust & credibility' },
    { title: 'Business Growth', text: 'Leads & opportunities' },
  ],
};

/* ---- Section 07: Who We Help -------------------------------------------- */
export const whoWeHelp = {
  id: 'who-we-help',
  eyebrow: 'Who We Help',
  heading: 'Built for Businesses, Brands & Authors',
  accent: 'Brands & Authors',
  lead:
    'Flexible services for organizations and professionals at different stages of digital growth and publishing.',
  items: [
    {
      title: 'Businesses',
      text: 'Grow visibility, traffic, leads and customer acquisition with integrated digital marketing.',
      icon: 'building-2',
    },
    {
      title: 'E-commerce Brands',
      text: 'Drive qualified traffic, product discovery, conversions and customer retention.',
      icon: 'shopping-bag',
    },
    {
      title: 'Entrepreneurs & Experts',
      text: 'Build authority, content, personal brands and digital demand.',
      icon: 'rocket',
    },
    {
      title: 'Authors',
      text: 'Write, publish, distribute, promote and grow an audience around your book.',
      icon: 'feather',
    },
    {
      title: 'Publishers',
      text: 'Access production, marketing, digital promotion and distribution support.',
      icon: 'library',
    },
    {
      title: 'Professional Services',
      text: 'Generate qualified demand and strengthen digital authority through content and search.',
      icon: 'briefcase',
    },
  ],
  cta: { label: 'Explore Industries', href: '#final-cta' },
};

/* ---- Section 08: Our Process (tabbed) ----------------------------------- */
export const process = {
  eyebrow: 'Our Process',
  heading: 'How it works: A Clear Path From Idea to Growth',
  accent: 'Idea to Growth',
  lead:
    "Whether you're launching a marketing campaign or publishing a book, our process is built around clear strategy and execution.",
  tabs: [
    {
      id: 'business',
      label: 'For Businesses',
      steps: [
        { n: '01', title: 'Audit', text: 'We review your current presence, funnel, and competitors — free of charge.' },
        { n: '02', title: 'Strategy', text: 'A prioritized plan mapped to your growth targets and budget.' },
        { n: '03', title: 'Execute', text: 'Campaigns go live across the channels that matter most for your business.' },
        { n: '04', title: 'Report & refine', text: 'Monthly reporting tied to revenue, not vanity metrics.' },
      ],
    },
    {
      id: 'authors',
      label: 'For Authors',
      steps: [
        { n: '01', title: 'Consult', text: 'We discuss your manuscript, genre, and goals — traditional-style or self-published.' },
        { n: '02', title: 'Edit & design', text: 'Developmental editing, copyediting, and cover design shape the finished book.' },
        { n: '03', title: 'Format & publish', text: 'Print, eBook, and audiobook formats prepared for every major retailer.' },
        { n: '04', title: 'Launch & market', text: 'Author website, press outreach, and launch campaign to find your readers.' },
      ],
    },
  ],
};

/* ---- Section 09: Portfolio & Case Studies ------------------------------- */
export const portfolio = {
  id: 'portfolio',
  eyebrow: 'Portfolio & Case Studies',
  heading: 'Our Work. Your Next Success Story.',
  accent: 'Your Next Success Story.',
  lead:
    'Showcase real projects, strategies and outcomes across digital marketing and book publishing.',
  items: [
    {
      kicker: 'Digital Marketing',
      title: 'SEO Growth Campaign',
      text: "Present the client's challenge, strategy, execution and measurable results here.",
      art: caseSeo,
      alt: 'Abstract chart showing organic search growth over time',
    },
    {
      kicker: 'Web & CRO',
      title: 'Conversion-Focused Website',
      text: 'Highlight the user experience improvements and conversion impact.',
      art: caseWeb,
      alt: 'Abstract wireframe of a conversion-focused landing page',
    },
    {
      kicker: 'Book Publishing',
      title: 'Author-to-Market Publishing Project',
      text: 'Show the path from manuscript development to publication, marketing and distribution.',
      art: caseBook,
      alt: 'Abstract illustration of a book cover and interior spread',
    },
  ],
  cta: { label: 'View All Case Studies', href: '#final-cta' },
};

/* ---- Section 10: Results ------------------------------------------------ */
export const results = {
  eyebrow: 'Results',
  heading: 'Proof, not promises',
  accent: 'not promises',
  filters: [
    { id: 'all', label: 'All' },
    { id: 'marketing', label: 'Marketing' },
    { id: 'publishing', label: 'Publishing' },
  ],
  items: [
    { kicker: 'Local Services · SEO', value: '+340%', text: 'Organic traffic growth for a regional home services company over 8 months.', group: 'marketing' },
    { kicker: 'Debut Novel · Publishing', value: '#3', text: 'Amazon bestseller ranking in category within the first launch week.', group: 'publishing' },
    { kicker: 'E-commerce · PPC', value: '2.4x', text: 'Return on ad spend after a full Google Ads account rebuild.', group: 'marketing' },
    { kicker: 'Memoir · Publishing', value: '12k', text: 'Copies sold across print and eBook in the first year post-launch.', group: 'publishing' },
    { kicker: 'B2B SaaS · Content', value: '+180%', text: 'Qualified lead volume from a content and email nurture overhaul.', group: 'marketing' },
    { kicker: 'Fantasy Series · Publishing', value: '4 books', text: 'Full series formatted, distributed, and launched across three retailers.', group: 'publishing' },
  ],
};

/* ---- Section 11: Testimonials ------------------------------------------- */
export const testimonials = {
  eyebrow: 'Client Testimonials',
  heading: 'What Our Clients Say',
  accent: 'Our Clients',
  items: [
    {
      quote:
        'Our lead volume finally matches our ad spend. The reporting alone was worth switching agencies.',
      name: 'Dana Whitfield',
      role: 'Owner, Whitfield HVAC',
      tag: 'Marketing client',
    },
    {
      quote:
        "They handled everything from my messy first draft to a finished book I'm proud to hand someone.",
      name: 'Marcus Ilé',
      role: 'Author, "The Long Return"',
      tag: 'Publishing client',
    },
  ],
};

/* ---- Section 12: FAQ ---------------------------------------------------- */
export const faq = {
  eyebrow: 'FAQ',
  heading: 'Frequently Asked Questions',
  accent: 'Questions',
  items: [
    {
      q: 'What digital marketing services does 07 Star Marketing offer?',
      a: '07 Star Marketing offers SEO, PPC and paid advertising, social media marketing, content and creative services, web design and development, conversion optimization, email marketing, marketing automation and analytics.',
    },
    {
      q: 'Do you provide digital marketing services across the USA?',
      a: 'Our digital marketing solutions are designed for businesses targeting customers and audiences across the United States.',
    },
    {
      q: 'What book publishing services do you provide?',
      a: 'Our publishing services cover writing and ghostwriting, editing, book design, formatting and production, publishing and distribution, audiobook support and book marketing.',
    },
    {
      q: 'Can you help me publish my book on Amazon?',
      a: 'Yes. Publishing support can include retailer setup, metadata, formatting, distribution and Amazon-focused optimization, depending on the selected publishing service.',
    },
    {
      q: 'Can an author use your digital marketing services after publishing a book?',
      a: 'Yes. Authors can combine publishing services with author websites, SEO, social media, content marketing, email campaigns, digital PR and paid advertising to build a larger audience.',
    },
    {
      q: 'Do you provide customized packages?',
      a: "Service recommendations should be customized around the client's goals, audience, project scope and growth stage.",
    },
  ],
};

/* ---- Section 13: Final CTA (dark) --------------------------------------- */
export const finalCta = {
  id: 'final-cta',
  panels: [
    {
      side: 'For businesses',
      title: 'Get a free digital marketing audit.',
      text: "We'll show you exactly where your traffic, ads, and conversions stand — no obligation.",
      cta: { label: 'Request my audit', href: '#final-cta', track: 'marketing' },
    },
    {
      side: 'For Authors',
      title: 'Get a free publishing consultation.',
      text: "Tell us about your manuscript and goals — we'll map out the path from draft to bookshelf.",
      cta: { label: 'Book my consultation', href: '#final-cta', track: 'publishing' },
    },
  ],
};

/* ---- Consultation popup -------------------------------------------------
   Opened by every consult CTA (header, hero, final CTA). A CTA's `track`
   preselects the matching option. `endpoint` is where the form POSTs; while
   it is empty the form validates and confirms in the browser only, the same
   as the DWG build. */
export const consult = {
  id: 'consult-modal',
  endpoint: '',
  eyebrow: 'Free Audit & Consultation',
  title: 'Claim Your Custom Roadmap',
  accent: 'Custom Roadmap',
  /* `strong` runs are bolded inside the sentence. */
  text: [
    'Whether you want a ',
    { strong: 'Digital Marketing & Funnel Audit' },
    ' for your US business or a ',
    { strong: 'Publishing & Launch Consultation' },
    ' for your book, share a few details below.',
  ],
  points: [
    'Actionable growth or manuscript feedback',
    'Clear scope, timeline & next steps',
    'No high-pressure sales scripts',
  ],
  fields: {
    name:  { label: 'Full name', placeholder: 'Jordan Taylor', error: 'Enter your full name.' },
    email: { label: 'Work or author email', placeholder: 'jordan@company.com', error: 'Enter a valid email address, like name@company.com.' },
    track: {
      label: 'I am looking for',
      options: [
        { value: 'marketing',  label: 'Business: Digital Marketing Audit' },
        { value: 'publishing', label: 'Author: Book Publishing Consultation' },
        { value: 'both',       label: 'Both: Book Publishing & Marketing' },
      ],
    },
    project: { label: 'Website URL or book working title', placeholder: 'https://yourbrand.com or book idea' },
    goals: {
      label: 'Goals & timeline',
      placeholder: 'Share your target US market, lead/revenue goals, or manuscript stage and target launch window…',
      error: 'Tell us your goals and timeline so we can prepare.',
    },
  },
  submit: 'Submit Audit & Consultation Request',
  sending: 'Sending…',
  success: {
    title: 'Request received',
    text: 'Thanks, {name}. Our 07 Star Marketing team will follow up shortly about your {track}.',
    close: 'Close',
  },
  failure: 'We couldn’t send your request. Check your connection and try again, or email us directly.',
};

/* ---- Section 14: Footer ------------------------------------------------- */
export const footer = {
  blurb:
    'Digital marketing and professional book publishing solutions designed to help businesses, brands, entrepreneurs and authors grow their visibility and reach their audiences.',
  social: [
    { label: 'Facebook', icon: 'facebook', href: 'https://www.facebook.com/07starmarketing' },
    { label: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/07starmarketing' },
    { label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/company/07-star-marketing' },
  ],
  columns: [
    {
      title: 'Digital Marketing',
      links: [
        { label: 'SEO', href: '#digital-marketing' },
        { label: 'PPC', href: '#digital-marketing' },
        { label: 'Social Media', href: '#digital-marketing' },
        { label: 'Content & Creative', href: '#digital-marketing' },
        { label: 'Web Design', href: '#digital-marketing' },
        { label: 'Email & Automation', href: '#digital-marketing' },
      ],
    },
    {
      title: 'Book Publishing',
      links: [
        { label: 'Writing', href: '#book-publishing' },
        { label: 'Editing', href: '#book-publishing' },
        { label: 'Book Design', href: '#book-publishing' },
        { label: 'Formatting', href: '#book-publishing' },
        { label: 'Distribution', href: '#book-publishing' },
        { label: 'Book Marketing', href: '#book-publishing' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About Us', href: '#why-us' },
        { label: 'Industries', href: '#who-we-help' },
        { label: 'Case Studies', href: '#portfolio' },
        { label: 'Resources', href: '#faq' },
        { label: 'Contact Us', href: '#final-cta' },
      ],
    },
  ],
  copyright: '© 2026 07 Star Marketing. All Rights Reserved.',
  legal: [
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Terms & Conditions', href: '/terms-and-conditions' },
  ],
};
