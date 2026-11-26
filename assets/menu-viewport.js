/* Keep Blocksy desktop flyouts inside the viewport; retain theme interaction. */
(() => {
  'use strict';
  const selector = 'header.ct-header [data-device="desktop"] .sub-menu';
  const saved = new Map();
  const props = ['top', 'bottom', 'max-height', 'overflow-y', 'position', 'left', 'right'];
  const gap = 12;
  let frame = 0;
  function restore(menu) {
    const values = saved.get(menu);
    if (values) props.forEach((key, i) => {
      const [value, priority] = values[i];
      if (value) menu.style.setProperty(key, value, priority);
      else menu.style.removeProperty(key);
    });
  }
  function fit() {
    frame = 0;
    const menus = [...document.querySelectorAll(selector)];
    // Parents precede children, so measurements include corrected ancestor offsets.
    menus.forEach(menu => {
      restore(menu);
      const rect = menu.getBoundingClientRect();
      const parent = menu.parentElement;
      const desktop = menu.closest('[data-device="desktop"]');
      if (!desktop || !desktop.getBoundingClientRect().width || !rect.width ||
          !(parent.matches(':hover, :focus-within') || parent.classList.contains('ct-active'))) return;
      if (!saved.has(menu)) saved.set(menu, props.map(key => [menu.style.getPropertyValue(key), menu.style.getPropertyPriority(key)]));
      const ancestor = parent.closest('.sub-menu');
      const available = Math.max(48, window.innerHeight - gap - (ancestor ? gap : Math.max(gap, rect.top)));
      // A scrollable parent must not clip its flyout on very short screens.
      if (ancestor && getComputedStyle(ancestor).overflowY === 'auto') {
        menu.style.setProperty('position', 'fixed', 'important');
        menu.style.setProperty('top', rect.top + 'px', 'important');
        menu.style.setProperty('left', Math.max(gap, Math.min(rect.left, innerWidth - gap - rect.width)) + 'px', 'important');
        menu.style.setProperty('right', 'auto', 'important');
        menu.style.setProperty('bottom', 'auto', 'important');
      }
      if (rect.height > available) {
        menu.style.setProperty('max-height', available + 'px', 'important');
        menu.style.setProperty('overflow-y', 'auto', 'important');
      }
      const r = menu.getBoundingClientRect();
      const shift = Math.max(gap, Math.min(r.top, window.innerHeight - gap - r.height)) - r.top;
      if (Math.abs(shift) > 0.5) {
        const top = parseFloat(getComputedStyle(menu).top);
        if (Number.isFinite(top)) {
          menu.style.setProperty('top', (top + shift) + 'px', 'important');
          menu.style.setProperty('bottom', 'auto', 'important');
        }
      }
    });
  }
  function schedule() { if (!frame) frame = requestAnimationFrame(fit); }
  function init() {
    document.querySelectorAll('header.ct-header').forEach(header => {
      header.addEventListener('pointerover', schedule);
      header.addEventListener('pointerout', schedule);
      header.addEventListener('focusin', schedule);
      header.addEventListener('focusout', schedule);
      new MutationObserver(schedule).observe(header, {subtree: true, attributes: true, attributeFilter: ['class', 'aria-expanded'], childList: true});
    });
    window.addEventListener('resize', schedule, {passive: true});
    window.addEventListener('scroll', schedule, {passive: true, capture: true});
    if (window.visualViewport) window.visualViewport.addEventListener('resize', schedule, {passive: true});
    if (document.fonts) document.fonts.ready.then(schedule);
    schedule();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once: true});
  else init();
})();
