// Only campaign labels go to the calendar. Keep them in this tab for the visit.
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
  const selectedExample = query.get('example');
  main.querySelectorAll('.example-links a[data-example]').forEach(link => {
    if (link.dataset.example === selectedExample) {
      link.setAttribute('aria-current', 'true');
      const item = link.closest('li');
      item.parentElement.prepend(item);
    }
  });
  const video = main.querySelector('.review-film');
  const track = (event, context, extra = {}) => {
    (window.dataLayer = window.dataLayer || []).push({event, context, ...labels, ...extra});
  };
  if (video) {
    video.addEventListener('play', () => track('walkthrough_started', 'home'), {once:true});
    video.closest('details').addEventListener('toggle', e => {
      if (!e.target.open) video.pause();
    });
  }
  const review = document.getElementById('sample-review');
  if (review) review.addEventListener('toggle', () => {
    if (review.open) track('sample_opened', 'home');
  });
  document.addEventListener('click', e => {
    const link = e.target.closest('a');
    if (!link) return;
    if (link.origin === location.origin && link.pathname.endsWith('/book-a-call/')) {
      const placement = link.closest('header, footer, [id="next-step"], .opinion, section.tool, details, main');
      const context = placement?.id || placement?.tagName.toLowerCase() || 'site';
      const selected = new URL(link.href).searchParams.get('topic');
      const topic = ['family', 'income', 'roth', 'management', 'diy', 'solo', 'rmd', 'social-security'].includes(selected) ? selected : 'retirement';
      track('booking_clicked', context, {topic});
    } else if (link.hasAttribute('data-resume')) {
      track('questions_call_request_click', 'review');
    } else if (link.closest('.personal-paths')) {
      track('guide_open_click', link.pathname.split('/').filter(Boolean).pop());
    } else if (link.pathname.endsWith('/sample-review.pdf')) {
      track('guide_download_click', 'sample');
    } else if (link.closest('.copy-request')) {
      const action = link.hasAttribute('download') ? 'guide_download_click' :
        link.hasAttribute('data-follow-up') ? 'follow_up_request_click' : 'copy_requested_click';
      track(action, link.closest('.copy-request').dataset.guide);
    }
  });
})();
