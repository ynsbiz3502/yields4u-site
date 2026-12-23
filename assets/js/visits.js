// Keep campaign labels in this tab. Only allow predefined journey and appointment topics.
(() => {
  const query = new URLSearchParams(location.search);
  const storageKey = 'yields4u:campaign';
  const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'];
  function campaign(params) {
    const result = {};
    for (const key of keys) {
      const value = params.get(key);
      if (value && /^[a-z0-9][a-z0-9 _.-]{0,63}$/i.test(value)) result[key] = value;
    }
    return result;
  }
  let labels = campaign(query);
  try {
    if (Object.keys(labels).length) {
      sessionStorage.setItem(storageKey, new URLSearchParams(labels).toString());
    } else {
      labels = campaign(new URLSearchParams(sessionStorage.getItem(storageKey) || ''));
    }
  } catch (_) { /* The current link still works when storage is disabled. */ }
  window.yfyCampaign = labels;

  const main = document.getElementById('main');
  const topics = {couple:'family', investor:'diy', solo:'solo'};
  const examples = {family:'couple', diy:'investor', solo:'solo'};
  const requested = query.get('example');
  const isBooking = location.pathname.endsWith('/book-a-call/');
  const topic = query.get('topic');
  const selectedExample = main.dataset.journey ||
    (isBooking && Object.hasOwn(examples, topic) ? examples[topic] :
    Object.hasOwn(topics, requested) ? requested : location.hash === '#stress-test' ? 'investor' : '');
  window.yfyExample = selectedExample;
  const suffix = selectedExample && selectedExample !== 'couple' ? selectedExample + '/' : '';
  // Only an explicit return from the Questions Call starts a proposal review.
  const proposal = main.querySelector('.route-proposal a, a[data-proposal]');
  const inReview = !!proposal && query.get('from') === 'review';
  // Carry context on relevant links only. A fresh visit has no saved preference.
  const worksheet = document.body.classList.contains('free-plan');
  const questionnaire = document.body.classList.contains('quick-plan');
  function connectLinks() {
    document.querySelectorAll('a[href]').forEach(link => {
      const dest = new URL(link.href);
      if (dest.origin !== location.origin || !/^https?:$/.test(dest.protocol)) return;
      const path = dest.pathname;
      if ((worksheet || questionnaire) && path.endsWith('/book-a-call/')) {
        // Keep any work in progress open. Only the worksheet has a plan to discuss already.
        if (worksheet) dest.searchParams.set('topic', '321');
        Object.entries(labels).forEach(([key, value]) => dest.searchParams.set(key, value));
        link.href = dest.href;
        link.target = '_blank';
        link.rel = 'noopener';
        return;
      }
      if (inReview && (path.endsWith('/compare-fees/') || link.matches('[data-after], .year-choice a'))) {
        dest.searchParams.set('from','review');
        link.href = dest.href;
      }
      if (link.matches('[data-sheet], [data-compare], [data-after]')) {
        if (!selectedExample && link.closest('#stress-test')) return;
        if (link.matches('[data-after]') && link.closest('#questions')) dest.searchParams.set('from','review');
        dest.pathname = path.replace(/(decision-sheet|sample-review|after-your-review)\/(?:solo\/|investor\/)?$/, '$1/' + suffix);
        link.href = dest.href;
        return;
      }
      if (!selectedExample || dest.searchParams.has('example') || link.getAttribute('href').startsWith('#')) return;
      if (path.endsWith('/book-a-call/')) {
        if (!dest.searchParams.has('topic')) dest.searchParams.set('topic', topics[selectedExample]);
      } else if (!/\/(before-we-meet|the-321-retirement-plan|retirement-tools|about|frequently-asked-questions|compare-fees)\/$/.test(path)) return;
      dest.searchParams.set('example',selectedExample);
      link.href = dest.href;
    });
  }
  connectLinks();
  document.addEventListener('yfy:journey',connectLinks);
  if (inReview) {
    proposal.className = 'btn btn--gold';
    if (proposal.hasAttribute('data-proposal')) {
      proposal.textContent = 'Go over my written proposal →';
      proposal.parentElement.querySelector('[data-intro]').hidden = true;
      proposal.parentElement.prepend(proposal);
    }
  }
  // Comparing fees or reading a sample does not select a service.
  const questions = main.querySelector('details#questions');
  const headers = [...document.querySelectorAll('.mobile-call, .nav__book')].map(link => ({
    link, href:link.href, text:link.textContent, label:link.getAttribute('aria-label')
  }));
  function updateHeader() {
    for (const {link, href, text, label} of headers) {
      const compact = link.classList.contains('mobile-call');
      if (inReview) {
        link.href = proposal.href;
        link.textContent = compact ? 'Your proposal' : 'Go over your proposal';
        link.setAttribute('aria-label', 'Go over your written proposal');
      } else if (questions?.open) {
        link.href = '#questions';
        link.textContent = compact ? 'Your review' : 'Your Questions Call';
        link.setAttribute('aria-label','Your Questions Call and proposal');
      } else {
        link.href = href;
        link.textContent = text;
        if (label) link.setAttribute('aria-label',label);
        else link.removeAttribute('aria-label');
      }
    }
  }
  questions?.addEventListener('toggle',updateHeader);
  window.addEventListener('hashchange',updateHeader);
  document.addEventListener('yfy:journey',updateHeader);
  updateHeader();
  main.querySelectorAll('.example-links a[data-example]').forEach(link => {
    if (link.dataset.example === selectedExample) {
      link.setAttribute('aria-current', 'true');
      const item = link.closest('li');
      item.parentElement.prepend(item);
    }
  });
  const track = (event, context, extra = {}) => {
    (window.dataLayer = window.dataLayer || []).push({event, context, ...labels, ...extra});
  };
  main.querySelectorAll('details[data-listen]').forEach(panel => {
    const player = panel.querySelector('audio');
    player.addEventListener('play', () => track('episode_started', selectedExample), {once:true});
    panel.addEventListener('toggle', () => { if (!panel.open) player.pause(); });
  });
  if (document.body.classList.contains('review-page')) {
    track('sample_review_view', selectedExample);
  }
  if (document.body.classList.contains('case-page')) {
    track('completed_example_view', selectedExample);
    main.querySelector('[data-change]').addEventListener('toggle', e => {
      if (e.target.open) track('assumption_opened', selectedExample);
    });
  }
  const video = main.querySelector('.review-film');
  if (video) {
    video.addEventListener('play', () => track('walkthrough_started', 'resources'), {once:true});
    video.closest('details').addEventListener('toggle', e => {
      if (!e.target.open) video.pause();
    });
  }
  const review = document.getElementById('sample-review');
  if (review) review.addEventListener('toggle', () => {
    if (review.open) track('sample_opened', 'resources');
  });
  document.addEventListener('click', e => {
    const link = e.target.closest('a');
    if (!link) return;
    if (link.origin === location.origin && link.pathname.endsWith('/book-a-call/')) {
      const placement = link.closest('header, footer, [id="next-step"], .opinion, section.tool, details, main');
      const context = placement?.id || placement?.tagName.toLowerCase() || 'site';
      const selected = new URL(link.href).searchParams.get('topic');
      const topic = ['321', 'family', 'income', 'roth', 'management', 'planning', 'diy', 'solo', 'rmd', 'social-security'].includes(selected) ? selected : 'retirement';
      track('booking_clicked', context, {topic, example:selectedExample});
    } else if (link.origin === location.origin && /\/(?:60-second|free-321)-retirement-plan\/$/.test(link.pathname)) {
      const source = document.body.classList.contains('home') ? 'home' : location.pathname.split('/').filter(Boolean).pop();
      track('plan_321_click', link.closest('footer') ? 'footer' : source, {
        destination: link.pathname.endsWith('/60-second-retirement-plan/') ? 'typeform' : 'worksheet'
      });
    } else if (link.origin === location.origin && /\/sample-review\/(?:investor\/|solo\/)?$/.test(link.pathname) && link.pathname !== location.pathname) {
      track('sample_review_click', selectedExample || (location.pathname.endsWith('/resources/') ? 'resources' : 'site'));
    } else if (link.protocol === 'tel:' || link.hasAttribute('data-callback')) {
      track(link.protocol === 'tel:' ? 'office_phone_click' : 'callback_draft_click', selectedExample || 'site');
    } else if (link.hasAttribute('data-one-email')) {
      track('single_follow_up_draft_click', selectedExample || 'review');
    } else if (link.hasAttribute('data-fit')) {
      track('state_question_draft_click', selectedExample || 'site');
    } else if (link.origin === location.origin && link.pathname.endsWith('/compare-fees/')) {
      track('compare_fees_click', selectedExample || 'site');
    } else if (link.pathname.endsWith('/phone-list.pdf')) {
      track('phone_list_download_click', selectedExample || 'solo');
    } else if (link.hasAttribute('data-proposal')) {
      track('proposal_draft_click', selectedExample || 'review');
    } else if (link.hasAttribute('data-resume')) {
      track('questions_call_request_click', selectedExample || 'review');
    } else if (link.closest('.personal-paths') && !link.classList.contains('compare-path')) {
      track('guide_open_click', link.pathname.split('/').filter(Boolean).pop());
    } else if (link.origin === location.origin && link.pathname.includes('/after-your-review/')) {
      track('completed_example_click', selectedExample || 'site');
    } else if (/\/(sample|decision|after)-[a-z]+\.pdf$/.test(link.pathname)) {
      track('guide_download_click', selectedExample || 'sample');
    } else if (link.closest('.copy-request')) {
      const action = link.hasAttribute('download') ? 'guide_download_click' :
        link.hasAttribute('data-follow-up') ? 'follow_up_request_click' : 'copy_requested_click';
      track(action, link.closest('.copy-request').dataset.guide);
    }
  });
})();
