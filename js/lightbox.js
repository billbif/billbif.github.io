(() => {
  const contentSelector = "main.content img:not([data-no-lightbox]):not(.lightbox-image)";
  let activeImage = null;
  let scrollPosition = 0;
  let previousFocus = null;
  let fitScale = 1;
  let scale = 1;
  let pan = { x: 0, y: 0 };
  let pointer = null;

  const viewer = document.createElement("div");
  viewer.className = "lightbox";
  viewer.hidden = true;
  viewer.innerHTML = `<div class="lightbox-backdrop" aria-hidden="true"></div><section class="lightbox-dialog" role="dialog" aria-modal="true" aria-label="Image preview"><div class="lightbox-controls"><button class="lightbox-control" type="button" data-lightbox-action="fit">Fit</button><button class="lightbox-control" type="button" data-lightbox-action="actual">1:1</button><button class="lightbox-control" type="button" data-lightbox-action="out" aria-label="Zoom out">−</button><button class="lightbox-control" type="button" data-lightbox-action="in" aria-label="Zoom in">+</button><button class="lightbox-control lightbox-close" type="button" data-lightbox-action="close" aria-label="Close image preview">×</button></div><div class="lightbox-viewport"><img class="lightbox-image" alt=""></div><p class="lightbox-caption"></p></section>`;

  const viewport = viewer.querySelector(".lightbox-viewport");
  const preview = viewer.querySelector(".lightbox-image");
  const caption = viewer.querySelector(".lightbox-caption");
  const closeButton = viewer.querySelector(".lightbox-close");

  const maximumScale = () => Math.max(4, 1 / fitScale, 1.5);
  const setTransform = () => {
    preview.style.transform = `translate(calc(-50% + ${pan.x}px), calc(-50% + ${pan.y}px)) scale(${scale})`;
    viewport.classList.toggle("is-draggable", scale > fitScale + .01);
  };
  const fit = () => {
    if (!preview.naturalWidth || !viewport.clientWidth || !viewport.clientHeight) return;
    fitScale = Math.min(viewport.clientWidth * .95 / preview.naturalWidth, viewport.clientHeight * .92 / preview.naturalHeight, 1);
    scale = fitScale;
    pan = { x: 0, y: 0 };
    setTransform();
  };
  const setScale = nextScale => {
    scale = Math.min(maximumScale(), Math.max(fitScale, nextScale));
    if (scale <= fitScale + .01) pan = { x: 0, y: 0 };
    setTransform();
  };
  const setActualSize = () => { scale = Math.min(maximumScale(), 1); pan = { x: 0, y: 0 }; setTransform(); };
  const textForImage = image => image.closest("figure")?.querySelector("figcaption")?.textContent?.trim() || image.alt || "";
  const open = image => {
    activeImage = image;
    previousFocus = document.activeElement;
    scrollPosition = window.scrollY;
    preview.src = image.currentSrc || image.src;
    preview.alt = image.alt || "";
    caption.textContent = textForImage(image);
    viewer.hidden = false;
    document.body.classList.add("lightbox-open");
    const ready = () => { fit(); closeButton.focus(); };
    if (preview.complete) requestAnimationFrame(ready); else preview.onload = ready;
  };
  const close = () => {
    if (viewer.hidden) return;
    viewer.hidden = true;
    preview.removeAttribute("src");
    document.body.classList.remove("lightbox-open");
    window.scrollTo(0, scrollPosition);
    previousFocus?.focus?.();
    activeImage = null;
    pointer = null;
  };

  document.addEventListener("DOMContentLoaded", () => document.body.append(viewer));
  document.addEventListener("click", event => {
    const image = event.target.closest(contentSelector);
    if (!image || image.closest("a[href]")) return;
    event.preventDefault();
    open(image);
  });
  viewer.addEventListener("click", event => {
    if (event.target.classList.contains("lightbox-backdrop")) close();
    const action = event.target.closest("[data-lightbox-action]")?.dataset.lightboxAction;
    if (action === "close") close();
    if (action === "fit") fit();
    if (action === "actual") setActualSize();
    if (action === "in") setScale(scale * 1.25);
    if (action === "out") setScale(scale / 1.25);
  });
  viewport.addEventListener("wheel", event => {
    event.preventDefault();
    setScale(scale * (event.deltaY < 0 ? 1.15 : 1 / 1.15));
  }, { passive: false });
  viewport.addEventListener("pointerdown", event => {
    pointer = { id: event.pointerId, x: event.clientX, y: event.clientY, moved: false };
    if (scale > fitScale + .01) viewport.classList.add("is-dragging");
    viewport.setPointerCapture(event.pointerId);
  });
  viewport.addEventListener("pointermove", event => {
    if (!pointer || pointer.id !== event.pointerId) return;
    const dx = event.clientX - pointer.x;
    const dy = event.clientY - pointer.y;
    if (Math.abs(dx) + Math.abs(dy) > 3) pointer.moved = true;
    if (pointer.moved && scale > fitScale + .01) { pan.x += dx; pan.y += dy; setTransform(); }
    pointer.x = event.clientX;
    pointer.y = event.clientY;
  });
  viewport.addEventListener("pointerup", event => {
    if (!pointer || pointer.id !== event.pointerId) return;
    if (!pointer.moved) { if (Math.abs(scale - fitScale) < .01) setActualSize(); else fit(); }
    viewport.releasePointerCapture?.(event.pointerId);
    viewport.classList.remove("is-dragging");
    pointer = null;
  });
  viewport.addEventListener("pointercancel", () => { viewport.classList.remove("is-dragging"); pointer = null; });
  document.addEventListener("keydown", event => {
    if (viewer.hidden) return;
    if (event.key === "Escape") { event.preventDefault(); close(); }
    if (event.key === "Tab") {
      const buttons = [...viewer.querySelectorAll("button")];
      const current = buttons.indexOf(document.activeElement);
      const next = event.shiftKey ? (current <= 0 ? buttons.length - 1 : current - 1) : (current === buttons.length - 1 ? 0 : current + 1);
      event.preventDefault();
      buttons[next].focus();
    }
    if (event.key === "+" || event.key === "=") { event.preventDefault(); setScale(scale * 1.25); }
    if (event.key === "-") { event.preventDefault(); setScale(scale / 1.25); }
  });
  window.addEventListener("resize", () => { if (!viewer.hidden) fit(); });
})();
