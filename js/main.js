// Entry script wiring user interactions for ZeroLab
(function (app) {
  const { state, setLang, setPreviewMode, setActiveTag, toggleService } = app.store;

  function buildBriefText() {
    const dict = app.CONTENT[state.lang];
    const chosen = dict.services.filter((s) => state.selectedServices.has(s.id));
    const lines = [
      'ZeroLab Research Brief',
      '---------------------',
      ...chosen.map((s) => `- ${s.title}`)
    ];
    return lines.join('\n');
  }

  function showFeedback(message) {
    const el = document.getElementById('copyFeedback');
    if (!el) {
      return;
    }
    el.textContent = message;
    window.setTimeout(() => {
      if (el.textContent === message) {
        el.textContent = '';
      }
    }, 2600);
  }

  const handlers = {
    onSelectTag(tagId) {
      setActiveTag(tagId);
      app.ui.renderAll(handlers);
    },
    onToggleService(serviceId) {
      toggleService(serviceId);
      app.ui.renderAll(handlers);
    }
  };

  function init() {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });

    app.ui.renderAll(handlers);
    if (app.particles) {
      app.particles.init();
    }

    // Reveal hero only after initial text and webfont are ready to prevent layout/font flicker
    const heroCenter = document.querySelector('.hero-center');
    if (heroCenter) {
      let revealed = false;
      function revealHero() {
        if (revealed) {
          return;
        }
        revealed = true;
        window.requestAnimationFrame(() => {
          heroCenter.classList.add('is-ready');
        });
      }
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(revealHero);
        window.setTimeout(revealHero, 350);
      } else {
        revealHero();
      }
    }

    document.getElementById('langToggle').addEventListener('click', () => {
      setLang(state.lang === 'en' ? 'ar' : 'en');
      app.ui.renderAll(handlers);
    });

    document.getElementById('modeHumanize').addEventListener('click', () => {
      setPreviewMode('humanize');
      app.ui.renderAll(handlers);
    });

    document.getElementById('modeReview').addEventListener('click', () => {
      setPreviewMode('review');
      app.ui.renderAll(handlers);
    });

    document.getElementById('copyBriefBtn').addEventListener('click', async () => {
      const dict = app.CONTENT[state.lang];
      if (state.selectedServices.size === 0) {
        showFeedback(dict.emptySelection);
        return;
      }
      try {
        await navigator.clipboard.writeText(buildBriefText());
        showFeedback(dict.copiedMsg);
      } catch {
        showFeedback(dict.copyFailedMsg);
      }
    });

    // Interactive zooming 0-100 measurement ruler with hover-to-scroll (no click required)
    const ruler = document.getElementById('rulerScrollbar');
    const markers = document.getElementById('rulerMarkers');
    let hoveredRuler = false;
    let hoveredMarkers = false;
    let dragging = false;
    let pointerPct = null;
    let targetScrollY = null;
    let animTimer = null;
    let closeTimer = null;
    let glideRaf = null;
    let rafPending = false;

    function isExpanded() {
      return hoveredRuler || hoveredMarkers || dragging;
    }

    function triggerZoomTransition() {
      if (!ruler) {
        return;
      }
      ruler.classList.add('is-animating');
      if (markers) {
        markers.classList.add('is-animating');
      }
      window.clearTimeout(animTimer);
      animTimer = window.setTimeout(() => {
        ruler.classList.remove('is-animating');
        if (markers) {
          markers.classList.remove('is-animating');
        }
      }, 320);
    }

    function syncExpandedClass() {
      const open = isExpanded();
      if (ruler) {
        ruler.classList.toggle('is-expanded', open);
      }
      if (markers) {
        markers.classList.toggle('is-visible', open);
      }
    }

    function stopGlide() {
      if (glideRaf) {
        window.cancelAnimationFrame(glideRaf);
        glideRaf = null;
      }
      targetScrollY = null;
      document.documentElement.style.scrollBehavior = '';
    }

    function startGlideLoop() {
      if (glideRaf) {
        return;
      }
      document.documentElement.style.scrollBehavior = 'auto';
      function step() {
        if (targetScrollY === null || (!hoveredRuler && !dragging)) {
          stopGlide();
          return;
        }
        const current = window.scrollY;
        const diff = targetScrollY - current;
        if (Math.abs(diff) < 0.8) {
          window.scrollTo({ top: targetScrollY, behavior: 'instant' });
          app.ui.updateRulerPosition(true, pointerPct);
          glideRaf = null;
          return;
        }
        const ease = dragging ? 0.18 : 0.075;
        window.scrollTo({ top: current + diff * ease, behavior: 'instant' });
        app.ui.updateRulerPosition(true, pointerPct);
        glideRaf = window.requestAnimationFrame(step);
      }
      glideRaf = window.requestAnimationFrame(step);
    }

    function scheduleCollapse() {
      window.clearTimeout(closeTimer);
      closeTimer = window.setTimeout(() => {
        if (!isExpanded()) {
          stopGlide();
          pointerPct = null;
          syncExpandedClass();
          triggerZoomTransition();
          app.ui.updateRulerPosition(false, null);
        }
      }, 120);
    }

    function scheduleRulerUpdate() {
      if (rafPending) {
        return;
      }
      rafPending = true;
      window.requestAnimationFrame(() => {
        rafPending = false;
        app.ui.updateRulerPosition(isExpanded(), pointerPct);
      });
    }

    window.addEventListener('scroll', scheduleRulerUpdate, { passive: true });
    window.addEventListener('resize', scheduleRulerUpdate, { passive: true });

    if (ruler) {
      function calcPct(clientY) {
        const rect = ruler.getBoundingClientRect();
        const pad = 48;
        return Math.min(1, Math.max(0, (clientY - rect.top - pad) / Math.max(1, rect.height - pad * 2)));
      }

      function setHoverScrollTarget(clientY) {
        pointerPct = calcPct(clientY);
        const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        targetScrollY = pointerPct * maxScroll;
        app.ui.updateRulerPosition(true, pointerPct);
        startGlideLoop();
      }

      function stopDrag() {
        if (!dragging) {
          return;
        }
        dragging = false;
        if (!hoveredRuler && !hoveredMarkers) {
          scheduleCollapse();
        }
      }

      ruler.addEventListener('pointerenter', (e) => {
        window.clearTimeout(closeTimer);
        hoveredRuler = true;
        pointerPct = calcPct(e.clientY);
        syncExpandedClass();
        triggerZoomTransition();
        app.ui.updateRulerPosition(true, pointerPct);
      });

      ruler.addEventListener('pointerleave', () => {
        hoveredRuler = false;
        if (!dragging) {
          stopGlide();
          scheduleCollapse();
        }
      });

      if (markers) {
        markers.addEventListener('pointerenter', () => {
          if (!ruler.classList.contains('is-expanded')) {
            return;
          }
          window.clearTimeout(closeTimer);
          hoveredMarkers = true;
          stopGlide();
          syncExpandedClass();
        });
        markers.addEventListener('pointerleave', () => {
          hoveredMarkers = false;
          if (!dragging) {
            scheduleCollapse();
          }
        });
        markers.addEventListener('click', () => {
          window.clearTimeout(closeTimer);
          hoveredRuler = false;
          hoveredMarkers = false;
          dragging = false;
          pointerPct = null;
          stopGlide();
          syncExpandedClass();
          triggerZoomTransition();
          app.ui.updateRulerPosition(false, null);
        });
      }

      ruler.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        window.clearTimeout(closeTimer);
        dragging = true;
        syncExpandedClass();
        if (ruler.setPointerCapture) {
          ruler.setPointerCapture(e.pointerId);
        }
        setHoverScrollTarget(e.clientY);
      });

      window.addEventListener('pointermove', (e) => {
        if (dragging) {
          e.preventDefault();
          setHoverScrollTarget(e.clientY);
        } else if (hoveredRuler) {
          pointerPct = calcPct(e.clientY);
          app.ui.updateRulerPosition(true, pointerPct);
        }
      });

      window.addEventListener('pointerup', stopDrag);
      window.addEventListener('pointercancel', stopDrag);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window.ZeroLab = window.ZeroLab || {});
