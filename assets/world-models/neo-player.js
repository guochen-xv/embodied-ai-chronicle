(() => {
  const panel = document.querySelector('#neo-tissue .paperMux');
  const button = panel.querySelector('button');
  const poster = panel.querySelector('img');
  const video = panel.querySelector('video');
  const status = panel.querySelector('[role="status"]');
  const url = 'https://stream.mux.com/Z1K5cbFhyXGNVGDU2fWC2f7401yLIhgcMJPpmJ47yuQo.m3u8';
  let engine;

  function reset() {
    if (engine) { engine.destroy(); engine = null; }
    video.pause();
    video.removeAttribute('src');
    video.hidden = true;
    poster.hidden = false;
    button.disabled = false;
    button.hidden = false;
    status.textContent = '视频暂时无法载入。可重试，或打开图注中的 1X 原文。';
  }

  button.addEventListener('click', async () => {
    button.disabled = true;
    status.textContent = '正在载入作者原片…';
    try {
      if (!window.MediaSource && video.canPlayType('application/vnd.apple.mpegurl')) {
        video.src = url;
      } else {
        if (!window.Hls) {
          await new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.onload = resolve;
            script.onerror = () => { script.remove(); reject(); };
            script.src = 'assets/vendor/hls/hls.light.min.js';
            document.head.append(script);
          });
        }
        if (window.Hls.isSupported()) {
          engine = new Hls();
          engine.on(Hls.Events.ERROR, (_, data) => { if (data.fatal) reset(); });
          engine.loadSource(url);
          engine.attachMedia(video);
        } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
          video.src = url;
        } else {
          throw new Error('HLS');
        }
      }
      poster.hidden = true;
      button.hidden = true;
      video.hidden = false;
      video.focus();
      await video.play();
    } catch (err) {
      if (err?.name === 'NotAllowedError') status.textContent = '请点击视频的播放键。';
      else reset();
    }
  });
  video.addEventListener('playing', () => { status.textContent = ''; });
  video.addEventListener('error', reset);
})();