/* Sharp Growth Co. local SEO content (Dec 2026)
   - Homepage: "Okotoks & Foothills" service-area section + visible FAQ
   - Every page: location / contact line in the footer
   - Shares FAQ data with seo-optimization.js (window.SGC_FAQS) so the FAQ schema always matches what visitors see */
(() => {
  const EMAIL = 'SharpGrowthCo@gmail.com';

  const HOME_FAQS = [
    ['Where is Sharp Growth Co. based, and what areas do you serve?',
      'Sharp Growth Co. is based in Okotoks, Alberta. I work with businesses in Okotoks, Calgary, High River, Black Diamond, Turner Valley, De Winton and across Foothills County, as well as clients throughout Alberta.'],
    ['How much does a website cost?',
      'Website Refresh projects start at $1,200 and include a custom redesign of up to 5 pages, a mobile-first build, SEO-friendly structure and basic on-page SEO. Your exact quote depends on the pages and features you need, and you get it after a free consultation.'],
    ['How long does a new website take?',
      'Most projects kick off within 1–2 weeks of your consultation, and website projects typically take 2–4 weeks depending on scope.'],
    ['Do you offer social media management in Okotoks and Calgary?',
      'Yes. The Spark ($597, one-time) sets up your strategy and content calendar. The Content Queen ($1,200/month) delivers consistent done-for-you content, and The Full Sharp ($2,500/month) runs your entire social media presence. Monthly packages have a 3-month minimum.'],
    ['Will my new website be set up to show up on Google?',
      'Yes. Every website is built mobile-first and fast-loading, with SEO-friendly structure, headings and metadata plus basic on-page SEO setup, so search engines can find and understand your business.'],
    ['What types of businesses do you work with?',
      'Local restaurants and cafés, wellness and beauty studios, real estate professionals, boutique retail shops and service providers. If you don’t see your industry, reach out. I work with ambitious local businesses of all kinds.'],
    ['Who will I be working with?',
      'You always work directly with me, Jenna. No middlemen and no outsourcing.']
  ];

  // Mirrors the FAQ already visible on /packages/ (used for its FAQ schema only)
  const PACKAGES_FAQS = [
    ['How do I know which package is right for me?',
      'Book a free consultation call and I\'ll walk through your goals, budget, and timeline to recommend the best fit — or build a custom plan.'],
    ['Do you require long-term contracts?',
      'Monthly packages are available on a 3-month minimum commitment to allow enough time to see real results. Project-based work has no ongoing commitment.'],
    ['What industries do you work with?',
      'I specialize in local Alberta businesses — restaurants, boutiques, wellness studios, real estate, service providers, lifestyle brands, and entrepreneurs.'],
    ['How quickly can I get started?',
      'After your consultation and onboarding, most projects kick off within 1–2 weeks. Website projects typically take 2–4 weeks depending on scope.'],
    ['Do you offer payment plans?',
      'Yes — I offer flexible payment options for larger projects. I\'ll discuss what works for your budget during the consultation.']
  ];

  window.SGC_FAQS = { '/': HOME_FAQS, '/packages': PACKAGES_FAQS };

  const TOWNS = ['Okotoks', 'Calgary', 'High River', 'Black Diamond', 'Turner Valley', 'De Winton', 'Foothills County'];

  const esc = (v) => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const path = () => window.location.pathname.replace(/\/$/, '') || '/';

  const CSS = `
  .sgc-local{background:#FAF6F0;padding:4.5rem 1.25rem;color:#2a1d14}
  .sgc-local__inner{max-width:1080px;margin:0 auto}
  .sgc-local__grid{display:grid;gap:3rem;grid-template-columns:1fr}
  @media(min-width:900px){.sgc-local__grid{grid-template-columns:1fr 1.15fr;gap:4rem}}
  .sgc-local .section-label{color:#a8803f}
  .sgc-local h2{font-family:"Cormorant Garamond",Georgia,serif;font-weight:600;font-size:clamp(2rem,4vw,2.75rem);line-height:1.1;color:#1d140e;margin:.5rem 0 1rem}
  .sgc-local p{font-family:Outfit,system-ui,sans-serif;font-size:1rem;line-height:1.7;color:#4a3b30;margin:0 0 1rem}
  .sgc-local a{color:#8a6428;text-decoration:underline;text-underline-offset:3px}
  .sgc-local__towns{list-style:none;padding:0;margin:1.25rem 0 1.5rem;display:flex;flex-wrap:wrap;gap:.5rem}
  .sgc-local__towns li{font-family:Outfit,system-ui,sans-serif;font-size:.8rem;letter-spacing:.08em;text-transform:uppercase;border:1px solid #C79D5B;color:#7a5a26;border-radius:999px;padding:.4rem .9rem}
  .sgc-faq details{border-bottom:1px solid #e3d6c3;padding:1rem 0}
  .sgc-faq summary{cursor:pointer;list-style:none;font-family:"Cormorant Garamond",Georgia,serif;font-size:1.3rem;font-weight:600;color:#1d140e;display:flex;justify-content:space-between;gap:1rem}
  .sgc-faq summary::-webkit-details-marker{display:none}
  .sgc-faq summary::after{content:"+";color:#C79D5B;font-size:1.5rem;line-height:1}
  .sgc-faq details[open] summary::after{content:"–"}
  .sgc-faq details p{margin:.75rem 0 0}
  .sgc-footer-local{font-family:Outfit,system-ui,sans-serif;font-size:.85rem;line-height:1.6;opacity:.85;text-align:center;margin:1rem auto 0;padding:0 1rem;max-width:900px}
  .sgc-footer-local a{color:inherit;text-decoration:underline;text-underline-offset:3px}
  `;

  function ensureStyle() {
    if (document.getElementById('sgc-local-seo-style')) return;
    const style = document.createElement('style');
    style.id = 'sgc-local-seo-style';
    style.textContent = CSS;
    document.head.appendChild(style);
  }

  function homeSectionHTML() {
    const faqs = HOME_FAQS.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('');
    const towns = TOWNS.map((t) => `<li>${esc(t)}</li>`).join('');
    return `
      <div class="sgc-local__inner sgc-local__grid">
        <div>
          <span class="section-label">Proudly Okotoks-based</span>
          <div class="gold-rule mt-3"></div>
          <h2>Your local marketing partner in Okotoks &amp; the Foothills</h2>
          <p>Sharp Growth Co. is based right here in Okotoks. I help small businesses across Okotoks, Calgary and the Foothills get found online, look polished, and turn attention into customers with <a href="/services/#website-design">custom website design</a>, <a href="/services/#social-media-management">social media management</a>, content creation and branding.</p>
          <p>As a proud member of the Okotoks Chamber of Commerce, I'm invested in seeing local businesses thrive.</p>
          <ul class="sgc-local__towns" aria-label="Areas served">${towns}</ul>
          <p><a href="/packages/">See packages &amp; pricing</a> · <a href="/contact/">Book a free consultation</a></p>
        </div>
        <div class="sgc-faq">
          <span class="section-label">FAQ</span>
          <div class="gold-rule mt-3"></div>
          <h2>Questions local businesses ask</h2>
          ${faqs}
        </div>
      </div>`;
  }

  function ensureHomeSection() {
    if (path() !== '/') return;
    if (document.getElementById('sgc-local-seo')) return;
    const tags = document.querySelector('.sgc-business-tags-section');
    if (!tags || !tags.parentNode) return;
    const section = document.createElement('section');
    section.id = 'sgc-local-seo';
    section.className = 'sgc-local';
    section.setAttribute('aria-labelledby', 'sgc-local-heading');
    section.innerHTML = homeSectionHTML();
    section.querySelector('h2').id = 'sgc-local-heading';
    tags.parentNode.insertBefore(section, tags.nextSibling);
  }

  function ensureFooterLine() {
    const footer = document.querySelector('footer');
    if (!footer || footer.querySelector('.sgc-footer-local')) return;
    const line = document.createElement('p');
    line.className = 'sgc-footer-local';
    line.innerHTML = `Based in Okotoks, Alberta · Serving Okotoks, Calgary, High River &amp; the Foothills · <a href="mailto:${EMAIL}">${EMAIL}</a> · Proud member of the Okotoks Chamber of Commerce`;
    const bottom = footer.querySelector('.footer-bottom');
    if (bottom) bottom.parentNode.insertBefore(line, bottom);
    else footer.appendChild(line);
  }

  function apply() {
    ensureStyle();
    ensureHomeSection();
    ensureFooterLine();
  }

  let queued = false;
  const schedule = () => {
    if (queued) return;
    queued = true;
    window.requestAnimationFrame(() => { queued = false; apply(); });
  };

  document.addEventListener('DOMContentLoaded', schedule, { once: true });
  window.addEventListener('load', schedule);
  new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true });
  schedule();
})();
