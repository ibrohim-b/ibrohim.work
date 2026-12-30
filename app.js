(() => {
  const data = window.SITE_DATA;
  if (!data || !Array.isArray(data.boxes)) return;

  const canvas = document.getElementById("backdrop-canvas");
  const ctx = canvas.getContext("2d");
  const photoFrame = document.getElementById("photo-frame");
  const heroPhoto = document.getElementById("hero-photo");
  const boxesLayer = document.getElementById("boxes-layer");
  const quickNav = document.getElementById("quick-nav");

  const drawer = document.getElementById("info-drawer");
  const drawerScrim = document.getElementById("drawer-scrim");
  const drawerClose = document.getElementById("drawer-close");
  const drawerEyebrow = document.getElementById("drawer-eyebrow");
  // const drawerConf = document.getElementById("drawer-conf");
  const drawerTitle = document.getElementById("drawer-title");
  const drawerSummary = document.getElementById("drawer-summary");
  const drawerBody = document.getElementById("drawer-body");
  const drawerNav = document.getElementById("drawer-nav");
  const brandName = document.getElementById("brand-name");
  const brandReset = document.getElementById("brand-reset");
  const sheetHandle = document.getElementById("sheet-handle");

  let activeIndex = -1;
  let animFrameId = null;

  /**
   * Builds a clean vertical studio-lighting gradient for left/right side
   * extension by sampling pure wall & floor pixels (skipping desk/rug edges).
   */
  function buildSideGradient(sideX, rectTop, rectHeight) {
    const off = document.createElement("canvas");
    off.width = 1;
    off.height = heroPhoto.naturalHeight;
    const octx = off.getContext("2d", { willReadFrequently: true });
    octx.drawImage(heroPhoto, sideX, 0, 1, heroPhoto.naturalHeight, 0, 0, 1, heroPhoto.naturalHeight);
    const pixels = octx.getImageData(0, 0, 1, heroPhoto.naturalHeight).data;

    const grad = ctx.createLinearGradient(0, rectTop, 0, rectTop + rectHeight);
    const stops = [0, 0.15, 0.3, 0.45, 0.6, 0.72, 0.82, 0.9, 0.96, 1.0];
    stops.forEach((t) => {
      const py = Math.min(heroPhoto.naturalHeight - 1, Math.floor(t * (heroPhoto.naturalHeight - 1)));
      const i = py * 4;
      grad.addColorStop(t, `rgb(${pixels[i]}, ${pixels[i + 1]}, ${pixels[i + 2]})`);
    });
    return grad;
  }

  let cachedGradients = null;

  /**
   * Extends the studio background of assets/scene.png seamlessly to the
   * viewport edges without distorting or cropping the central photo.
   */
  function drawStudioBackdrop() {
    if (!heroPhoto.complete || heroPhoto.naturalWidth === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    if (canvas.width !== Math.floor(vw * dpr) || canvas.height !== Math.floor(vh * dpr)) {
      canvas.width = Math.floor(vw * dpr);
      canvas.height = Math.floor(vh * dpr);
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, vw, vh);

    const frameW = photoFrame.offsetWidth;
    const frameH = photoFrame.offsetHeight;
    const rect = {
      left: (vw - frameW) / 2,
      right: (vw + frameW) / 2,
      top: (vh - frameH) / 2,
      bottom: (vh + frameH) / 2,
      width: frameW,
      height: frameH,
    };
    const nw = heroPhoto.naturalWidth;
    const nh = heroPhoto.naturalHeight;

    // Top margin extension (tall mobile screens)
    if (rect.top > 0) {
      ctx.drawImage(heroPhoto, 0, 2, nw, 12, 0, 0, vw, rect.top + 2);
    }

    // Bottom margin extension (tall mobile screens)
    if (rect.bottom < vh) {
      ctx.drawImage(heroPhoto, 0, nh - 14, nw, 12, 0, rect.bottom - 2, vw, vh - rect.bottom + 2);
    }

    // Left & right seamless studio-wall/floor extensions (overlap under feathered photo edges)
    const overlap = Math.ceil(rect.width * 0.09);
    if (rect.left > 0) {
      ctx.fillStyle = buildSideGradient(Math.floor(nw * 0.06), rect.top, rect.height);
      ctx.fillRect(0, rect.top, rect.left + overlap, rect.height);
    }

    if (rect.right < vw) {
      ctx.fillStyle = buildSideGradient(Math.floor(nw * 0.94), rect.top, rect.height);
      ctx.fillRect(rect.right - overlap, rect.top, vw - rect.right + overlap, rect.height);
    }

    void cachedGradients;
  }

  function syncBackdropDuringTransition() {
    let frames = 0;
    if (animFrameId) cancelAnimationFrame(animFrameId);

    function step() {
      drawStudioBackdrop();
      frames += 1;
      if (frames < 30) {
        animFrameId = requestAnimationFrame(step);
      }
    }
    animFrameId = requestAnimationFrame(step);
  }

  function buildBoxes() {
    boxesLayer.innerHTML = "";
    quickNav.innerHTML = "";
    drawerNav.innerHTML = "";

    data.boxes.forEach((box, idx) => {
      // Interactive OpenCV bounding box
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cv-box";
      btn.dataset.id = box.id;
      btn.dataset.index = String(idx);
      btn.setAttribute("aria-label", `${box.label} — open details`);
      btn.style.left = `${box.coords.left}%`;
      btn.style.top = `${box.coords.top}%`;
      btn.style.width = `${box.coords.width}%`;
      btn.style.height = `${box.coords.height}%`;

      const label = document.createElement("span");
      label.className = "cv-label";
      label.textContent = box.label;

      // const conf = document.createElement("span");
      // conf.className = "cv-conf";
      // conf.textContent = box.confidence;

      // label.appendChild(conf);
      btn.appendChild(label);
      btn.addEventListener("click", () => openBox(idx));
      boxesLayer.appendChild(btn);

      // Quick-jump pill (main stage)
      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = "quick-pill";
      pill.dataset.index = String(idx);
      pill.textContent = box.label;
      pill.addEventListener("click", () => openBox(idx));
      quickNav.appendChild(pill);

      // Single-row nav pill (drawer/sheet footer)
      const drawerPill = document.createElement("button");
      drawerPill.type = "button";
      drawerPill.className = "drawer-nav-pill";
      drawerPill.dataset.index = String(idx);
      drawerPill.textContent = box.label;
      drawerPill.addEventListener("click", () => openBox(idx));
      drawerNav.appendChild(drawerPill);
    });
  }

  function renderDrawerContent(box) {
    drawerEyebrow.textContent = box.eyebrow;
    // drawerConf.textContent = `CONF ${box.confidence}`;
    drawerTitle.textContent = box.title;
    drawerSummary.textContent = box.summary;

    drawerBody.innerHTML = "";

    (box.entries || []).forEach((entry) => {
      const card = document.createElement("article");
      card.className = "entry-card";

      const title = document.createElement("h3");
      title.className = "entry-title";
      title.textContent = entry.title;
      card.appendChild(title);

      if (entry.meta) {
        const meta = document.createElement("div");
        meta.className = "entry-meta";
        meta.textContent = entry.meta;
        card.appendChild(meta);
      }

      if (entry.description) {
        const desc = document.createElement("p");
        desc.className = "entry-desc";
        desc.textContent = entry.description;
        card.appendChild(desc);
      }

      if (Array.isArray(entry.tags) && entry.tags.length > 0) {
        const tagsWrap = document.createElement("div");
        tagsWrap.className = "entry-tags";
        entry.tags.forEach((tagText) => {
          const tag = document.createElement("span");
          tag.className = "tag";
          tag.textContent = tagText;
          tagsWrap.appendChild(tag);
        });
        card.appendChild(tagsWrap);
      }

      if (entry.link && entry.link.url) {
        const link = document.createElement("a");
        link.className = "entry-link";
        link.href = entry.link.url;
        if (entry.link.url.startsWith("http")) {
          link.target = "_blank";
          link.rel = "noopener noreferrer";
        }
        link.textContent = `${entry.link.label || "View"} ↗`;
        card.appendChild(link);
      }

      drawerBody.appendChild(card);
    });

    if (box.showProfileLinks && data.profile && Array.isArray(data.profile.links)) {
      const linksRow = document.createElement("div");
      linksRow.className = "profile-links";
      data.profile.links.forEach((item) => {
        const a = document.createElement("a");
        a.className = "profile-link-btn";
        a.href = item.url;
        if (item.url.startsWith("http")) {
          a.target = "_blank";
          a.rel = "noopener noreferrer";
        }
        a.textContent = item.label;
        linksRow.appendChild(a);
      });
      drawerBody.appendChild(linksRow);
    }

    drawerBody.scrollTop = 0;
  }

  function updateActiveStates(idx) {
    document.querySelectorAll(".cv-box").forEach((el, i) => {
      el.classList.toggle("is-active", i === idx);
    });
    document.querySelectorAll(".quick-pill").forEach((el, i) => {
      el.classList.toggle("is-active", i === idx);
    });
    document.querySelectorAll(".drawer-nav-pill").forEach((el, i) => {
      el.classList.toggle("is-active", i === idx);
    });
  }

  function applyZoomToBox(box) {
    if (!box) {
      photoFrame.style.transform = "";
      return;
    }

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const isDesktop = vw >= 768;

    // Base un-transformed dimensions of .photo-frame
    const frameW = photoFrame.offsetWidth;
    const frameH = photoFrame.offsetHeight;
    if (!frameW || !frameH) return;

    // Center of the target box in px relative to photoFrame center
    const boxCenterX = ((box.coords.left + box.coords.width / 2) / 100 - 0.5) * frameW;
    const boxCenterY = ((box.coords.top + box.coords.height / 2) / 100 - 0.5) * frameH;

    const scale = isDesktop ? 1.65 : 1.85;

    // Desired screen position of the zoomed box center
    const targetX = isDesktop ? Math.max(-vw * 0.2, -(Math.min(420, vw - 32) / 2) - 20) : 0;
    const targetY = isDesktop ? 0 : -vh * 0.28;

    const tx = targetX - boxCenterX * scale;
    const ty = targetY - boxCenterY * scale;

    photoFrame.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${scale})`;
  }

  function openBox(idx) {
    if (idx < 0 || idx >= data.boxes.length) return;
    activeIndex = idx;
    const box = data.boxes[idx];

    renderDrawerContent(box);
    updateActiveStates(idx);

    document.body.classList.add("drawer-open");
    drawer.setAttribute("aria-hidden", "false");
    history.replaceState(null, "", `#${box.id}`);
    applyZoomToBox(box);
  }

  function closeDrawer() {
    activeIndex = -1;
    updateActiveStates(-1);
    document.body.classList.remove("drawer-open");
    drawer.setAttribute("aria-hidden", "true");
    drawer.style.transform = "";
    applyZoomToBox(null);
    if (window.location.hash) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }

  function stepBox(delta) {
    const count = data.boxes.length;
    const next = activeIndex === -1 ? 0 : (activeIndex + delta + count) % count;
    openBox(next);
  }

  // Mobile bottom-sheet swipe down to close
  let dragStartY = null;
  let dragDeltaY = 0;

  sheetHandle.addEventListener("touchstart", (e) => {
    if (window.innerWidth >= 768) return;
    dragStartY = e.touches[0].clientY;
    dragDeltaY = 0;
    drawer.style.transition = "none";
  }, { passive: true });

  sheetHandle.addEventListener("touchmove", (e) => {
    if (dragStartY === null) return;
    dragDeltaY = Math.max(0, e.touches[0].clientY - dragStartY);
    drawer.style.transform = `translateY(${dragDeltaY}px)`;
  }, { passive: true });

  sheetHandle.addEventListener("touchend", () => {
    if (dragStartY === null) return;
    drawer.style.transition = "";
    if (dragDeltaY > 90) {
      closeDrawer();
    } else {
      drawer.style.transform = "";
    }
    dragStartY = null;
    dragDeltaY = 0;
  });

  // Event listeners
  drawerClose.addEventListener("click", closeDrawer);
  drawerScrim.addEventListener("click", closeDrawer);
  brandReset.addEventListener("click", (e) => {
    e.preventDefault();
    closeDrawer();
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && activeIndex !== -1) {
      closeDrawer();
    } else if (e.key === "ArrowRight" && activeIndex !== -1) {
      stepBox(1);
    } else if (e.key === "ArrowLeft" && activeIndex !== -1) {
      stepBox(-1);
    } else if (/^[1-9]$/.test(e.key) && !e.metaKey && !e.ctrlKey && !e.altKey) {
      const idx = Number(e.key) - 1;
      if (idx < data.boxes.length) openBox(idx);
    }
  });

  heroPhoto.addEventListener("load", drawStudioBackdrop);
  window.addEventListener("resize", () => {
    drawStudioBackdrop();
    if (activeIndex !== -1) {
      applyZoomToBox(data.boxes[activeIndex]);
    }
  });

  // Initialize
  if (data.profile && data.profile.domain) {
    if (brandName) brandName.textContent = data.profile.domain;
  }
  buildBoxes();
  if (heroPhoto.complete) {
    drawStudioBackdrop();
  }

  // Open deep-linked section if URL has a hash (e.g. #projects)
  const initialHash = window.location.hash.replace("#", "");
  if (initialHash) {
    const idx = data.boxes.findIndex((b) => b.id === initialHash);
    if (idx !== -1) {
      openBox(idx);
    }
  }
})();
