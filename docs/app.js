(() => {
  'use strict';

  // Paste your approved Chrome Web Store URL here to activate all Add to Chrome buttons:
  const CHROME_STORE_URL = '';

  function isValidChromeStoreUrl(raw) {
    if (typeof raw !== 'string' || !raw.trim()) return false;
    try {
      const parsed = new URL(raw.trim());
      if (parsed.protocol !== 'https:') return false;
      return (
        parsed.hostname === 'chromewebstore.google.com' ||
        (parsed.hostname === 'chrome.google.com' &&
          parsed.pathname.startsWith('/webstore/'))
      );
    } catch {
      return false;
    }
  }

  const noticeEl = document.getElementById('page-notice');
  const noticeTitle = document.getElementById('page-notice-title');
  const noticeSub = document.getElementById('page-notice-sub');
  const storeStatusText = document.getElementById('store-status-text');
  const storeButtons = Array.from(document.querySelectorAll('.store-cta'));

  let noticeTimer = null;
  let revealObserver = null;
  let animObserver = null;

  function showNotice(title, sub) {
    if (!noticeEl || !noticeTitle || !noticeSub) return;
    noticeTitle.textContent = title;
    noticeSub.textContent = sub;
    noticeEl.classList.add('visible');
    if (noticeTimer !== null) {
      window.clearTimeout(noticeTimer);
    }
    noticeTimer = window.setTimeout(() => {
      noticeTimer = null;
      noticeEl.classList.remove('visible');
    }, 3800);
  }

  const validStoreUrl = isValidChromeStoreUrl(CHROME_STORE_URL)
    ? CHROME_STORE_URL.trim()
    : '';

  if (validStoreUrl && storeStatusText) {
    storeStatusText.textContent = 'Available on Chrome Web Store';
  }

  function onStoreCtaClick() {
    if (validStoreUrl) {
      window.open(validStoreUrl, '_blank', 'noopener,noreferrer');
    } else {
      showNotice(
        'Chrome Web Store listing pending review',
        'Once approved, this button will link straight to the Chrome Web Store page.'
      );
    }
  }

  for (const btn of storeButtons) {
    btn.addEventListener('click', onStoreCtaClick);
  }

  // Subtle one-time scroll reveal with automatic observer disconnect
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  if (revealEls.length > 0) {
    if ('IntersectionObserver' in window) {
      let remaining = revealEls.length;
      revealObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add('in');
            revealObserver.unobserve(entry.target);
            remaining -= 1;
            if (remaining <= 0) {
              revealObserver.disconnect();
              revealObserver = null;
            }
          }
        },
        { threshold: 0.1 }
      );
      for (const el of revealEls) {
        revealObserver.observe(el);
      }
    } else {
      for (const el of revealEls) {
        el.classList.add('in');
      }
    }
  }

  // Pause off-screen CSS animations to keep idle CPU/GPU usage near zero
  const animStages = Array.from(document.querySelectorAll('[data-anim-stage]'));
  if (animStages.length > 0 && 'IntersectionObserver' in window) {
    animObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.classList.toggle('is-visible', entry.isIntersecting);
        }
      },
      { threshold: 0.05 }
    );
    for (const stage of animStages) {
      animObserver.observe(stage);
    }
  } else {
    for (const stage of animStages) {
      stage.classList.add('is-visible');
    }
  }

  // Pause all animations when tab is hidden
  function onVisibilityChange() {
    document.documentElement.classList.toggle('page-hidden', document.hidden);
  }
  document.addEventListener('visibilitychange', onVisibilityChange);
  onVisibilityChange();

  // Clean up timers and observers on pagehide (bfcache friendly, zero leaks)
  function onPageHide() {
    if (noticeTimer !== null) {
      window.clearTimeout(noticeTimer);
      noticeTimer = null;
    }
    if (revealObserver) {
      revealObserver.disconnect();
      revealObserver = null;
    }
    if (animObserver) {
      animObserver.disconnect();
      animObserver = null;
    }
    document.removeEventListener('visibilitychange', onVisibilityChange);
    for (const btn of storeButtons) {
      btn.removeEventListener('click', onStoreCtaClick);
    }
  }

  window.addEventListener('pagehide', onPageHide, { once: true });
})();
