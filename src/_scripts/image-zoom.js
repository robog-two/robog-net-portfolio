document.addEventListener("DOMContentLoaded", function () {
  // Only add zoom functionality to blog post images (not the slide
  // viewer's own display image, which is decorative)
  const blogImages = document.querySelectorAll(
    ".post-content img:not(#slideViewer img)",
  );

  blogImages.forEach((img) => {
    // Let keyboard and screen reader users open the zoomed view too
    img.setAttribute("role", "button");
    img.setAttribute(
      "aria-label",
      img.alt ? `Enlarge image: ${img.alt}` : "Enlarge image",
    );

    img.addEventListener("click", function () {
      openImageModal(img);
    });
    img.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openImageModal(img);
      }
    });
  });

  // Images that are hidden (e.g. collapsed by the slide viewer) must not be
  // tab stops, or keyboard focus would land somewhere invisible.
  function updateTabStops() {
    blogImages.forEach((img) => {
      img.tabIndex = img.getBoundingClientRect().height > 0 ? 0 : -1;
    });
  }
  updateTabStops();
  window.addEventListener("load", updateTabStops);
  window.addEventListener("resize", updateTabStops);

  // On touch screens there is no hover, so give the image at the
  // center of the screen the hover look to hint that it can be tapped.
  if (window.matchMedia("(hover: none)").matches) {
    let ticking = false;
    function markCentered() {
      ticking = false;
      const mid = window.innerHeight / 2;
      let best = null;
      let bestDist = Infinity;
      blogImages.forEach((img) => {
        const r = img.getBoundingClientRect();
        // Only images that actually cross the center line count
        if (r.height === 0 || r.top > mid || r.bottom < mid) return;
        const dist = Math.abs(r.top + r.height / 2 - mid);
        if (dist < bestDist) {
          bestDist = dist;
          best = img;
        }
      });
      blogImages.forEach((img) => img.classList.toggle("is-centered", img === best));
    }
    function requestMark() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(markCentered);
      }
    }
    window.addEventListener("scroll", requestMark, { passive: true });
    window.addEventListener("resize", requestMark);
    window.addEventListener("load", requestMark);
    markCentered();
  }

  function openImageModal(img) {
    // A native <dialog> moves focus inside, traps it, closes on Escape,
    // and is announced as a dialog by screen readers.
    const modal = document.createElement("dialog");
    modal.className = "image-modal";
    modal.setAttribute("aria-label", img.alt || "Enlarged image");
    modal.innerHTML = `
            <div class="modal-backdrop">
                <div class="modal-content">
                    <img class="modal-image">
                    <button class="modal-close" aria-label="Close image">×</button>
                </div>
            </div>
        `;
    const modalImage = modal.querySelector(".modal-image");
    modalImage.src = img.currentSrc || img.src;
    modalImage.alt = img.alt || "";
    const wasDragged = enablePinchZoom(
      modalImage,
      modal.querySelector(".modal-backdrop"),
      img,
    );

    // Add to page
    document.body.appendChild(modal);
    document.body.style.overflow = "hidden";
    modal.showModal();

    // The viewport is locked site-wide; iOS Safari still ignores that,
    // so also swallow multi-finger moves while the modal is open
    const blockPageZoom = (e) => {
      if (e.touches.length > 1) e.preventDefault();
    };
    modal.addEventListener("touchmove", blockPageZoom, { passive: false });

    const closeBtn = modal.querySelector(".modal-close");
    const backdrop = modal.querySelector(".modal-backdrop");
    closeBtn.focus();

    closeBtn.addEventListener("click", () => modal.close());
    backdrop.addEventListener("click", function (e) {
      if (e.target === backdrop && !wasDragged()) {
        modal.close();
      }
    });

    // Fires for the close button, backdrop click and the Escape key
    modal.addEventListener("close", function () {
      modal.remove();
      document.body.style.overflow = "";
      img.focus();
    });

    // Animate in
    setTimeout(() => {
      modal.classList.add("show");
    }, 10);
  }

  // Pinch to zoom (touch screens and multi-touch trackpads), drag to pan,
  // double-click/tap to toggle. Zooms about the point between the fingers.
  function enablePinchZoom(image, area, original) {
    const MAX = 8;
    let scale = 1, tx = 0, ty = 0;
    const pointers = new Map();
    let last = null; // previous gesture state: { dist, mx, my }
    let sharp = false;
    let lastTap = 0;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let moved = 0; // distance dragged since pointerdown, to tell drag from click

    area.style.touchAction = "none";
    image.style.touchAction = "none";
    image.style.transformOrigin = "center center";
    image.draggable = false;

    // Limit panning so an image edge can't travel past the screen's center.
    // Both axes ease toward center together as the scale approaches 1 (full
    // limit from 2x up), so the final slide back to center is one motion
    // instead of one axis snapping before the other.
    function limit(size) {
      return ((size * scale) / 2) * Math.min(1, scale - 1);
    }
    function clamp() {
      const maxX = limit(image.offsetWidth);
      const maxY = limit(image.offsetHeight);
      tx = Math.min(maxX, Math.max(-maxX, tx));
      ty = Math.min(maxY, Math.max(-maxY, ty));
    }

    function apply() {
      clamp();
      // Slide back to center when fully zoomed out; track fingers directly
      // (no transition) at any other scale.
      image.style.transition =
        scale === 1 && !reduceMotion ? "transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)" : "none";
      image.style.transform = `translate(${tx}px, ${ty}px) scale(${scale})`;
      image.style.cursor = "grab";
      if (scale > 1 && !sharp) {
        // Swap in the largest source so zoomed detail stays crisp
        const srcs = (original.srcset || "").split(",")
          .map((x) => x.trim().split(/\s+/)[0]).filter(Boolean);
        if (srcs.length) image.src = srcs[srcs.length - 1];
        sharp = true;
      }
    }

    // Zoom to newScale keeping the content under screen point (mx, my) there
    function zoomAt(newScale, mx, my) {
      newScale = Math.min(MAX, Math.max(1, newScale));
      const r = image.getBoundingClientRect();
      // Untransformed center = current center minus current translation
      const cx = r.left + r.width / 2 - tx;
      const cy = r.top + r.height / 2 - ty;
      const dx = (mx - cx - tx) / scale;
      const dy = (my - cy - ty) / scale;
      scale = newScale;
      tx = mx - cx - scale * dx;
      ty = my - cy - scale * dy;
      if (scale === 1) { tx = 0; ty = 0; }
    }

    function state() {
      const p = [...pointers.values()];
      const mx = p.reduce((a, b) => a + b.x, 0) / p.length;
      const my = p.reduce((a, b) => a + b.y, 0) / p.length;
      const dist = p.length > 1 ? Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y) : 0;
      return { mx, my, dist };
    }

    // Listen on the whole backdrop so dragging works anywhere in the modal
    area.addEventListener("pointerdown", (e) => {
      if (e.target.closest(".modal-close")) return;
      if (pointers.size === 0) moved = 0;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      last = state();
    });
    area.addEventListener("pointermove", (e) => {
      if (!pointers.has(e.pointerId)) return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      const cur = state();
      if (last) moved += Math.hypot(cur.mx - last.mx, cur.my - last.my);
      if (pointers.size >= 2 && last.dist > 0) {
        zoomAt(scale * (cur.dist / last.dist), cur.mx, cur.my);
        tx += cur.mx - last.mx;
        ty += cur.my - last.my;
        apply();
      } else if (pointers.size === 1 && scale > 1) {
        tx += cur.mx - last.mx;
        ty += cur.my - last.my;
        apply();
      }
      last = cur;
    });
    function endPointer(e) {
      pointers.delete(e.pointerId);
      last = pointers.size ? state() : null;
    }
    area.addEventListener("pointerup", (e) => {
      endPointer(e);
      if (e.pointerType !== "mouse" && pointers.size === 0) {
        const now = Date.now();
        if (now - lastTap < 300) { toggle(e.clientX, e.clientY); lastTap = 0; }
        else lastTap = now;
      }
    });
    area.addEventListener("pointercancel", endPointer);
    area.addEventListener("dblclick", (e) => toggle(e.clientX, e.clientY));

    function toggle(x, y) {
      zoomAt(scale > 1 ? 1 : 3, x, y);
      apply();
    }

    // Trackpad pinch arrives as wheel events with ctrlKey set (Chrome,
    // Firefox, Edge); two-finger scroll pans when zoomed in.
    area.addEventListener("wheel", (e) => {
      e.preventDefault();
      if (e.ctrlKey) {
        zoomAt(scale * Math.exp(-e.deltaY * 0.01), e.clientX, e.clientY);
      } else if (scale > 1) {
        tx -= e.deltaX;
        ty -= e.deltaY;
      }
      apply();
    }, { passive: false });

    // Safari on macOS reports trackpad pinch as gesture events instead
    let gestureStart = 1;
    area.addEventListener("gesturestart", (e) => {
      e.preventDefault();
      gestureStart = scale;
    });
    area.addEventListener("gesturechange", (e) => {
      e.preventDefault();
      zoomAt(gestureStart * e.scale, e.clientX, e.clientY);
      apply();
    });
    area.addEventListener("gestureend", (e) => e.preventDefault());

    apply();
    return () => moved > 5;
  }
});
