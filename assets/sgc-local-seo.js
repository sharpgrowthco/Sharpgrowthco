/* Sharp Growth Co. local SEO content (Dec 2026)
   - Every page: location / contact line in the footer
   (The homepage "Okotoks & Foothills" + FAQ section was removed on Dec 9, 2026 at Jenna's request.)
   - Shares FAQ data with seo-optimization.js (window.SGC_FAQS) so the FAQ schema always matches what visitors see */
(() => {
  const EMAIL = 'SharpGrowthCo@gmail.com';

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

  window.SGC_FAQS = { '/packages': PACKAGES_FAQS };

  const esc = (v) => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  const CSS = `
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

/* Sharp Growth Co. — homepage "Why Sharp Growth Co." photo sizing (Dec 2026)
   On laptop/desktop, where the photo sits beside the text, the photo is scaled down (keeping its
   proportions, no cropping) so its bottom edge lines up with the bottom of the "Book a Consultation"
   button. It only ever makes the photo smaller, never larger. Phones (stacked layout) are unchanged. */
(() => {
  if (window.__sgcFounderPhoto) return; window.__sgcFounderPhoto = true;
  const isHome = () => (window.location.pathname.replace(/\/$/, '') || '/') === '/';
  function align() {
    if (!isHome()) return;
    const img = document.querySelector('img[src*="founder-jenna"]');
    if (!img) return;
    const frame = img.parentElement;          // holds the photo's shadow and hover effect
    const column = frame && frame.parentElement;
    if (!column) return;

    const heading = [...document.querySelectorAll('h2')].find((h) => /Strategic Marketing for Business/i.test(h.textContent));
    const section = heading && heading.closest('section');
    const button = section && [...section.querySelectorAll('a, button')].reverse().find((b) => /book a consultation/i.test(b.textContent));
    if (!button) return;

    const current = parseFloat(frame.style.getPropertyValue('width')) || null;
    const reset = () => { if (current !== null) frame.style.removeProperty('width'); };

    const colRect = column.getBoundingClientRect();
    const btnRect = button.getBoundingClientRect();
    const textRect = heading.parentElement.getBoundingClientRect();

    // side by side only: text starts to the right of the photo, on the same row
    const sideBySide = textRect.left >= colRect.right - 1 && Math.abs(textRect.top - colRect.top) < 120;
    if (!sideBySide || btnRect.height === 0) { reset(); return; }

    const ratio = (img.naturalWidth && img.naturalHeight) ? img.naturalHeight / img.naturalWidth : 1402 / 1038;
    const fullWidth = column.clientWidth;
    const fullHeight = fullWidth * ratio;
    const hover = button.matches(':hover') ? 2 : 0;           // ignore the button's 2px hover lift
    const targetHeight = btnRect.bottom + hover - colRect.top;

    if (targetHeight >= fullHeight - 1 || targetHeight < 200) { reset(); return; }

    const width = Math.round((targetHeight / ratio) * 10) / 10;
    if (current !== null && Math.abs(current - width) < 0.5) return;
    frame.style.setProperty('width', `${width}px`, 'important');
  }

  let queued = false;
  const schedule = () => {
    if (queued) return;
    queued = true;
    window.requestAnimationFrame(() => { queued = false; align(); });
  };

  window.addEventListener('resize', schedule);
  window.addEventListener('load', schedule);
  document.addEventListener('DOMContentLoaded', schedule, { once: true });
  document.addEventListener('load', (e) => { if (e.target && e.target.tagName === 'IMG') schedule(); }, true);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(schedule);
  new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true });
  schedule();
})();
