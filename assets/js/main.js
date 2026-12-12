(() => {
  const header = document.querySelector('.site-header');
  const languageButtons = [...document.querySelectorAll('[data-language]')];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let language = 'tr';
  try {
    language = localStorage.getItem('rushdev-language') === 'en' ? 'en' : 'tr';
  } catch (_) { /* Use Turkish if browser storage is unavailable. */ }

  const setLanguage = (nextLanguage) => {
    language = nextLanguage;
    document.documentElement.lang = language;
    document.querySelectorAll('[data-tr][data-en]').forEach((element) => {
      element.textContent = element.dataset[language];
    });
    languageButtons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.language === language));
    });
    try { localStorage.setItem('rushdev-language', language); } catch (_) { /* Keep language for this visit if storage is unavailable. */ }
  };

  languageButtons.forEach((button) => button.addEventListener('click', () => setLanguage(button.dataset.language)));
  setLanguage(language);

  // Header gets a solid background once the page scrolls.
  const onScroll = () => header?.classList.toggle('scrolled', window.scrollY > 20);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Fade elements in as they enter the viewport; stagger siblings in the same grid.
  const revealItems = [...document.querySelectorAll('.reveal')];
  revealItems.forEach((item) => {
    const siblings = [...item.parentElement.children].filter((el) => el.classList.contains('reveal'));
    const index = siblings.indexOf(item);
    if (item.classList.contains('card')) item.style.setProperty('--delay', `${Math.min(index, 5) * 0.07}s`);
  });
  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  // Card spotlight that follows the cursor.
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.card').forEach((card) => {
      card.addEventListener('pointermove', (event) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
        card.style.setProperty('--my', `${event.clientY - rect.top}px`);
      });
    });
  }

  const year = document.querySelector('#year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
