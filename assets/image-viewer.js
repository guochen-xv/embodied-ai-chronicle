'use strict';
(() => {
  const dialog = document.createElement('dialog');
  if (typeof dialog.showModal !== 'function') return;

  const styles = document.createElement('link');
  styles.rel = 'stylesheet';
  styles.href = new URL('image-viewer.css', document.currentScript.src);
  document.head.append(styles);

  dialog.className = 'imageViewer';
  dialog.setAttribute('aria-labelledby', 'imageViewerTitle');
  dialog.innerHTML = `<div class="imageViewerFrame">
    <header class="imageViewerBar">
      <h2 id="imageViewerTitle">图片预览</h2>
      <button type="button" aria-pressed="false">原始尺寸</button>
      <button type="button" aria-label="关闭图片预览" autofocus>×</button>
    </header>
    <div class="imageViewerStage"><img alt=""></div>
    <p class="imageViewerCaption" hidden></p>
  </div>`;
  document.body.append(dialog);

  const [sizeButton, closeButton] = dialog.querySelectorAll('button');
  const stage = dialog.querySelector('.imageViewerStage');
  const preview = stage.querySelector('img');
  const caption = dialog.querySelector('.imageViewerCaption');
  const imageLinkPattern = /\.(?:avif|bmp|gif|ico|jpe?g|png|svg|webp)$/i;
  const interactive = 'a[href], button, summary, input, [role="button"], [role="link"], [contenteditable]';
  const thumbnails = new WeakMap();
  let trigger;
  let thumbnailSource;
  let backdropPressed = false;

  function enable(img) {
    if (!img.matches('img[src],img[srcset]') || dialog.contains(img) || thumbnails.has(img)) return;
    const control = img.parentElement?.closest(interactive);
    const link = control?.matches('a[href]') ? control : null;
    const fullSize = link ? new URL(link.href) : null;
    if (control && (!fullSize || !['https:', 'http:', 'file:'].includes(fullSize.protocol) ||
        !imageLinkPattern.test(fullSize.pathname) || link.hasAttribute('download'))) return;

    const button = link || img;
    thumbnails.set(img, {button, fullSize});
    img.classList.add('imageViewerThumbnail');
    button.setAttribute('aria-haspopup', 'dialog');
    if (link) return;
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    if (!img.alt.trim()) img.setAttribute('aria-label', '查看大图');
  }

  for (const img of document.images) enable(img);
  // The timeline and its report dialog render their images on demand.
  new MutationObserver(records => {
    for (const record of records) {
      for (const node of record.addedNodes) {
        if (!(node instanceof Element)) continue;
        if (node.matches('img')) enable(node);
        for (const img of node.querySelectorAll('img')) enable(img);
      }
    }
  }).observe(document.body, {childList:true, subtree:true});

  function open(img, {button, fullSize}) {
    thumbnailSource = img.currentSrc || img.src;
    const src = fullSize?.href || thumbnailSource;
    if (!src) return;
    trigger = button;
    dialog.classList.remove('imageViewerNaturalSize');
    sizeButton.setAttribute('aria-pressed', 'false');
    preview.alt = img.alt;
    caption.textContent = img.alt;
    caption.hidden = !img.alt.trim();
    preview.src = src;
    dialog.showModal();
    stage.scrollTo(0, 0);
  }

  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    const target = event.target;
    if (!(target instanceof Element)) return;
    const img = target.closest('img') || target.closest('a')?.querySelector('img.imageViewerThumbnail');
    const entry = img && thumbnails.get(img);
    if (!entry) return;
    event.preventDefault();
    event.stopPropagation();
    open(img, entry);
  }, true);

  document.addEventListener('keydown', event => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    if (event.repeat || event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return;
    const img = event.target;
    const entry = thumbnails.get(img);
    if (entry?.button !== img) return;
    event.preventDefault();
    event.stopPropagation();
    open(img, entry);
  }, true);

  dialog.addEventListener('keydown', event => {
    // Keep the underlying report's shortcuts from handling keys in the viewer.
    event.stopPropagation();
  });
  dialog.addEventListener('pointerdown', event => { backdropPressed = event.target === dialog; });
  dialog.addEventListener('click', event => {
    if (backdropPressed && event.target === dialog) dialog.close();
    backdropPressed = false;
  });
  closeButton.addEventListener('click', () => dialog.close());
  sizeButton.addEventListener('click', () => {
    const natural = dialog.classList.toggle('imageViewerNaturalSize');
    sizeButton.setAttribute('aria-pressed', String(natural));
    if (!natural) stage.scrollTo(0, 0);
  });
  preview.addEventListener('error', () => {
    if (dialog.open && thumbnailSource && preview.src !== thumbnailSource) preview.src = thumbnailSource;
  });
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    preview.removeAttribute('src');
    if (trigger?.isConnected) trigger.focus({preventScroll:true});
    trigger = null;
    thumbnailSource = '';
  });
  window.addEventListener('popstate', () => { if (dialog.open) dialog.close(); });
})();
