'use strict';
(() => {
  const form = document.querySelector('.tools');
  if (form) {
    const groups = [...document.querySelectorAll('.listing')];
    const pillButtons = [...document.querySelectorAll('.trackPills button[data-track]')];
    let activeTrack = '';
    function filter() {
      const words = form.elements.q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
      let count = 0;
      for (const group of groups) {
        let visible = 0;
        for (const row of group.querySelectorAll('li')) {
          const tracks = (row.dataset.tracks || '').split(/\s+/).filter(Boolean);
          const matches = words.every(w => (row.dataset.search+' '+row.textContent.toLowerCase()).includes(w)) &&
            (!form.elements.field.value || group.dataset.field === form.elements.field.value) &&
            (!form.elements.market.value || row.dataset.market === form.elements.market.value) &&
            (!activeTrack || tracks.includes(activeTrack));
          row.hidden = !matches;
          if (matches) visible++;
        }
        group.hidden = !visible;
        count += visible;
      }
      document.querySelector('.count').textContent = count + ' 家企业';
      document.querySelector('.empty').hidden = count > 0;
    }
    for (const btn of pillButtons) {
      btn.addEventListener('click', () => {
        activeTrack = btn.dataset.track || '';
        for (const b of pillButtons) b.setAttribute('aria-pressed', String(b === btn));
        filter();
      });
    }
    form.addEventListener('input', filter);
    form.addEventListener('change', filter);
    form.addEventListener('submit', e => e.preventDefault());
    form.addEventListener('reset', () => {
      activeTrack = '';
      for (const b of pillButtons) b.setAttribute('aria-pressed', String((b.dataset.track || '') === ''));
      requestAnimationFrame(filter);
    });
    window.addEventListener('pageshow', filter);
    filter();
  }
  const isHttp = ['http:', 'https:'].includes(location.protocol);
  let hlsLibrary;
  function loadHls() {
    if (!hlsLibrary) {
      hlsLibrary = new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = '../assets/vendor/hls/hls.light.min.js';
        script.onload = () => resolve(window.Hls);
        script.onerror = () => { script.remove(); hlsLibrary = null; reject(); };
        document.head.append(script);
      });
    }
    return hlsLibrary;
  }
  function stripAutoplay(url) {
    try {
      const u = new URL(url);
      u.searchParams.delete('autoplay');
      return u.toString();
    } catch { return url; }
  }
  function extractYoutubeId(url) {
    try {
      const u = new URL(url);
      if (u.hostname.includes('youtube')) {
        if (u.pathname.startsWith('/embed/')) return u.pathname.split('/')[2];
        return u.searchParams.get('v');
      }
      if (u.hostname === 'youtu.be') return u.pathname.slice(1);
    } catch {}
    return null;
  }
  async function mountInline(link) {
    const controlsId = link.getAttribute('aria-controls');
    const box = controlsId ? document.getElementById(controlsId) : link.parentElement.querySelector('.screen');
    if (!box) return;
    const name = link.textContent.replace(/^[▶▾]\s*/, '').trim();
    const url = link.dataset.stream;
    const kind = link.dataset.kind;
    box.hidden = false;
    link.classList.add('inlineTitle');
    link.removeAttribute('aria-expanded');
    link.removeAttribute('aria-controls');
    const mark = link.querySelector('.playMark');
    if (mark) mark.hidden = true;
    link.addEventListener('click', e => {
      if (!link.target) e.preventDefault();
    });

    function failed() {
      if (box.querySelector('.playerError')) return;
      const note = document.createElement('p');
      note.className = 'playerError';
      note.setAttribute('role', 'status');
      note.textContent = '片源暂时无法载入，可从下方「原片」打开。';
      box.append(note);
    }

    if (kind === 'embed') {
      const ytId = extractYoutubeId(url) || extractYoutubeId(link.href);
      if (!isHttp && ytId) {
        // Local file:// cannot supply HTTP referrer required by YouTube embeds; render a 16:9 poster card.
        const card = document.createElement('a');
        card.className = 'ytPosterCard';
        card.href = link.href;
        card.target = '_blank';
        card.rel = 'noopener noreferrer';
        card.setAttribute('aria-label', name + ' (YouTube)');
        const img = document.createElement('img');
        img.loading = 'lazy';
        img.src = 'https://i.ytimg.com/vi/' + ytId + '/hqdefault.jpg';
        img.alt = name;
        const badge = document.createElement('span');
        badge.className = 'ytPlayBadge';
        badge.textContent = '▶ YouTube ↗';
        card.append(img, badge);
        box.append(card);
        return;
      }
      const frame = document.createElement('iframe');
      frame.title = name;
      frame.loading = 'lazy';
      frame.allow = 'encrypted-media; fullscreen; picture-in-picture';
      frame.allowFullscreen = true;
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      frame.src = stripAutoplay(url);
      box.append(frame);
      return;
    }

    const video = document.createElement('video');
    video.controls = true;
    video.playsInline = true;
    video.preload = 'metadata';
    video.setAttribute('aria-label', name);
    video.addEventListener('error', failed);
    box.append(video);

    if (kind === 'hls' && !video.canPlayType('application/vnd.apple.mpegurl')) {
      try {
        const Hls = await loadHls();
        if (!Hls.isSupported()) { failed(); return; }
        const engine = new Hls({ autoStartLoad: false });
        engine.on(Hls.Events.ERROR, (event, details) => { if (details.fatal) failed(); });
        engine.loadSource(url);
        engine.attachMedia(video);
        video.addEventListener('play', () => engine.startLoad(), { once: true });
      } catch { failed(); }
    } else {
      video.src = url;
    }
  }

  for (const link of document.querySelectorAll('.playFilm')) {
    mountInline(link);
  }
})();
