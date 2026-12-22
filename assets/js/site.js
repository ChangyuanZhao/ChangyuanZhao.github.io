(() => {
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#site-nav');
  const small = matchMedia('(max-width: 50rem)');

  function setMenu(open) {
    menu.hidden = !small.matches;
    menu.setAttribute('aria-expanded', String(open));
    nav.hidden = small.matches && !open;
  }

  setMenu(false);
  small.addEventListener('change', () => setMenu(false));
  menu.addEventListener('click', () => setMenu(nav.hidden));
  document.addEventListener('click', event => {
    if (small.matches && !nav.hidden && !menu.contains(event.target)) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && small.matches && !nav.hidden) {
      setMenu(false);
      menu.focus();
    }
  });
  document.addEventListener('focusin', event => {
    if (small.matches && !event.target.closest('.masthead')) setMenu(false);
  });

  // Keep section links and the browser's own Back / Forward behavior.
  const sections = [...document.querySelectorAll('main > section[id]')];
  if (sections.length) {
    const revision = new URL(document.currentScript.src).search;
    const checkView = async () => {
      const token = location.hash.match(/^#~([A-Za-z0-9_-]{43})$/)?.[1];
      if (token) history.replaceState(history.state, '', location.pathname + location.search);
      if (!token) {
        try { if (!localStorage.getItem('personal-view')) return; }
        catch { return; }
      }
      const view = await import('./personal.js' + revision);
      if (token) view.openLink(token);
    };
    checkView();
    window.addEventListener('hashchange', checkView);

    const anchors = [...nav.querySelectorAll('a[href*="#"]')];
    const highlight = () => {
      let active = sections[0];
      const start = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) + 1;
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= start) active = section;
      }
      if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        active = sections[sections.length - 1];
      }
      for (const link of anchors) {
        if (link.hash === '#' + active.id) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      }
    };
    highlight();
    window.addEventListener('pageshow', highlight);
    window.addEventListener('scroll', highlight, { passive: true });
    window.addEventListener('resize', highlight);
    document.querySelector('.earlier-news')?.addEventListener('toggle', highlight);
  }

  const filters = document.querySelector('#paper-filters');
  if (!filters) return;

  const query = filters.querySelector('input');
  const status = filters.querySelector('.filter-status');
  const groups = [...document.querySelectorAll('.paper-group')];
  const years = [...document.querySelectorAll('.paper-year')];
  const papers = [...document.querySelectorAll('.paper')].map(element => ({
    element,
    type: element.closest('.paper-group').dataset.type,
    year: element.closest('.paper-year').dataset.year,
    text: [...element.querySelectorAll('h4, .authors, .venue, .venue-short')]
      .map(part => part.textContent).join(' ').toLowerCase()
  }));

  for (const button of document.querySelectorAll('.author-toggle')) {
    const extra = button.parentElement.querySelector('.author-tail');
    const label = button.textContent;
    extra.hidden = true;
    button.hidden = false;
    button.addEventListener('click', () => {
      extra.hidden = !extra.hidden;
      button.textContent = extra.hidden ? label : 'Show less';
      button.setAttribute('aria-expanded', String(!extra.hidden));
    });
  }

  function filterPapers() {
    const terms = query.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const type = filters.elements.type.value;
    const year = filters.elements.year.value;
    let count = 0;
    for (const paper of papers) {
      const match = (!type || type === paper.type) && (!year || year === paper.year)
        && terms.every(term => paper.text.includes(term));
      paper.element.hidden = !match;
      if (match) count++;
    }
    for (const block of years) block.hidden = !block.querySelector('.paper:not([hidden])');
    for (const group of groups) group.hidden = !group.querySelector('.paper-year:not([hidden])');
    status.hidden = !(terms.length || type || year);
    status.querySelector('[role="status"]').textContent = count
      ? count + (count === 1 ? ' paper' : ' papers') + ' found' : 'No matching papers.';
  }

  filters.hidden = false;
  filters.addEventListener('submit', event => event.preventDefault());
  filters.addEventListener('input', filterPapers);
  filters.addEventListener('reset', () => {
    requestAnimationFrame(filterPapers);
    query.focus();
  });
  window.addEventListener('pageshow', filterPapers);
  filterPapers();
})();
