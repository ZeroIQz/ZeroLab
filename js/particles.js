// Interactive monochrome academic particle canvas for ZeroLab hero
(function (app) {
  const ACADEMIC_ITEMS = [
    'E = mc²', '∫ f(x) dx', 'a² + b² = c²', 'p < 0.001', 'R² = 0.94',
    'Σ aᵢⱼbⱼₖ', 'det(A - λI) = 0', 'A·x = λ·x', '∑ xᵢ = Nμ',
    'lim (x→0) sin(x)/x = 1', 'e^(iπ) + 1 = 0', 'PV = nRT', 'H₂O & CO₂',
    'λ = h / p', 'Δx · Δp ≥ ℏ/2', 'π ≈ 3.1415', 'Ψ(x,t)', '95% CI',
    '√', '∫', '∑', 'π', 'Ω', 'θ', '∞', 'λ', 'Δ', 'Ψ', 'Φ', 'α', 'β'
  ];

  const PALETTE = [
    'rgba(255, 255, 255, 0.62)',
    'rgba(255, 255, 255, 0.52)',
    'rgba(245, 245, 245, 0.44)',
    'rgba(255, 255, 255, 0.36)',
    'rgba(250, 250, 250, 0.56)'
  ];

  function init() {
    const canvas = document.getElementById('heroCanvas');
    const hero = canvas ? canvas.closest('.hero') : null;
    if (!canvas || !hero) {
      return;
    }
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return;
    }

    let width = 0;
    let height = 0;
    let rect = null;
    const mouse = { x: null, y: null, radius: 95 };
    const particles = [];
    const sparks = [];

    function resize() {
      rect = hero.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    class Spark {
      constructor(x, y, burst) {
        this.x = x;
        this.y = y;
        const speed = burst ? Math.random() * 4.2 + 1.2 : Math.random() * 1.6 + 0.4;
        const angle = Math.random() * Math.PI * 2;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;
        this.alpha = burst ? 0.85 : 0.45;
        this.decay = burst ? 0.025 : 0.02;
        this.radius = burst ? Math.random() * 1.8 + 0.8 : Math.random() * 1.2 + 0.6;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vx *= 0.96;
        this.vy *= 0.96;
        this.alpha -= this.decay;
      }

      draw() {
        ctx.save();
        ctx.globalAlpha = Math.max(0, this.alpha);
        ctx.fillStyle = '#f5f5f5';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.55;
        this.vy = (Math.random() - 0.5) * 0.55;
        this.baseVx = this.vx;
        this.baseVy = this.vy;

        this.mode = Math.random() > 0.42 ? 'equation' : 'shape';
        if (this.mode === 'equation') {
          this.text = ACADEMIC_ITEMS[Math.floor(Math.random() * ACADEMIC_ITEMS.length)];
          this.fontSize = Math.random() * 4.5 + 11;
          this.size = this.text.length * this.fontSize * 0.5;
          this.angle = (Math.random() - 0.5) * 0.32;
          this.spin = (Math.random() - 0.5) * 0.0025;
        } else {
          const shapes = ['flask', 'atom', 'dna'];
          this.shapeType = shapes[Math.floor(Math.random() * shapes.length)];
          this.size = Math.random() * 8 + 18;
          this.angle = Math.random() * Math.PI * 2;
          this.spin = (Math.random() - 0.5) * 0.009;
        }
        this.color = PALETTE[Math.floor(Math.random() * PALETTE.length)];
      }

      draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);
        ctx.fillStyle = this.color;
        ctx.strokeStyle = this.color;
        ctx.lineWidth = 1.4;

        if (this.mode === 'equation') {
          ctx.font = `500 ${this.fontSize}px Consolas, 'Courier New', monospace`;
          ctx.fillText(this.text, 0, 0);
        } else if (this.shapeType === 'flask') {
          ctx.beginPath();
          ctx.moveTo(-this.size * 0.16, -this.size * 0.4);
          ctx.lineTo(this.size * 0.16, -this.size * 0.4);
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(-this.size * 0.1, -this.size * 0.4);
          ctx.lineTo(-this.size * 0.1, -this.size * 0.1);
          ctx.lineTo(-this.size * 0.4, this.size * 0.4);
          ctx.lineTo(this.size * 0.4, this.size * 0.4);
          ctx.lineTo(this.size * 0.1, -this.size * 0.1);
          ctx.lineTo(this.size * 0.1, -this.size * 0.4);
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(-this.size * 0.22, 0.1 * this.size);
          ctx.lineTo(this.size * 0.22, 0.1 * this.size);
          ctx.lineTo(this.size * 0.36, this.size * 0.36);
          ctx.lineTo(-this.size * 0.36, this.size * 0.36);
          ctx.closePath();
          ctx.fill();
        } else if (this.shapeType === 'atom') {
          ctx.beginPath();
          ctx.ellipse(0, 0, this.size * 0.58, this.size * 0.2, Math.PI / 4, 0, Math.PI * 2);
          ctx.stroke();
          ctx.beginPath();
          ctx.ellipse(0, 0, this.size * 0.58, this.size * 0.2, -Math.PI / 4, 0, Math.PI * 2);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(0, 0, 2.8, 0, Math.PI * 2);
          ctx.fill();
        } else if (this.shapeType === 'dna') {
          ctx.beginPath();
          for (let i = -14; i <= 14; i += 1) {
            const ty = Math.sin(i * 0.38) * 5;
            if (i === -14) {
              ctx.moveTo(i, ty);
            } else {
              ctx.lineTo(i, ty);
            }
          }
          ctx.stroke();
          ctx.beginPath();
          for (let i = -14; i <= 14; i += 1) {
            const ty = -Math.sin(i * 0.38) * 5;
            if (i === -14) {
              ctx.moveTo(i, ty);
            } else {
              ctx.lineTo(i, ty);
            }
          }
          ctx.stroke();
          for (let i = -10; i <= 10; i += 5) {
            const ty = Math.sin(i * 0.38) * 5;
            ctx.beginPath();
            ctx.moveTo(i, ty);
            ctx.lineTo(i, -ty);
            ctx.stroke();
          }
        }
        ctx.restore();
      }

      update() {
        if (mouse.x !== null && mouse.y !== null) {
          const dx = this.x - mouse.x;
          const dy = this.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < mouse.radius && dist > 0.1) {
            const force = (mouse.radius - dist) / mouse.radius;
            const angle = Math.atan2(dy, dx);
            this.vx += Math.cos(angle) * force * 4.2;
            this.vy += Math.sin(angle) * force * 4.2;
          }
        }

        this.vx += (this.baseVx - this.vx) * 0.06;
        this.vy += (this.baseVy - this.vy) * 0.06;
        this.x += this.vx;
        this.y += this.vy;
        this.angle += this.spin;

        const pad = Math.max(24, this.size);
        if (this.x < -pad) {
          this.x = width + pad;
        } else if (this.x > width + pad) {
          this.x = -pad;
        }
        if (this.y < -pad) {
          this.y = height + pad;
        } else if (this.y > height + pad) {
          this.y = -pad;
        }
      }
    }

    resize();
    const count = width < 768 ? 22 : 42;
    for (let i = 0; i < count; i += 1) {
      particles.push(new Particle());
    }

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('scroll', () => {
      rect = hero.getBoundingClientRect();
    }, { passive: true });

    window.addEventListener('mousemove', (e) => {
      if (!rect) {
        return;
      }
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        mouse.x = x;
        mouse.y = y;
        if (width >= 768 && Math.random() > 0.72 && sparks.length < 36) {
          sparks.push(new Spark(x, y, false));
        }
      } else {
        mouse.x = null;
        mouse.y = null;
      }
    }, { passive: true });

    window.addEventListener('mouseleave', () => {
      mouse.x = null;
      mouse.y = null;
    });

    hero.addEventListener('click', (e) => {
      if (!rect) {
        return;
      }
      const cx = e.clientX - rect.left;
      const cy = e.clientY - rect.top;
      particles.forEach((p) => {
        const dx = p.x - cx;
        const dy = p.y - cy;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 220 && dist > 0.1) {
          const force = (220 - dist) / 14;
          const angle = Math.atan2(dy, dx);
          p.vx += Math.cos(angle) * force;
          p.vy += Math.sin(angle) * force;
        }
      });
      const burstCount = width < 768 ? 10 : 20;
      for (let i = 0; i < burstCount; i += 1) {
        sparks.push(new Spark(cx, cy, true));
      }
    });

    let isVisible = true;
    let isTabActive = !document.hidden;
    let rafId = null;

    function animate() {
      if (!isVisible || !isTabActive) {
        rafId = null;
        return;
      }
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i += 1) {
        particles[i].draw();
        particles[i].update();
      }
      for (let i = sparks.length - 1; i >= 0; i -= 1) {
        sparks[i].update();
        if (sparks[i].alpha <= 0) {
          sparks.splice(i, 1);
        } else {
          sparks[i].draw();
        }
      }
      rafId = window.requestAnimationFrame(animate);
    }

    document.addEventListener('visibilitychange', () => {
      isTabActive = !document.hidden;
      if (!isTabActive && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      } else if (isTabActive && isVisible && !rafId) {
        rafId = window.requestAnimationFrame(animate);
      }
    });

    if (window.IntersectionObserver) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
          if (isVisible && isTabActive && !rafId) {
            rafId = window.requestAnimationFrame(animate);
          } else if (!isVisible && rafId) {
            window.cancelAnimationFrame(rafId);
            rafId = null;
          }
        });
      }, { threshold: 0.05 });
      obs.observe(hero);
    } else {
      animate();
    }
  }

  app.particles = { init };
})(window.ZeroLab = window.ZeroLab || {});
