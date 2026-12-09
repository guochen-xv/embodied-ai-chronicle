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
  // Local files cannot supply the HTTP referrer required by YouTube.
  if (!['http:', 'https:'].includes(location.protocol)) {
    for (const link of document.querySelectorAll('.playFilm[data-kind="embed"]')) {
      if (!new URL(link.dataset.stream).hostname.endsWith('youtube-nocookie.com')) continue;
      link.target = '_blank';
      link.rel = 'noopener';
      link.removeAttribute('aria-expanded');
      link.removeAttribute('aria-controls');
      link.append(' · YouTube ↗');
    }
  }
  let active;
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
  function close() {
    if (!active) return;
    const {link, box, engine, media} = active;
    active = null;
    if (engine) engine.destroy();
    if (media instanceof HTMLVideoElement) {
      media.pause();
      media.removeAttribute('src');
      media.load();
    }
    box.replaceChildren();
    box.hidden = true;
    link.setAttribute('aria-expanded', 'false');
  }
  async function open(link) {
    const box = document.getElementById(link.getAttribute('aria-controls'));
    const state = active = {box, link};
    box.hidden = false;
    link.setAttribute('aria-expanded', 'true');
    const name = link.textContent.trim();
    const url = link.dataset.stream;
    const kind = link.dataset.kind;
    function failed() {
      if (active !== state || box.querySelector('.playerError')) return;
      const note = document.createElement('p');
      note.className = 'playerError';
      note.setAttribute('role', 'status');
      note.textContent = '片源暂时无法载入，可从下方「原片」打开。';
      box.append(note);
    }
    if (kind === 'embed') {
      const frame = document.createElement('iframe');
      frame.title = name;
      frame.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
      frame.allowFullscreen = true;
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      frame.src = url;
      box.append(frame);
      return;
    }
    const video = state.media = document.createElement('video');
    video.controls = true;
    video.playsInline = true;
    video.autoplay = true;
    video.setAttribute('aria-label', name);
    video.addEventListener('error', failed);
    box.append(video);
    if (kind === 'hls' && !video.canPlayType('application/vnd.apple.mpegurl')) {
      try {
        const Hls = await loadHls();
        if (state !== active) return;
        if (!Hls.isSupported()) { failed(); return; }
        const engine = state.engine = new Hls();
        engine.on(Hls.Events.ERROR, (event, details) => { if (details.fatal) failed(); });
        engine.loadSource(url);
        engine.attachMedia(video);
      } catch { failed(); }
    } else {
      video.src = url;
      video.play().catch(err => {
        if (err.name !== 'NotAllowedError' && err.name !== 'AbortError') failed();
      });
    }
  }
  document.addEventListener('click', event => {
    const link = event.target.closest('.playFilm');
    if (!link || link.target === '_blank' || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    const same = active?.link === link;
    close();
    if (!same) {
      open(link);
      try { history.replaceState(null, '', '#' + link.closest('figure').id); } catch {}
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && active) {
      active.link.focus();
      close();
    }
  });
  window.addEventListener('pagehide', close);
})();
