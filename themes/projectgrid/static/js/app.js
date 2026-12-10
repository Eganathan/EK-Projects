(() => {
  document.querySelectorAll('[data-enhanced]').forEach(element => { element.hidden = false; });
  const input = document.querySelector('[data-search]');
  const buttons = [...document.querySelectorAll('button[data-status]')];
  const cards = [...document.querySelectorAll('[data-project]')];
  const langSelect = document.querySelector('[data-lang]');
  let status = 'all';
  const update = () => {
    const terms = input?.value.toLowerCase().trim().split(/\s+/).filter(Boolean) || [];
    let count = 0;
    cards.forEach(card => {
      const lang = langSelect?.value || '';
      card.hidden = !(status === 'all' || status === card.dataset.status) || (lang && !(card.dataset.langs || '').split('|').includes(lang)) || !terms.every(term => card.dataset.searchText.toLowerCase().includes(term));
      if (!card.hidden) count++;
    });
    buttons.forEach(button => { button.setAttribute('aria-pressed', String(button.dataset.status === status)); });
    const result = document.querySelector('[data-results]');
    if (result) result.textContent = `${count} project${count === 1 ? '' : 's'}${terms.length || status !== 'all' || langSelect?.value ? ' found' : ''}`;
    const empty = document.querySelector('[data-empty]');
    if (empty) empty.hidden = count > 0;
  };
  const toggle = document.querySelector('[data-filter-toggle]');
  const setOpen = open => { if (!input || !toggle) return; input.hidden = !open; toggle.setAttribute('aria-expanded', String(open)); if (open) input.focus(); };
  toggle?.addEventListener('click', () => setOpen(input.hidden));
  input?.addEventListener('keydown', event => { if (event.key === 'Escape') { input.value = ''; update(); setOpen(false); toggle.focus(); } });
  input?.addEventListener('input', update);
  langSelect?.addEventListener('change', update);
  buttons.forEach(button => { button.addEventListener('click', () => { status = button.dataset.status; update(); }); });
  document.querySelector('[data-reset]')?.addEventListener('click', () => { input.value = ''; status = 'all'; if (langSelect) langSelect.value = ''; update(); setOpen(true); });
  if (input) update();
})();
// Count-up for the summary numbers (skipped for reduced motion).
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-count]').forEach(el => {
    const end = Number(el.dataset.count);
    if (reduce || !end) return;
    const start = performance.now(), duration = 700;
    const tick = now => {
      const t = Math.min(1, (now - start) / duration);
      el.textContent = Math.round(end * (1 - Math.pow(1 - t, 3)));
      if (t < 1) requestAnimationFrame(tick);
    };
    el.textContent = '0';
    requestAnimationFrame(tick);
  });
})();
