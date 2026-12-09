/* Sharp Growth Co. — homepage "Why Sharp Growth Co." photo sizing (Dec 2026)
   On laptop/desktop, where the photo sits beside the text, the photo is scaled down (keeping its
   proportions, no cropping) so its bottom edge lines up with the bottom of the "Book a Consultation"
   button. It only ever makes the photo smaller, never larger. Phones (stacked layout) are unchanged. */
(() => {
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
