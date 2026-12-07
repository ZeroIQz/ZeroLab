// Pure DOM rendering helpers + mathematical drafting spiral (CSP-safe, no innerHTML)
(function (app) {
  const SVG_NS = 'http://www.w3.org/2000/svg';

  const TILE_COLORS = ['tile-emerald', 'tile-cobalt', 'tile-vermilion', 'tile-amber', 'tile-sky', 'tile-crimson'];

  const ICON_PATHS = {
    pen: ['M12 20h9', 'M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z'],
    spark: ['M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z'],
    check: ['M9 11l3 3L22 4', 'M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11'],
    book: ['M4 19.5A2.5 2.5 0 0 1 6.5 17H20', 'M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z'],
    doc: ['M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z', 'M14 2v6h6', 'M8 13h8', 'M8 17h6'],
    chart: ['M18 20V10', 'M12 20V4', 'M6 20v-6']
  };

  let spiralBuilt = false;
  let rulerBuilt = false;

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) {
      node.className = className;
    }
    if (text !== undefined) {
      node.textContent = text;
    }
    return node;
  }

  function svgEl(tag, attrs) {
    const node = document.createElementNS(SVG_NS, tag);
    Object.keys(attrs).forEach((k) => node.setAttribute(k, String(attrs[k])));
    return node;
  }

  function buildIconSvg(name) {
    const svg = svgEl('svg', { viewBox: '0 0 24 24' });
    (ICON_PATHS[name] || ICON_PATHS.doc).forEach((d) => {
      svg.appendChild(svgEl('path', { d }));
    });
    return svg;
  }

  function clearNode(node) {
    while (node.firstChild) {
      node.removeChild(node.firstChild);
    }
  }

  // Generate an Archimedean/logarithmic multi-arm drafting spiral + orbiting craft tiles
  function ensureSpiralBuilt(services) {
    if (spiralBuilt) {
      return;
    }
    const rotor = document.getElementById('spiralRotor');
    if (!rotor) {
      return;
    }
    spiralBuilt = true;

    const svg = svgEl('svg', { viewBox: '0 0 1400 1400', class: 'spiral-svg' });
    const cx = 700;
    const cy = 700;
    const arms = 4;

    for (let arm = 0; arm < arms; arm += 1) {
      const offset = (arm * Math.PI * 2) / arms;
      const pts = [];
      for (let step = 0; step <= 260; step += 1) {
        const t = step * 0.05;
        const r = 165 + 56 * t;
        if (r > 760) {
          break;
        }
        const angle = t + offset;
        const x = (cx + r * Math.cos(angle)).toFixed(1);
        const y = (cy + r * Math.sin(angle)).toFixed(1);
        pts.push(`${step === 0 ? 'M' : 'L'}${x} ${y}`);
      }
      const isPrimaryArm = arm % 2 === 0;
      svg.appendChild(svgEl('path', {
        d: pts.join(' '),
        fill: 'none',
        stroke: isPrimaryArm ? 'rgba(255, 255, 255, 0.28)' : 'rgba(255, 255, 255, 0.11)',
        'stroke-width': isPrimaryArm ? '1.35' : '0.9'
      }));
    }

    // Fine faint reference rings for drafting precision
    [280, 440, 600].forEach((r) => {
      svg.appendChild(svgEl('circle', {
        cx,
        cy,
        r,
        fill: 'none',
        stroke: 'rgba(255, 255, 255, 0.06)',
        'stroke-width': '0.8',
        'stroke-dasharray': '3 7'
      }));
    });

    rotor.appendChild(svg);

    // Mount the 6 colorful craft tiles on the spiral arms (counter-rotating upright)
    services.slice(0, 6).forEach((svc, idx) => {
      const tile = el('div', `orbit-tile ${TILE_COLORS[idx]} pos-${idx + 1}`);
      tile.appendChild(buildIconSvg(svc.icon));
      rotor.appendChild(tile);
    });
  }

  function renderStaticStrings(dict) {
    const { state } = app.store;
    document.documentElement.lang = state.lang;
    document.documentElement.dir = dict.dir;

    const langBtn = document.getElementById('langToggle');
    if (langBtn) {
      langBtn.textContent = dict.langToggle;
    }

    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.getAttribute('data-i18n');
      if (key && dict.strings[key]) {
        node.textContent = dict.strings[key];
      }
    });
  }

  function renderServices(dict) {
    const grid = document.getElementById('servicesGrid');
    clearNode(grid);
    dict.services.forEach((svc) => {
      const card = el('article', 'card');
      card.appendChild(el('span', 'card-num', svc.num));
      card.appendChild(el('h3', 'card-title', svc.title));
      card.appendChild(el('p', 'card-desc', svc.desc));
      card.appendChild(el('div', 'card-outcome', svc.deliverable));
      grid.appendChild(card);
    });
  }

  function renderHumanizePreview(dict) {
    const container = document.getElementById('humanizeView');
    clearNode(container);
    const s = dict.humanizeSample;

    const cards = [
      { cls: 'diff-card is-before', label: s.beforeLabel, pill: s.beforePill, pillCls: 'diff-pill before', text: s.beforeText, note: s.beforeNote },
      { cls: 'diff-card is-after', label: s.afterLabel, pill: s.afterPill, pillCls: 'diff-pill after', text: s.afterText, note: s.afterNote }
    ];

    cards.forEach((item) => {
      const card = el('div', item.cls);
      const head = el('div', 'diff-head');
      head.appendChild(el('span', 'diff-label', item.label));
      head.appendChild(el('span', item.pillCls, item.pill));

      const body = el('div', 'diff-body');
      body.appendChild(el('p', 'diff-text', item.text));
      body.appendChild(el('div', 'diff-note', item.note));

      card.appendChild(head);
      card.appendChild(body);
      container.appendChild(card);
    });
  }

  function renderReviewPreview(dict, onSelectTag) {
    const { state } = app.store;
    const excerptEl = document.getElementById('manuscriptExcerpt');
    clearNode(excerptEl);

    dict.excerptParagraphs.forEach((segments) => {
      const p = el('p', 'sheet-para');
      segments.forEach((seg) => {
        if (!seg.tag) {
          p.appendChild(document.createTextNode(seg.text));
        } else {
          const activeClass = state.activeTag === seg.tag ? ' is-active' : '';
          const btn = el('button', `audit-mark ${seg.level}${activeClass}`, `[${seg.tag}] ${seg.text}`);
          btn.type = 'button';
          btn.addEventListener('click', () => onSelectTag(seg.tag));
          p.appendChild(btn);
        }
      });
      excerptEl.appendChild(p);
    });

    const tabsEl = document.getElementById('tagTabs');
    clearNode(tabsEl);
    Object.keys(dict.findings).forEach((tagId) => {
      const activeClass = state.activeTag === tagId ? ' is-active' : '';
      const tab = el('button', `tag-btn${activeClass}`, tagId);
      tab.type = 'button';
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-selected', state.activeTag === tagId ? 'true' : 'false');
      tab.addEventListener('click', () => onSelectTag(tagId));
      tabsEl.appendChild(tab);
    });

    const inspectorEl = document.getElementById('inspectorContent');
    clearNode(inspectorEl);
    const f = dict.findings[state.activeTag] || dict.findings.C1;
    inspectorEl.appendChild(el('span', `badge ${f.level}`, `${state.activeTag} — ${f.severity}`));
    inspectorEl.appendChild(el('h3', 'card-title', f.where));
    inspectorEl.appendChild(el('p', 'card-desc', f.why));
    inspectorEl.appendChild(el('div', 'inspector-fix', f.fix));
  }

  function renderFaq(dict) {
    const list = document.getElementById('faqList');
    if (!list) {
      return;
    }
    clearNode(list);
    dict.faqs.forEach((item, idx) => {
      const details = document.createElement('details');
      details.className = 'faq-item';
      if (idx === 0) {
        details.open = true;
      }
      details.appendChild(el('summary', 'faq-summary', item.q));
      details.appendChild(el('p', 'faq-answer', item.a));
      list.appendChild(details);
    });
  }

  function syncPreviewMode() {
    const isHumanize = app.store.state.previewMode === 'humanize';
    document.getElementById('humanizeView').classList.toggle('hidden', !isHumanize);
    document.getElementById('reviewView').classList.toggle('hidden', isHumanize);

    const hBtn = document.getElementById('modeHumanize');
    const rBtn = document.getElementById('modeReview');
    hBtn.classList.toggle('is-active', isHumanize);
    hBtn.setAttribute('aria-selected', isHumanize ? 'true' : 'false');
    rBtn.classList.toggle('is-active', !isHumanize);
    rBtn.setAttribute('aria-selected', !isHumanize ? 'true' : 'false');
  }

  function renderScopeBuilder(dict, onToggleService) {
    const { state } = app.store;
    const listEl = document.getElementById('scopeChecklist');
    clearNode(listEl);

    dict.services.forEach((svc) => {
      const checked = state.selectedServices.has(svc.id);
      const label = el('label', `check-item${checked ? ' is-selected' : ''}`);
      const input = document.createElement('input');
      input.type = 'checkbox';
      input.checked = checked;
      input.addEventListener('change', () => onToggleService(svc.id));

      const textWrap = el('div');
      textWrap.appendChild(el('span', 'check-title', svc.title));
      textWrap.appendChild(el('span', 'check-sub', svc.deliverable));

      label.appendChild(input);
      label.appendChild(textWrap);
      listEl.appendChild(label);
    });

    const selected = dict.services.filter((s) => state.selectedServices.has(s.id));
    document.getElementById('summaryMeta').textContent = dict.selectedCountLabel(selected.length);

    const sumList = document.getElementById('summaryList');
    clearNode(sumList);
    if (selected.length === 0) {
      sumList.appendChild(el('li', '', dict.emptySelection));
    } else {
      selected.forEach((s) => {
        sumList.appendChild(el('li', '', `${s.num}. ${s.title}`));
      });
    }

    const emailLink = document.getElementById('emailBriefLink');
    if (emailLink) {
      const subject = encodeURIComponent('ZeroLab Research Brief');
      const bodyLines = selected.length > 0
        ? ['ZeroLab Research Brief', '----------------------', ...selected.map((s) => `- ${s.title}`)]
        : ['Hello ZeroLab,'];
      const body = encodeURIComponent(bodyLines.join('\n'));
      emailLink.href = `mailto:contact@zerolab.agency?subject=${subject}&body=${body}`;
    }
  }

  // Build 0-100 zooming drafting measurement ruler ticks
  function ensureRulerBuilt() {
    if (rulerBuilt) {
      return;
    }
    const trackEl = document.getElementById('rulerTrack');
    if (!trackEl) {
      return;
    }
    rulerBuilt = true;

    for (let i = 0; i <= 100; i += 1) {
      const isMajor = i % 5 === 0;
      const tick = el('span', isMajor ? 'ruler-tick is-major' : 'ruler-tick');
      tick.style.top = `${i}%`;
      trackEl.appendChild(tick);

      if (isMajor) {
        const num = el('span', 'ruler-num', String(i));
        num.style.top = `${i}%`;
        trackEl.appendChild(num);
      }
    }
  }

  function updateRulerPosition(expanded, pointerPct) {
    const ruler = document.getElementById('rulerScrollbar');
    const track = document.getElementById('rulerTrack');
    const thumb = document.getElementById('rulerThumb');
    const needle = document.getElementById('rulerNeedle');
    const pctEl = document.getElementById('rulerPct');
    if (!ruler || !track || !thumb || !needle || !pctEl) {
      return;
    }

    const docHeight = document.documentElement.scrollHeight;
    const viewHeight = window.innerHeight;
    const maxScroll = Math.max(1, docHeight - viewHeight);
    const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    const pad = 48;
    const overviewH = Math.max(120, viewHeight - pad * 2);

    ruler.setAttribute('aria-valuenow', String(Math.round(ratio * 100)));

    if (expanded) {
      track.style.height = `${overviewH}px`;
      track.style.transform = `translate3d(0px, ${pad}px, 0px)`;
    } else {
      // Zoomed 1:1 tape measure scrolling with the document
      const fullTapeH = Math.max(overviewH * 4.5, docHeight - pad * 2);
      const offset = pad - ratio * Math.max(0, fullTapeH - overviewH);
      track.style.height = `${fullTapeH}px`;
      track.style.transform = `translate3d(0px, ${offset}px, 0px)`;
    }

    const thumbH = Math.max(38, Math.min(overviewH, (viewHeight / Math.max(1, docHeight)) * overviewH));
    const thumbY = pad + ratio * (overviewH - thumbH);
    thumb.style.height = `${thumbH}px`;
    thumb.style.transform = `translate3d(0px, ${thumbY}px, 0px)`;

    const activePct = typeof pointerPct === 'number' ? pointerPct : ratio;
    const needleY = pad + activePct * overviewH;
    needle.style.transform = `translate3d(0px, ${needleY}px, 0px)`;
    pctEl.textContent = `${Math.round(activePct * 100)}%`;

    updateRulerMarkers(expanded, pad, overviewH, maxScroll, viewHeight);
  }

  let markersLang = null;
  let markerGroups = [];

  function ensureMarkersBuilt(dict) {
    const markersEl = document.getElementById('rulerMarkers');
    if (!markersEl || markersLang === app.store.state.lang) {
      return markersEl;
    }
    markersLang = app.store.state.lang;
    markerGroups = [];

    const isRtl = app.store.state.lang === 'ar';
    const sections = [
      { id: 'top', label: 'ZEROLAB' },
      { id: 'services', label: dict.strings.navServices },
      { id: 'preview', label: dict.strings.navPreview },
      { id: 'scope', label: dict.strings.navScope },
      { id: 'faq', label: dict.strings.navFaq }
    ];

    clearNode(markersEl);

    sections.forEach((sec) => {
      const hitbox = el('a', 'ruler-marker-hitbox');
      hitbox.href = `#${sec.id}`;
      hitbox.setAttribute('aria-label', `Jump to ${sec.label}`);
      markersEl.appendChild(hitbox);

      // Split into individual letters for Latin; words for Arabic to keep cursive ligatures intact
      const tokens = isRtl && sec.id !== 'top'
        ? sec.label.split(' ').reverse()
        : Array.from(sec.label);

      const glyphs = [];
      let cursor = 0;
      tokens.forEach((tok, idx) => {
        const span = el('span', 'ruler-glyph', tok);
        span.setAttribute('aria-hidden', 'true');
        markersEl.appendChild(span);
        const rawW = span.getBoundingClientRect().width || (tok === ' ' ? 6 : 9);
        const step = isRtl && sec.id !== 'top' ? rawW + (idx < tokens.length - 1 ? 6 : 0) : rawW + 1.2;
        glyphs.push({ node: span, centerX: cursor + rawW / 2, width: rawW });
        cursor += step;
      });

      const totalWidth = Math.max(1, cursor);
      glyphs.forEach((g) => {
        g.distFromRight = Math.max(0, totalWidth - g.centerX);
      });

      markerGroups.push({ id: sec.id, hitbox, glyphs, totalWidth, currentProgress: sec.id === 'top' ? 1 : 0 });
    });

    return markersEl;
  }

  // Sample (x, y, rot) along the 5-segment rail: bottom horizontal -> bottom arc -> vertical ruler -> top arc -> top horizontal
  function sampleGlyphRail(rawS, distFromRight, railX, bottomY, topY, radius) {
    const r = Math.min(radius, Math.max(8, (bottomY - topY) * 0.35));
    const arcLen = (Math.PI / 2) * r;
    const vertLen = Math.max(0, (bottomY - r) - (topY + r));
    const endX = railX - r;

    const totalLen = distFromRight + arcLen + vertLen + arcLen + distFromRight;
    const s = Math.min(totalLen, Math.max(0, rawS));

    if (s <= distFromRight) {
      return { x: endX - distFromRight + s, y: bottomY, rot: 0 };
    }
    const s1 = s - distFromRight;
    if (s1 <= arcLen) {
      const a = s1 / r;
      return {
        x: endX + r * Math.sin(a),
        y: (bottomY - r) + r * Math.cos(a),
        rot: -(a * 180) / Math.PI
      };
    }
    const s2 = s1 - arcLen;
    if (s2 <= vertLen) {
      return { x: railX, y: (bottomY - r) - s2, rot: -90 };
    }
    const s3 = s2 - vertLen;
    if (s3 <= arcLen) {
      const u = s3 / r;
      return {
        x: endX + r * Math.cos(u),
        y: (topY + r) - r * Math.sin(u),
        rot: -90 * (1 - u / (Math.PI / 2))
      };
    }
    const s4 = s3 - arcLen;
    return { x: endX - s4, y: topY, rot: 0 };
  }

  let railRaf = null;
  let lastRailArgs = null;

  function renderMarkerFrame() {
    if (!lastRailArgs) {
      railRaf = null;
      return;
    }
    const { expanded, pad, overviewH, maxScroll, viewHeight } = lastRailArgs;
    const dict = app.CONTENT[app.store.state.lang];
    const markersEl = ensureMarkersBuilt(dict);
    if (!markersEl || markerGroups.length === 0) {
      railRaf = null;
      return;
    }

    const viewW = window.innerWidth;
    const railX = viewW - 66;
    const radius = 42;
    const parkRightX = railX - radius;
    const topDockBase = 70;
    const rowGap = 22;
    const topTrigger = 60;
    const bottomTrigger = viewHeight * 0.94;

    let activeIdx = 0;
    const rects = markerGroups.map((grp) => {
      const target = document.getElementById(grp.id);
      return target ? target.getBoundingClientRect().top : 0;
    });
    rects.forEach((topPx, idx) => {
      if (topPx <= viewHeight * 0.42) {
        activeIdx = idx;
      }
    });

    let needsMoreFrames = false;

    markerGroups.forEach((grp, idx) => {
      const target = document.getElementById(grp.id);
      if (!target) {
        return;
      }
      const isActive = idx === activeIdx;

      if (expanded) {
        const secPct = Math.min(1, Math.max(0, target.offsetTop / maxScroll));
        const y = pad + secPct * overviewH;
        const rightEdge = viewW - 72;
        grp.hitbox.style.left = `${rightEdge - grp.totalWidth}px`;
        grp.hitbox.style.top = `${y - 11}px`;
        grp.hitbox.style.width = `${grp.totalWidth + 8}px`;

        grp.glyphs.forEach((g) => {
          g.node.classList.toggle('is-active', isActive);
          const x = rightEdge - g.distFromRight;
          g.node.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0px) translate(-50%, -50%) rotate(0deg)`;
        });
        return;
      }

      const topY = topDockBase + idx * rowGap;
      const bottomSlot = Math.max(0, markerGroups.length - 1 - idx);
      const bottomY = viewHeight - 26 - bottomSlot * rowGap;

      let targetProgress = 0;
      if (idx === 0 || rects[idx] <= topTrigger) {
        targetProgress = 1;
      } else if (rects[idx] >= bottomTrigger) {
        targetProgress = 0;
      } else {
        targetProgress = 1 - (rects[idx] - topTrigger) / Math.max(1, bottomTrigger - topTrigger);
      }

      const diff = targetProgress - grp.currentProgress;
      if (Math.abs(diff) > 0.0015) {
        grp.currentProgress += diff * 0.12;
        needsMoreFrames = true;
      } else {
        grp.currentProgress = targetProgress;
      }

      const r = Math.min(radius, Math.max(8, (bottomY - topY) * 0.35));
      const arcLen = (Math.PI / 2) * r;
      const vertLen = Math.max(0, (bottomY - r) - (topY + r));
      const totalTravel = grp.totalWidth + arcLen + vertLen + arcLen + grp.totalWidth;
      const rawS = grp.currentProgress * totalTravel;

      const hitboxY = grp.currentProgress >= 0.5 ? topY : bottomY;
      grp.hitbox.style.left = `${parkRightX - grp.totalWidth}px`;
      grp.hitbox.style.top = `${hitboxY - 11}px`;
      grp.hitbox.style.width = `${grp.totalWidth + 8}px`;

      grp.glyphs.forEach((g) => {
        g.node.classList.toggle('is-active', isActive);
        const pt = sampleGlyphRail(rawS, g.distFromRight, railX, bottomY, topY, radius);
        g.node.style.transform = `translate3d(${pt.x.toFixed(1)}px, ${pt.y.toFixed(1)}px, 0px) translate(-50%, -50%) rotate(${pt.rot.toFixed(1)}deg)`;
      });
    });

    if (needsMoreFrames) {
      railRaf = window.requestAnimationFrame(renderMarkerFrame);
    } else {
      railRaf = null;
    }
  }

  function updateRulerMarkers(expanded, pad, overviewH, maxScroll, viewHeight) {
    lastRailArgs = { expanded, pad, overviewH, maxScroll, viewHeight };
    if (!railRaf) {
      renderMarkerFrame();
    }
  }

  function renderAll(handlers) {
    const dict = app.CONTENT[app.store.state.lang];
    ensureSpiralBuilt(dict.services);
    ensureRulerBuilt();
    renderStaticStrings(dict);
    renderServices(dict);
    renderHumanizePreview(dict);
    renderReviewPreview(dict, handlers.onSelectTag);
    syncPreviewMode();
    renderScopeBuilder(dict, handlers.onToggleService);
    renderFaq(dict);
    updateRulerPosition();
  }

  app.ui = { renderAll, updateRulerPosition };
})(window.ZeroLab = window.ZeroLab || {});
