// Keep previously shared links working when an example moves to its own page.
(() => {
  const main = document.querySelector('main[data-guide]');
  if (!main) return;
  if (main.dataset.guide === 'the-321-retirement-plan') {
    const work = ['how-we-start','intro-call','retirement-review','questions-call','year-one',
      'planning-year','year-walk','year-one-heading','changing-advisors','changing-heading','refill','spouse','tax-check'];
    const fees = ['fees','our-prices','fee-example'];
    function followOldLink() {
      const id = location.hash.slice(1);
      const slug = fees.includes(id) ? 'services-and-fees' : work.includes(id) ? 'how-we-work' : '';
      if (!slug) return false;
      const target = new URL('../' + slug + '/', location.href);
      target.search = location.search;
      if (!['fees','how-we-start'].includes(id)) target.hash = id;
      location.replace(target.href);
      return true;
    }
    if (followOldLink()) return;
    addEventListener('hashchange', followOldLink);
    const group = main.querySelector('.choose-example');
    const choices = [...group.querySelectorAll('button')];
    function show(selected, useTopic = true) {
      for (const button of choices) {
        const active = button === selected;
        button.setAttribute('aria-pressed', String(active));
        document.getElementById(button.getAttribute('aria-controls')).hidden = !active;
      }
      if (!useTopic) return;
      const call = document.getElementById(selected.getAttribute('aria-controls')).querySelector('a');
      main.querySelector('#next-step .btn').href = call.href;
    }
    const requested = new URLSearchParams(location.search).get('decision');
    const fromLink = () => choices.find(b => ['#case-', '#question-'].some(p => location.hash === p + b.dataset.case));
    const initial = fromLink() || choices.find(b => b.dataset.case === requested);
    // A default example doesn't tell us what this person wants to discuss.
    show(initial || choices[0], Boolean(initial));
    addEventListener('hashchange', () => {const button = fromLink(); if (button) show(button);});
    group.hidden = false;
    for (const button of choices) button.addEventListener('click', () => {
      show(button);
      const url = new URL(location.href);
      url.searchParams.set('decision', button.dataset.case);
      url.hash = 'decision-process';
      history.replaceState(history.state, '', url);
    });
  }

  if (main.dataset.guide === 'how-we-work') {
    const kind = window.yfyExample || 'couple';
    const choice = main.querySelector('.year-choice a[href*="example=' + kind + '"]');
    if (choice) choice.setAttribute('aria-current','page');
    const template = document.getElementById('year-' + kind);
    if (template) {
      const walk = document.getElementById('year-walk');
      walk.replaceChildren(template.content.cloneNode(true));
      walk.querySelector('p').id = 'year-one-heading';
      walk.parentElement.querySelector('a[href*="topic=management"]').textContent = 'Talk about managing my investments →';
      document.dispatchEvent(new Event('yfy:journey'));
    }
  }
})();