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
  const video = main.querySelector('.review-film');
  const track = (event, context) => {
    (window.dataLayer = window.dataLayer || []).push({event, context, ...labels});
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
      track('booking_clicked', context);
    } else if (link.closest('.copy-request')) {
      track('copy_requested_click', link.closest('.tool')?.id || 'guide');
    }
  });
})();
