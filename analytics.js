(() => {
  'use strict';

  // Keep preview, file:// and local development traffic out of the GA4 property.
  if (location.origin !== 'https://vidhurapolgolla.github.io') return;

  const measurementId = 'G-ZMFCZ7NLX6';
  const landing = new URL(location.href);
  const debug = landing.searchParams.get('ga_debug') === '1';
  const campaignKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_id', 'utm_content', 'utm_term'];
  const campaign = new URLSearchParams();
  for (const key of campaignKeys) {
    const value = landing.searchParams.get(key);
    if (value && /^[a-z0-9 ._~-]{1,80}$/i.test(value)) campaign.set(key, value);
  }

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  const gtag = window.gtag;
  gtag('js', new Date());
  gtag('config', measurementId, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    ...(debug ? {debug_mode: true} : {})
  });

  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
  document.head.append(tag);

  let lastPath = '';
  let pageContext = {};
  let initialReferrer = '';
  try { initialReferrer = document.referrer ? new URL(document.referrer).origin + '/' : ''; } catch {}

  function event(name, fields = {}) {
    if (!lastPath) return;
    gtag('event', name, {...pageContext, ...fields, send_to: measurementId});
  }

  // Call after rendering a valid route, so the page title belongs to the screen being measured.
  function view(path, type, contentId, details = {}) {
    const page = new URL(path, location.origin);
    const pageKey = page.pathname + page.search + page.hash;
    if (lastPath === pageKey) return;
    const pageReferrer = lastPath ? new URL(lastPath, location.origin).href : initialReferrer;
    if (!lastPath) for (const [key, value] of campaign) page.searchParams.set(key, value);
    pageContext = {
      page_location: page.href,
      page_title: document.title,
      content_type: type,
      ...(contentId ? {content_id: contentId} : {}),
      ...details
    };
    lastPath = pageKey;
    gtag('set', {
      page_location: pageContext.page_location,
      page_title: pageContext.page_title,
      page_referrer: pageReferrer
    });
    event('page_view', {page_referrer: pageReferrer});
    if (type === 'project') event('project_view');
    if (type === 'article') event('article_view');
    if (type === 'lab') event('lab_view');
  }

  window.portfolioAnalytics = {event, view};

  document.addEventListener('click', ({target}) => {
    const link = target.closest?.('a[href]');
    if (!link) return;
    const url = new URL(link.href, location.href);
    if (url.origin === location.origin && /\/Vidhura_Polgolla_CV\.pdf$/i.test(url.pathname)) {
      event('cv_click', {placement: link.closest('#hero') ? 'hero' : 'contact'});
      return;
    }
    if (!link.closest('#cgrid')) return;
    const channel = url.protocol === 'mailto:' ? 'email'
      : url.protocol === 'tel:' ? 'phone'
      : /(^|\.)linkedin\.com$/i.test(url.hostname) ? 'linkedin' : '';
    if (channel) event('contact_click', {channel});
  });

  document.addEventListener('play', ({target}) => {
    if (!target.matches('#detailBody video')) return;
    // Resuming the same video should not generate another start.
    if (target.dataset.analyticsStarted) return;
    target.dataset.analyticsStarted = 'true';
    event('project_video_start');
  }, true);
})();
