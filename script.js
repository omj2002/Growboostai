(() => {
  const canvas = document.getElementById("particles-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let width = 0;
  let height = 0;
  let dpr = 1;
  let particles = [];
  let rafId = null;

  const GOLD_COLORS = [
    "rgba(255, 243, 184, ",
    "rgba(245, 200, 76, ",
    "rgba(255, 168, 38, "
  ];

  function createParticle(randomY = false) {
    const size = Math.random() * 2 + 0.7;
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : height + 10,
      radius: size,
      speedY: Math.random() * 0.28 + 0.1,
      speedX: (Math.random() - 0.5) * 0.18,
      alpha: Math.random() * 0.55 + 0.2,
      twinkleSpeed: Math.random() * 0.018 + 0.006,
      twinklePhase: Math.random() * Math.PI * 2,
      color: GOLD_COLORS[Math.floor(Math.random() * GOLD_COLORS.length)]
    };
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const targetCount = Math.min(48, Math.max(22, Math.floor((width * height) / 28000)));
    particles = Array.from({ length: targetCount }, () => createParticle(true));
  }

  function drawFrame() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];
      p.y -= p.speedY;
      p.x += p.speedX;
      p.twinklePhase += p.twinkleSpeed;

      if (p.y < -12 || p.x < -12 || p.x > width + 12) {
        particles[i] = createParticle(false);
        continue;
      }

      const opacity = p.alpha * (0.6 + 0.4 * Math.sin(p.twinklePhase));
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `${p.color}${opacity.toFixed(3)})`;
      ctx.fill();
    }

    rafId = window.requestAnimationFrame(drawFrame);
  }

  function start() {
    stop();
    if (motionQuery.matches || document.hidden) return;
    rafId = window.requestAnimationFrame(drawFrame);
  }

  function stop() {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function drawStaticSparkles() {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `${p.color}${p.alpha.toFixed(3)})`;
      ctx.fill();
    }
  }

  resize();

  if (motionQuery.matches) {
    drawStaticSparkles();
  } else {
    start();
  }

  window.addEventListener("resize", () => {
    resize();
    if (motionQuery.matches) {
      drawStaticSparkles();
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stop();
    } else if (!motionQuery.matches) {
      start();
    }
  });

  motionQuery.addEventListener("change", (event) => {
    if (event.matches) {
      stop();
      drawStaticSparkles();
    } else {
      start();
    }
  });
})();
