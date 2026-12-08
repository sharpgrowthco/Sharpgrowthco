(() => {
  const SITE_URL = 'https://www.sharpgrowthco.com';
  const BRAND = 'Sharp Growth Co.';
  const DEFAULT_IMAGE = `${SITE_URL}/assets/images/alberta-marketing-agency-homepage-hero-laptop-website-design.webp`;

  const ROUTES = {
    '/': {
      title: 'Okotoks Marketing Agency & Web Design | Sharp Growth Co.',
      description: 'Boutique marketing agency in Okotoks, Alberta. Custom websites, social media, content and branding for Okotoks, Calgary and Foothills businesses.',
      keywords: 'Okotoks marketing agency, web design Okotoks, social media management Okotoks, Calgary marketing agency, Foothills small business marketing, website design Calgary',
      image: DEFAULT_IMAGE
    },
    '/services': {
      title: 'Web Design & Social Media Services | Okotoks & Calgary',
      description: 'Website design, social media management, content and branding for small businesses in Okotoks, Calgary, High River and the Foothills.',
      keywords: 'web design Okotoks, website designer Calgary, social media management Okotoks, content creation Calgary, branding Okotoks, small business marketing services Alberta',
      image: `${SITE_URL}/assets/images/alberta-marketing-agency-services-brand-web-social-media.webp`
    },
    '/about': {
      title: 'Meet Jenna | Okotoks Marketing Strategist | Sharp Growth Co.',
      description: 'Meet Jenna, the Okotoks-based marketing strategist behind Sharp Growth Co. Websites, social media and strategy, and you always work with me directly.',
      keywords: 'Okotoks marketing strategist, Okotoks marketing expert, Calgary marketing consultant, Sharp Growth Co founder Jenna, Foothills marketing',
      image: `${SITE_URL}/assets/images/alberta-marketing-strategist-jenna-founder-headshot.webp`
    },
    '/packages': {
      title: 'Website & Social Media Packages | Okotoks | Sharp Growth Co.',
      description: 'Clear pricing for Okotoks and Calgary businesses: website redesigns from $1,200, social media setup for $597, and monthly content from $1,200/mo.',
      keywords: 'website packages Okotoks, website cost Calgary, social media packages Okotoks, social media management pricing Calgary, marketing packages Foothills',
      image: `${SITE_URL}/assets/images/local-business-marketing-dashboard-alberta-growth-analytics.webp`
    },
    '/contact': {
      title: 'Book a Free Marketing Consultation | Okotoks & Calgary',
      description: 'Book a complimentary consultation with Sharp Growth Co. in Okotoks and get a clear plan for your website, social media and branding.',
      keywords: 'marketing consultation Okotoks, contact marketing agency Okotoks, Calgary web design consultation, free marketing consultation Foothills',
      image: DEFAULT_IMAGE
    },
    '/thank-you': {
      title: 'Application Received | Sharp Growth Co.',
      description: 'Thank you for contacting Sharp Growth Co. I received your inquiry and will follow up within 1–2 business days.',
      keywords: 'Sharp Growth Co contact confirmation',
      image: DEFAULT_IMAGE,
      robots: 'noindex, follow'
    },
    '/work': {
      title: 'Portfolio & Client Results | Sharp Growth Co. Okotoks',
      description: 'Client work from Sharp Growth Co., including the Gather & Grow website, branding and booking setup. Web design for Okotoks and Calgary businesses.',
      keywords: 'web design portfolio Okotoks, website design examples Calgary, branding portfolio Okotoks, Sharp Growth Co work, Gather and Grow website',
      image: `${SITE_URL}/assets/images/website-design-calgary-portfolio-modern-business-site.webp`
    }
  };

  const TEXT_FIXES = new Map([
    ['complementary consultation', 'complimentary consultation'],
    ["I'm Jenna, a marketing expert helping local Alberta businesses grow online.", "I'm Jenna, a marketing expert helping Okotoks, Calgary and Foothills businesses grow online."],
    ['I work exclusively with local Alberta businesses', 'From my home base in Okotoks, I work exclusively with local businesses across Alberta'],
    ['Local Alberta Marketing', 'Okotoks & Calgary Marketing'],
    ['local Alberta based marketing expert', 'local Alberta-based marketing expert'],
    ['restaurants, salons, spas, real estate, schools etc.', 'restaurants, salons, spas, real estate, schools, and other service-based businesses.'],
    ['helped with integrating and branding an easy-to-use booking website', 'helped integrate and brand an easy-to-use booking website'],
    ['If you\'re looking for someone who is talented, professional, reliable, and genuinely passionate about helping businesses grow!', 'If you\'re looking for someone who is talented, professional, reliable, and genuinely passionate about helping businesses grow, Jenna is the one.']
  ]);

  function normalizePath(pathname) {
    const path = pathname.replace(/\/$/, '') || '/';
    return ROUTES[path] ? path : '/';
  }

  function absoluteUrl(path) {
    const normalized = normalizePath(path);
    return `${SITE_URL}${normalized === '/' ? '/' : normalized}`;
  }

  function upsertMeta(selector, attrs) {
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement('meta');
      document.head.appendChild(el);
    }
    Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, value));
    return el;
  }

  function upsertLink(rel, href) {
    let el = document.head.querySelector(`link[rel="${rel}"]`);
    if (!el) {
      el = document.createElement('link');
      el.rel = rel;
      document.head.appendChild(el);
    }
    el.href = href;
    return el;
  }

  function setJsonLd(id, data) {
    let el = document.getElementById(id);
    if (!el) {
      el = document.createElement('script');
      el.type = 'application/ld+json';
      el.id = id;
      document.head.appendChild(el);
    }
    el.textContent = JSON.stringify(data);
  }

  function applyMetadata() {
    const path = normalizePath(window.location.pathname);
    const route = ROUTES[path];
    const canonical = absoluteUrl(path);

    document.title = route.title;
    upsertMeta('meta[name="description"]', { name: 'description', content: route.description });
    upsertMeta('meta[name="keywords"]', { name: 'keywords', content: route.keywords });
    upsertMeta('meta[name="robots"]', { name: 'robots', content: route.robots || 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' });
    upsertMeta('meta[name="author"]', { name: 'author', content: BRAND });
    upsertLink('canonical', canonical);

    upsertMeta('meta[property="og:site_name"]', { property: 'og:site_name', content: BRAND });
    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: route.title });
    upsertMeta('meta[property="og:description"]', { property: 'og:description', content: route.description });
    upsertMeta('meta[property="og:type"]', { property: 'og:type', content: 'website' });
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonical });
    upsertMeta('meta[property="og:image"]', { property: 'og:image', content: route.image });
    upsertMeta('meta[property="og:locale"]', { property: 'og:locale', content: 'en_CA' });

    upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: 'summary_large_image' });
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: route.title });
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: route.description });
    upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: route.image });

    const professionalService = {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      '@id': `${SITE_URL}/#business`,
      name: BRAND,
      alternateName: 'Sharp Growth Co. Okotoks',
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/assets/images/sharp-growth-co-logo-website-header.png`,
      image: DEFAULT_IMAGE,
      description: 'Sharp Growth Co. is a boutique marketing agency in Okotoks, Alberta, offering custom website design, social media management, content creation and branding for small businesses in Okotoks, Calgary and the Foothills.',
      email: 'SharpGrowthCo@gmail.com',
      priceRange: '$$',
      currenciesAccepted: 'CAD',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Okotoks',
        addressRegion: 'AB',
        addressCountry: 'CA'
      },
      areaServed: [
        { '@type': 'City', name: 'Okotoks' },
        { '@type': 'City', name: 'Calgary' },
        { '@type': 'City', name: 'High River' },
        { '@type': 'City', name: 'Black Diamond' },
        { '@type': 'City', name: 'Turner Valley' },
        { '@type': 'Place', name: 'De Winton' },
        { '@type': 'AdministrativeArea', name: 'Foothills County' },
        { '@type': 'AdministrativeArea', name: 'Alberta' }
      ],
      founder: {
        '@type': 'Person',
        name: 'Jenna',
        jobTitle: 'Founder & Marketing Strategist',
        worksFor: { '@id': `${SITE_URL}/#business` }
      },
      memberOf: { '@type': 'Organization', name: 'Okotoks Chamber of Commerce' },
      knowsAbout: ['Website design', 'Local SEO', 'Social media management', 'Content creation', 'Branding', 'Marketing strategy'],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Marketing packages',
        itemListElement: [
          { '@type': 'Offer', name: 'Website Refresh', description: 'Custom website redesign (up to 5 pages), mobile-first build, SEO-friendly structure and basic on-page SEO.', price: '1200', priceCurrency: 'CAD', url: `${SITE_URL}/packages/` },
          { '@type': 'Offer', name: 'The Spark', description: 'Social media audit and strategy, 30-day content calendar, branded templates, coaching call and 2 Reels.', price: '597', priceCurrency: 'CAD', url: `${SITE_URL}/packages/` },
          { '@type': 'Offer', name: 'The Content Queen', description: 'Monthly social media content: 4 Reels or TikToks, 12 designed posts, content calendar and performance review.', priceSpecification: { '@type': 'UnitPriceSpecification', price: '1200', priceCurrency: 'CAD', unitText: 'MONTH' }, url: `${SITE_URL}/packages/` },
          { '@type': 'Offer', name: 'The Full Sharp', description: 'Fully managed social media: 8 Reels or TikToks per month, posting and scheduling, campaigns, event coverage and weekly reporting.', priceSpecification: { '@type': 'UnitPriceSpecification', price: '2500', priceCurrency: 'CAD', unitText: 'MONTH' }, url: `${SITE_URL}/packages/` }
        ]
      },
      potentialAction: { '@type': 'ReserveAction', target: 'https://calendly.com/sharpgrowthco', name: 'Book a free consultation' }
    };

    const breadcrumbItems = [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` }
    ];
    if (path !== '/') {
      const label = path.slice(1).replace(/-/g, ' ').replace(/\b\w/g, (char) => char.toUpperCase());
      breadcrumbItems.push({ '@type': 'ListItem', position: 2, name: label, item: canonical });
    }

    setJsonLd('sgc-business-schema', professionalService);
    setJsonLd('sgc-breadcrumb-schema', {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbItems
    });
  }

  function applyCopyFixes() {
    if (!document.body) return;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    while (walker.nextNode()) textNodes.push(walker.currentNode);
    textNodes.forEach((node) => {
      let value = node.nodeValue;
      TEXT_FIXES.forEach((replacement, original) => {
        if (value.includes(original)) value = value.split(original).join(replacement);
      });
      if (value !== node.nodeValue) node.nodeValue = value;
    });
  }

  function applyFaqSchema() {
    const path = normalizePath(window.location.pathname);
    const faqs = (window.SGC_FAQS || {})[path];
    if (!faqs || !faqs.length) {
      const existing = document.getElementById('sgc-faq-schema');
      if (existing) existing.remove();
      return;
    }
    setJsonLd('sgc-faq-schema', {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } }))
    });
  }

  function refresh() {
    applyMetadata();
    applyCopyFixes();
    applyFaqSchema();
  }

  const patchHistory = (method) => {
    const original = history[method];
    history[method] = function patchedHistoryMethod(...args) {
      const result = original.apply(this, args);
      window.requestAnimationFrame(refresh);
      return result;
    };
  };

  patchHistory('pushState');
  patchHistory('replaceState');
  window.addEventListener('popstate', () => window.requestAnimationFrame(refresh));
  document.addEventListener('DOMContentLoaded', refresh, { once: true });
  window.addEventListener('load', refresh);
  const observer = new MutationObserver(() => window.requestAnimationFrame(refresh));
  observer.observe(document.documentElement, { childList: true, subtree: true });
  refresh();
})();
