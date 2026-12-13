(() => {
  const shell = document.querySelector(".page-shell");
  if (!shell) return;

  const field = document.createElement("div");
  field.className = "ambient-field";
  field.setAttribute("aria-hidden", "true");
  const canvas = document.createElement("canvas");
  field.append(canvas);
  shell.prepend(field);

  const context = canvas.getContext("2d");
  if (!context) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const compactScreen = window.matchMedia("(max-width: 760px), (pointer: coarse)");
  const query = new URLSearchParams(window.location.search);
  const diagnostic = query.get("ambientDebug") === "1" ? {
    callbacks: 0, paints: 0, lastCallback: performance.now(), paintTimes: [],
    delta: 0, links: 0, pointerLinks: 0
  } : null;
  const previewMotion = Boolean(diagnostic && query.get("ambientMotion") === "1");
  const palette = [
    { dot: "#cedeff", glow: "#9bb9ef80" },
    { dot: "#96b0f4", glow: "#7899e880" },
    { dot: "#b7a5f0", glow: "#a997e880" }
  ];
  const glows = palette.map(color => {
    const sprite = document.createElement("canvas");
    sprite.width = sprite.height = 32;
    const spriteContext = sprite.getContext("2d");
    const gradient = spriteContext.createRadialGradient(16, 16, 0, 16, 16, 16);
    gradient.addColorStop(0, color.glow);
    gradient.addColorStop(1, "transparent");
    spriteContext.fillStyle = gradient;
    spriteContext.fillRect(0, 0, 32, 32);
    return sprite;
  });

  const particles = [];
  const pointer = { x: 0, y: 0, active: false, strength: 0 };
  const pointerReach = 144;
  const edgeMargin = 24;
  let width = 0;
  let height = 0;
  let viewportLeft = 0;
  let viewportTop = 0;
  let linkDistance = 0;
  let frameInterval = 0;
  let frame = null;
  let lastPaint = null;
  let time = 0;
  let nextId = 0;
  let pageInHistory = false;

  const motionBlocked = () => reducedMotion.matches && !previewMotion;
  const pauseReason = () => {
    if (pageInHistory) return "pagehide";
    if (document.hidden) return "hidden";
    return motionBlocked() ? "reduced-motion" : null;
  };

  const createParticle = () => {
    const heading = Math.random() * Math.PI * 2;
    const speed = 14 + Math.random() * 14;
    const accent = Math.random();
    return {
      id: ++nextId,
      x: Math.random() * width,
      y: Math.random() * height,
      vx: Math.cos(heading) * speed,
      vy: Math.sin(heading) * speed,
      pushX: 0,
      pushY: 0,
      radius: .9 + Math.random() * 1.65,
      brightness: .42 + Math.random() * .45,
      phase: heading,
      twinkle: Math.random() < .42 ? .95 + Math.random() * 2.1 : 0,
      color: accent < .09 ? 2 : accent < .56 ? 1 : 0,
      edgeAlpha: 1,
      opacity: 0,
      speed: 0,
      travel: 0
    };
  };

  const wrapPosition = (position, span) => {
    if (position >= -edgeMargin && position <= span + edgeMargin) return position;
    const period = span + edgeMargin * 2;
    return ((position + edgeMargin) % period + period) % period - edgeMargin;
  };

  const advance = delta => {
    time += delta;
    const ease = 1 - Math.exp(-delta * 4.6);
    pointer.strength += (Number(pointer.active) - pointer.strength) * ease;
    const speedScale = compactScreen.matches ? .85 : 1;

    for (const particle of particles) {
      let pushX = 0;
      let pushY = 0;
      if (pointer.strength > .01) {
        const dx = particle.x - pointer.x;
        const dy = particle.y - pointer.y;
        const distance = Math.hypot(dx, dy);
        if (distance > 0 && distance < pointerReach) {
          const force = 90 * pointer.strength * (1 - distance / pointerReach);
          pushX = dx / distance * force;
          pushY = dy / distance * force;
        }
      }

      particle.pushX += (pushX - particle.pushX) * ease;
      particle.pushY += (pushY - particle.pushY) * ease;
      const drift = time * .6 + particle.phase;
      const vx = particle.vx * speedScale + Math.sin(drift) * 2 + particle.pushX;
      const vy = particle.vy * speedScale + Math.cos(drift) * 2 + particle.pushY;
      particle.x = wrapPosition(particle.x + vx * delta, width);
      particle.y = wrapPosition(particle.y + vy * delta, height);
      if (diagnostic) {
        particle.speed = Math.hypot(vx, vy);
        particle.travel += particle.speed * delta;
      }
    }
  };

  const drawLink = (x, y, target, opacity) => {
    context.globalAlpha = opacity;
    context.beginPath();
    context.moveTo(x, y);
    context.lineTo(target.x, target.y);
    context.stroke();
  };

  const paint = () => {
    context.clearRect(0, 0, width, height);
    context.lineWidth = .8;
    context.strokeStyle = "#9ab4ff";
    const squaredReach = linkDistance * linkDistance;
    let links = 0;
    let pointerLinks = 0;

    for (const p of particles) {
      p.edgeAlpha = Math.max(0, Math.min(
        1, 1 + p.x / edgeMargin, 1 + p.y / edgeMargin,
        1 + (width - p.x) / edgeMargin, 1 + (height - p.y) / edgeMargin
      ));
    }

    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];
      for (let j = i + 1; j < particles.length; j += 1) {
        const neighbor = particles[j];
        const dx = p.x - neighbor.x;
        const dy = p.y - neighbor.y;
        const squaredDistance = dx * dx + dy * dy;
        if (squaredDistance < squaredReach) {
          const proximity = 1 - Math.sqrt(squaredDistance) / linkDistance;
          const opacity = .56 * proximity * Math.min(p.edgeAlpha, neighbor.edgeAlpha);
          drawLink(p.x, p.y, neighbor, opacity);
          links += 1;
        }
      }
    }

    if (pointer.strength > .01) {
      context.strokeStyle = "#c9dcff";
      context.lineWidth = 1.05;
      for (const p of particles) {
        const distance = Math.hypot(p.x - pointer.x, p.y - pointer.y);
        if (distance < pointerReach) {
          const opacity = .73 * pointer.strength * (1 - distance / pointerReach) * p.edgeAlpha;
          drawLink(pointer.x, pointer.y, p, opacity);
          pointerLinks += 1;
        }
      }
      context.globalAlpha = .52 * pointer.strength;
      context.beginPath();
      context.arc(pointer.x, pointer.y, 3.5, 0, Math.PI * 2);
      context.stroke();
    }

    for (const p of particles) {
      const pulse = p.twinkle ? .25 * Math.sin(time * p.twinkle + p.phase) : 0;
      const opacity = Math.min(1, p.brightness + pulse) * p.edgeAlpha;
      if (diagnostic) p.opacity = opacity;
      if (p.twinkle) {
        const halo = 4 + p.radius * 3.7;
        context.globalAlpha = opacity * .65;
        context.drawImage(glows[p.color], p.x - halo, p.y - halo, halo * 2, halo * 2);
      }
      context.globalAlpha = opacity;
      context.fillStyle = palette[p.color].dot;
      context.beginPath();
      context.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      context.fill();
    }
    context.globalAlpha = 1;
    if (diagnostic) {
      diagnostic.paints += 1;
      diagnostic.paintTimes.push(performance.now());
      diagnostic.links = links;
      diagnostic.pointerLinks = pointerLinks;
    }
  };

  const resize = () => {
    const bounds = field.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    for (const p of particles) {
      p.x *= bounds.width / width;
      p.y *= bounds.height / height;
    }
    width = bounds.width;
    height = bounds.height;
    viewportLeft = bounds.left;
    viewportTop = bounds.top;
    const area = width * height;
    const compact = compactScreen.matches;
    const count = Math.min(compact ? 48 : 125, Math.max(
      compact ? 22 : 36, Math.round(area / (compact ? 9600 : 8900))
    ));
    particles.length = Math.min(particles.length, count);
    while (particles.length < count) particles.push(createParticle());
    linkDistance = Math.min(compact ? 89 : 130, Math.max(68, Math.sqrt(area / count) * 1.22));
    frameInterval = 1000 / (compact ? 30 : 60);

    const pixelBudget = compact ? 650000 : 2400000;
    const ratio = Math.min(window.devicePixelRatio || 1, compact ? 1.25 : 1.5, Math.sqrt(pixelBudget / area));
    canvas.width = Math.max(1, Math.floor(width * ratio));
    canvas.height = Math.max(1, Math.floor(height * ratio));
    context.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
    if (!document.hidden) paint();
  };

  const animate = timestamp => {
    frame = null;
    if (pauseReason()) return;
    if (diagnostic) {
      diagnostic.callbacks += 1;
      diagnostic.lastCallback = performance.now();
    }
    if (lastPaint === null || timestamp - lastPaint >= frameInterval - 1) {
      // The rAF clock is in milliseconds and velocities are in CSS pixels per second.
      // A slow display still advances by elapsed wall time; pauses clear lastPaint.
      const delta = lastPaint === null ? 0 : (timestamp - lastPaint) / 1000;
      lastPaint = timestamp;
      if (diagnostic) diagnostic.delta = delta;
      advance(delta);
      paint();
    }
    frame = window.requestAnimationFrame(animate);
  };

  const leave = () => { pointer.active = false; };
  const pause = () => {
    if (frame !== null) window.cancelAnimationFrame(frame);
    frame = null;
    lastPaint = null;
    leave();
    pointer.strength = 0;
  };
  const syncMotion = () => {
    pause();
    if (document.hidden || pageInHistory) return;
    paint();
    if (!motionBlocked()) {
      if (diagnostic) diagnostic.lastCallback = performance.now();
      frame = window.requestAnimationFrame(animate);
    }
  };

  shell.addEventListener("pointermove", event => {
    if (pauseReason() || event.pointerType !== "mouse") return;
    pointer.x = event.clientX - viewportLeft;
    pointer.y = event.clientY - viewportTop;
    pointer.active = true;
  }, { passive: true });
  shell.addEventListener("pointerleave", leave);
  shell.addEventListener("pointercancel", leave);
  window.addEventListener("blur", leave);
  window.addEventListener("resize", resize, { passive: true });
  compactScreen.addEventListener("change", resize);
  reducedMotion.addEventListener("change", syncMotion);
  document.addEventListener("visibilitychange", syncMotion);
  window.addEventListener("pagehide", () => {
    pageInHistory = true;
    pause();
  });
  window.addEventListener("pageshow", () => {
    if (!pageInHistory) return;
    pageInHistory = false;
    syncMotion();
  });

  if (diagnostic) {
    const stats = () => {
      const now = performance.now();
      while (diagnostic.paintTimes.length && diagnostic.paintTimes[0] < now - 1000) {
        diagnostic.paintTimes.shift();
      }
      const reason = pauseReason() || (now - diagnostic.lastCallback > 1000 ? "waiting-for-frames" : null);
      const averageSpeed = !reason && particles.length
        ? particles.reduce((sum, p) => sum + p.speed, 0) / particles.length
        : 0;
      return {
        now,
        running: !reason,
        reason,
        reducedMotion: reducedMotion.matches,
        override: previewMotion,
        visibility: document.visibilityState,
        paints: diagnostic.paints,
        callbacks: diagnostic.callbacks,
        fps: reason ? 0 : diagnostic.paintTimes.length,
        particles: particles.length,
        averageSpeed,
        deltaSeconds: diagnostic.delta,
        links: diagnostic.links,
        pointerLinks: diagnostic.pointerLinks,
        compact: compactScreen.matches,
        cssSize: [width, height],
        backingSize: [canvas.width, canvas.height]
      };
    };

    window.ambientDebug = {
      snapshot: () => ({
        ...stats(),
        positions: particles.map(({ id, x, y, speed, travel, opacity }) => ({ id, x, y, speed, travel, opacity }))
      })
    };

    const overlay = document.createElement("pre");
    overlay.className = "ambient-debug";
    shell.append(overlay);
    const updateOverlay = () => {
      const s = stats();
      const zh = document.documentElement.lang === "zh-Hant";
      const reasons = zh ? {
        pagehide: "離開頁面", hidden: "分頁隱藏",
        "reduced-motion": "減少動態", "waiting-for-frames": "等待瀏覽器影格"
      } : {
        pagehide: "Page left", hidden: "Tab hidden",
        "reduced-motion": "Reduced motion", "waiting-for-frames": "Waiting for browser frames"
      };
      const state = s.running ? (zh ? "執行中" : "Running") : reasons[s.reason];
      overlay.textContent = zh ? [
        `Canvas ${s.fps} FPS · 繪製 ${s.paints} 幀 · rAF ${s.callbacks}`,
        `${s.particles} 粒子 · 平均 ${s.averageSpeed.toFixed(1)} px/s`,
        `${state} · 可見性 ${s.visibility}`,
        `減少動態 ${s.reducedMotion ? "開" : "關"}${s.override ? "（本次預覽仍播放）" : ""}`
      ].join("\n") : [
        `Canvas ${s.fps} FPS · ${s.paints} paints · ${s.callbacks} rAF`,
        `${s.particles} particles · ${s.averageSpeed.toFixed(1)} px/s mean`,
        `${state} · ${s.visibility}`,
        `Reduced motion ${s.reducedMotion ? "on" : "off"}${s.override ? " (preview override)" : ""}`
      ].join("\n");
    };
    window.setInterval(updateOverlay, 250);
    updateOverlay();
    document.addEventListener("billbif-languagechange", updateOverlay);
  }

  resize();
  syncMotion();
})();
