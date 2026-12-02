(function () {
  "use strict";

  const WA_NUMBER = "5532998825125";
  const CONTACT_EMAIL = "italoaurelio0@gmail.com";

  // --- Theme toggle ---
  const themeBtn = document.getElementById("themeToggle");
  function syncThemeLabel() {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const nextLabel = isDark ? "Ativar tema claro" : "Ativar tema escuro";
    themeBtn.setAttribute("aria-label", nextLabel);
    themeBtn.setAttribute("title", nextLabel);
  }
  syncThemeLabel();

  themeBtn.addEventListener("click", () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const next = isDark ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("rm-theme", next);
    } catch (e) {}
    syncThemeLabel();
  });

  // --- Mobile drawer ---
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  mobileBtn.addEventListener("click", () => {
    const isHidden = mobileDrawer.hasAttribute("hidden");
    if (isHidden) {
      mobileDrawer.removeAttribute("hidden");
      mobileBtn.setAttribute("aria-expanded", "true");
      mobileBtn.textContent = "FECHAR";
    } else {
      mobileDrawer.setAttribute("hidden", "");
      mobileBtn.setAttribute("aria-expanded", "false");
      mobileBtn.textContent = "MENU";
    }
  });
  mobileDrawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileDrawer.setAttribute("hidden", "");
      mobileBtn.setAttribute("aria-expanded", "false");
      mobileBtn.textContent = "MENU";
    });
  });

  // --- Helpers ---
  const projects = Array.isArray(window.RM_PROJECTS) ? window.RM_PROJECTS : [];
  const featuredContainer = document.getElementById("featuredProjects");
  const indexContainer = document.getElementById("indexProjects");

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function buildRomaneioSchematic() {
    return `
      <svg viewBox="0 0 820 190" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Arquitetura técnica do Romaneio: Foto Mobile para S3, OCR Tesseract e Gemini, conferência e envio multicanal">
        <line x1="210" y1="88" x2="262" y2="88" stroke="currentColor" stroke-width="1.6"/>
        <line x1="262" y1="88" x2="290" y2="128" stroke="currentColor" stroke-width="1.6"/>
        <line x1="290" y1="128" x2="320" y2="128" stroke="currentColor" stroke-width="1.6"/>
        <line x1="510" y1="128" x2="546" y2="128" stroke="currentColor" stroke-width="1.6"/>
        <line x1="546" y1="128" x2="574" y2="88" stroke="currentColor" stroke-width="1.6"/>
        <line x1="574" y1="88" x2="612" y2="88" stroke="currentColor" stroke-width="1.6"/>
        <rect x="34" y="54" width="176" height="68" stroke="currentColor" stroke-width="1.5"/>
        <rect x="50" y="70" width="10" height="10" fill="#D95D39"/>
        <text x="68" y="79" fill="currentColor" font-family="IBM Plex Mono, monospace" font-size="11">01. CAMPO (EXPO)</text>
        <text x="50" y="102" fill="currentColor" fill-opacity="0.72" font-family="Instrument Sans, sans-serif" font-size="12">Foto + upload S3</text>
        <rect x="320" y="94" width="190" height="68" stroke="#D95D39" stroke-width="1.6"/>
        <rect x="336" y="110" width="10" height="10" fill="#D95D39"/>
        <text x="354" y="119" fill="currentColor" font-family="IBM Plex Mono, monospace" font-size="11">02. OCR + GEMINI</text>
        <text x="336" y="142" fill="currentColor" fill-opacity="0.72" font-family="Instrument Sans, sans-serif" font-size="12">FastAPI (7x mais rápido)</text>
        <rect x="612" y="54" width="174" height="68" stroke="#2E6F5E" stroke-width="1.6"/>
        <rect x="628" y="70" width="10" height="10" fill="#2E6F5E"/>
        <text x="646" y="79" fill="currentColor" font-family="IBM Plex Mono, monospace" font-size="11">03. CONFERÊNCIA</text>
        <text x="628" y="102" fill="currentColor" fill-opacity="0.72" font-family="Instrument Sans, sans-serif" font-size="12">14 clientes · 3 canais</text>
      </svg>
    `;
  }

  // --- Render Featured Showcase Plates (System Window Frame + Interactive Thumbs) ---
  const featuredList = projects.filter((p) => p.featured);
  const indexList = projects.filter((p) => !p.featured);

  featuredList.forEach((p, idx) => {
    const article = el("article", "case-plate" + (idx % 2 === 1 ? " is-reversed" : ""));

    const visual = el("div", "case-visual");
    const win = el("div", "shot-window");
    const winBar = el("div", "shot-bar");
    winBar.appendChild(el("span", "shot-bar-title", `${p.index} · ${p.name.toUpperCase()}`));
    const statusChip = el("span", "shot-bar-status");
    statusChip.appendChild(el("span", "status-dot", ""));
    statusChip.appendChild(document.createTextNode("EM PRODUÇÃO"));
    winBar.appendChild(statusChip);
    win.appendChild(winBar);

    const frame = el("div", "shot-stage");
    const mainImg = document.createElement("img");
    mainImg.loading = "lazy";
    mainImg.decoding = "async";
    const shots = p.screenshots || [];
    if (shots[0]) {
      mainImg.src = shots[0].src;
      mainImg.alt = shots[0].caption;
    } else if (p.thumbnail) {
      mainImg.src = p.thumbnail;
      mainImg.alt = `${p.name} — ${p.client}`;
    }
    frame.appendChild(mainImg);
    win.appendChild(frame);

    if (shots.length > 1) {
      const thumbStrip = el("div", "shot-thumbs");
      shots.forEach((shot, sIdx) => {
        const tBtn = document.createElement("button");
        tBtn.type = "button";
        tBtn.className = "shot-thumb" + (sIdx === 0 ? " is-active" : "");
        tBtn.setAttribute("aria-label", `Ver tela ${sIdx + 1}: ${shot.caption}`);
        const tImg = document.createElement("img");
        tImg.loading = "lazy";
        tImg.decoding = "async";
        tImg.src = shot.src;
        tImg.alt = "";
        tBtn.appendChild(tImg);
        tBtn.addEventListener("click", () => {
          mainImg.src = shot.src;
          mainImg.alt = shot.caption;
          thumbStrip.querySelectorAll(".shot-thumb").forEach((b) => b.classList.remove("is-active"));
          tBtn.classList.add("is-active");
        });
        thumbStrip.appendChild(tBtn);
      });
      win.appendChild(thumbStrip);
    }

    visual.appendChild(win);

    const content = el("div", "case-content");
    const top = el("div");

    const meta = el("div", "case-meta-line");
    meta.appendChild(el("span", "", `${p.index} · ${p.client.toUpperCase()}`));
    meta.appendChild(el("span", "", p.period));
    top.appendChild(meta);

    top.appendChild(el("h3", "case-title", p.name));
    top.appendChild(el("p", "case-tagline", p.tagline));

    const metrics = el("div", "case-metrics");
    (p.impact || []).slice(0, 3).forEach((m) => {
      const item = el("div", "metric-item");
      item.appendChild(el("strong", "", m.value));
      item.appendChild(el("span", "", m.label));
      metrics.appendChild(item);
    });
    top.appendChild(metrics);

    if (p.backstage && p.backstage.text) {
      const back = el("div", "case-backstage-box");
      back.appendChild(el("span", "backstage-kicker", `BASTIDOR · ${p.backstage.title}`));
      back.appendChild(el("p", "case-backstage-snippet", p.backstage.text));
      top.appendChild(back);
    }

    const actions = el("div", "case-actions");
    const openBtn = el("button", "btn btn-outline btn-mono", "LER DOSSIÊ COMPLETO");
    openBtn.type = "button";
    openBtn.addEventListener("click", () => openCaseModal(p.id));
    actions.appendChild(openBtn);

    if (p.liveUrl) {
      const liveLink = el("a", "mono-link", "Projeto ao vivo ↗");
      liveLink.href = p.liveUrl;
      liveLink.target = "_blank";
      liveLink.rel = "noopener";
      actions.appendChild(liveLink);
    }

    content.appendChild(top);
    content.appendChild(actions);

    article.appendChild(visual);
    article.appendChild(content);
    featuredContainer.appendChild(article);
  });

  // --- Render 2x2 Visual Grid for Cases 03–06 (Zero overlap on all widths) ---
  indexList.forEach((p) => {
    const card = el("article", "mini-case-card");

    const mediaBox = el("div", "mini-case-media");
    const bar = el("div", "shot-bar shot-bar-compact");
    bar.appendChild(el("span", "shot-bar-title", `${p.index} · ${p.client.toUpperCase()}`));
    bar.appendChild(el("span", "mono-meta", p.period));
    mediaBox.appendChild(bar);

    if (p.thumbnail) {
      const stage = el("div", "mini-shot-stage");
      const img = document.createElement("img");
      img.loading = "lazy";
      img.decoding = "async";
      img.src = p.thumbnail;
      img.alt = `${p.name} — ${p.client}`;
      stage.appendChild(img);
      mediaBox.appendChild(stage);
    } else if (p.hasSchematic) {
      const schWrap = el("div", "mini-schematic-stage");
      schWrap.innerHTML = buildRomaneioSchematic();
      mediaBox.appendChild(schWrap);
    }
    card.appendChild(mediaBox);

    const body = el("div", "mini-case-body");
    body.appendChild(el("h4", "mini-case-title", p.name));
    body.appendChild(el("p", "mini-case-tagline", p.tagline));

    const kpiBar = el("div", "mini-case-kpis");
    (p.impact || []).slice(0, 2).forEach((m) => {
      const chip = el("span", "kpi-chip");
      chip.appendChild(el("strong", "", m.value));
      chip.appendChild(document.createTextNode(` ${m.label}`));
      kpiBar.appendChild(chip);
    });
    body.appendChild(kpiBar);

    const foot = el("div", "mini-case-foot");
    const stackMeta = el("span", "mono-meta", (p.stack || []).slice(0, 3).join(" · "));
    stackMeta.setAttribute("translate", "no");
    foot.appendChild(stackMeta);
    const btn = el("button", "btn btn-outline btn-mono btn-xs", "ABRIR DOSSIÊ");
    btn.type = "button";
    btn.addEventListener("click", () => openCaseModal(p.id));
    foot.appendChild(btn);
    body.appendChild(foot);

    card.appendChild(body);
    indexContainer.appendChild(card);
  });

  // --- Render Founder Experience & Education ---
  const expList = document.getElementById("experienceList");
  (window.RM_EXPERIENCE || []).forEach((item) => {
    const box = el("div", "cred-item");
    box.appendChild(el("span", "mono-meta", `${item.period} · ${item.org}`));
    box.appendChild(el("strong", "", item.role));
    box.appendChild(el("p", "", item.summary));
    expList.appendChild(box);
  });

  const eduList = document.getElementById("educationList");
  (window.RM_EDUCATION || []).forEach((item) => {
    const box = el("div", "cred-item");
    box.appendChild(el("span", "mono-meta", item.period));
    box.appendChild(el("strong", "", item.title));
    box.appendChild(el("p", "", item.place));
    eduList.appendChild(box);
  });

  // --- Case Modal Logic ---
  const modal = document.getElementById("caseModal");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const galleryImg = document.getElementById("galleryImg");
  const gallerySchematic = document.getElementById("gallerySchematic");
  const galleryCaption = document.getElementById("galleryCaption");
  const galleryCounter = document.getElementById("galleryCounter");
  const galleryControls = document.getElementById("galleryControls");
  const prevShotBtn = document.getElementById("prevShotBtn");
  const nextShotBtn = document.getElementById("nextShotBtn");

  let activeProject = null;
  let activeShotIndex = 0;
  let lastTrigger = null;

  function renderGallery() {
    if (!activeProject) return;
    const shots = activeProject.screenshots || [];
    if (shots.length > 0) {
      galleryImg.hidden = false;
      gallerySchematic.hidden = true;
      const current = shots[activeShotIndex];
      galleryImg.src = current.src;
      galleryImg.alt = current.caption;
      galleryCaption.textContent = current.caption;
      galleryCounter.textContent = `${activeShotIndex + 1} / ${shots.length}`;
      galleryControls.hidden = shots.length <= 1;
    } else {
      galleryImg.hidden = true;
      galleryImg.src = "";
      gallerySchematic.hidden = false;
      gallerySchematic.innerHTML = buildRomaneioSchematic();
      galleryCaption.textContent = "Esquema técnico do fluxo em produção (aplicativo interno sem captura pública)";
      galleryControls.hidden = true;
    }
  }

  function openCaseModal(id) {
    const found = projects.find((item) => item.id === id);
    if (!found) return;
    lastTrigger = document.activeElement;
    activeProject = found;
    activeShotIndex = 0;

    document.getElementById("modalMeta").textContent = `${found.index} · ${found.client} · ${found.period} · ${found.role}`;
    document.getElementById("modalTitle").textContent = found.name;
    document.getElementById("modalTagline").textContent = found.tagline;
    document.getElementById("modalProblem").textContent = found.problem;
    document.getElementById("modalOverview").textContent = found.longDescription;

    const impactWrap = document.getElementById("modalImpact");
    impactWrap.innerHTML = "";
    (found.impact || []).forEach((m) => {
      const cell = el("div", "modal-impact-cell");
      cell.appendChild(el("strong", "", m.value));
      cell.appendChild(el("span", "", m.label));
      impactWrap.appendChild(cell);
    });

    const hl = document.getElementById("modalHighlights");
    hl.innerHTML = "";
    (found.highlights || []).forEach((line) => {
      hl.appendChild(el("li", "", line));
    });

    document.getElementById("modalBackstageTitle").textContent = found.backstage.title;
    document.getElementById("modalBackstageText").textContent = found.backstage.text;
    document.getElementById("modalStackList").textContent = (found.stack || []).join(" · ");

    const liveWrap = document.getElementById("modalLiveWrap");
    const liveLink = document.getElementById("modalLiveLink");
    if (found.liveUrl) {
      liveWrap.hidden = false;
      liveLink.href = found.liveUrl;
    } else {
      liveWrap.hidden = true;
      liveLink.href = "#";
    }

    renderGallery();
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    closeModalBtn.focus();
  }

  function closeCaseModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  }

  prevShotBtn.addEventListener("click", () => {
    if (!activeProject || !activeProject.screenshots.length) return;
    activeShotIndex = (activeShotIndex - 1 + activeProject.screenshots.length) % activeProject.screenshots.length;
    renderGallery();
  });

  nextShotBtn.addEventListener("click", () => {
    if (!activeProject || !activeProject.screenshots.length) return;
    activeShotIndex = (activeShotIndex + 1) % activeProject.screenshots.length;
    renderGallery();
  });

  closeModalBtn.addEventListener("click", closeCaseModal);
  modalBackdrop.addEventListener("click", closeCaseModal);

  document.addEventListener("keydown", (ev) => {
    if (!modal.classList.contains("is-open")) return;
    if (ev.key === "Escape") closeCaseModal();
    if (ev.key === "ArrowLeft") prevShotBtn.click();
    if (ev.key === "ArrowRight") nextShotBtn.click();
  });

  window.rmOpenCase = openCaseModal;

  // --- Contact Diagnostic Form ---
  const form = document.getElementById("contactForm");
  const fName = document.getElementById("fName");
  const fCompany = document.getElementById("fCompany");
  const fScope = document.getElementById("fScope");
  const fNotes = document.getElementById("fNotes");
  const errName = document.getElementById("errName");
  const errCompany = document.getElementById("errCompany");
  const errNotes = document.getElementById("errNotes");
  const feedback = document.getElementById("formFeedback");

  function validateForm() {
    let ok = true;
    errName.textContent = "";
    errCompany.textContent = "";
    errNotes.textContent = "";

    if (!fName.value.trim()) {
      errName.textContent = "Informe seu nome para identificar o contato.";
      ok = false;
    }
    if (!fCompany.value.trim()) {
      errCompany.textContent = "Informe o nome da empresa ou operação.";
      ok = false;
    }
    if (fNotes.value.trim().length < 12) {
      errNotes.textContent = "Descreva brevemente o processo ou sistema (mínimo 12 caracteres).";
      ok = false;
    }
    return ok;
  }

  function buildMessage() {
    return [
      "Olá Ítalo / Rede Moinho,",
      `Nome: ${fName.value.trim()}`,
      `Empresa: ${fCompany.value.trim()}`,
      `Frente: ${fScope.value}`,
      `Contexto: ${fNotes.value.trim()}`
    ].join("\n");
  }

  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    feedback.textContent = "";
    if (!validateForm()) return;
    const text = buildMessage();
    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener");
    feedback.textContent = "Resumo preparado e direcionado para o WhatsApp.";
  });

  document.getElementById("emailBtn").addEventListener("click", () => {
    feedback.textContent = "";
    if (!validateForm()) return;
    const subject = `Diagnóstico técnico — ${fCompany.value.trim()}`;
    const body = buildMessage();
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    feedback.textContent = "Cliente de e-mail acionado com o diagnóstico.";
  });

  document.getElementById("copyBriefBtn").addEventListener("click", () => {
    feedback.textContent = "";
    if (!validateForm()) return;
    const text = buildMessage();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => {
          feedback.textContent = "Resumo copiado para a área de transferência.";
        },
        () => {
          feedback.textContent = "Não foi possível copiar automaticamente; use WhatsApp ou e-mail.";
        }
      );
    } else {
      feedback.textContent = "Resumo pronto para envio pelo WhatsApp ou e-mail.";
    }
  });

  // --- Hero Windmill Physics Easter Egg ---
  const heroEmblem = document.querySelector(".hero-emblem");
  const heroRotors = [
    document.getElementById("hero-l-Mask-Rotor-Cutouts"),
    document.getElementById("hero-l-Pas-do-Moinho"),
    document.getElementById("hero-d-Mask-Rotor-Cutouts"),
    document.getElementById("hero-d-Pas-do-Moinho")
  ].filter(Boolean);

  const reducedMotionQuery = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");
  if (heroEmblem && heroRotors.length === 4 && !(reducedMotionQuery && reducedMotionQuery.matches)) {
    const BASE_SPEED = 360 / 22;
    let angle = 0;
    let drive = 0;
    let extraVel = 0;
    let lastTime = performance.now();
    let rafId = null;

    heroEmblem.classList.add("is-js-driven");

    function boostWindmill() {
      drive = Math.min(drive + 580, 1300);
    }

    window.rmBoostWindmill = boostWindmill;
    heroEmblem.addEventListener("click", boostWindmill);

    function tickWindmill(now) {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      drive *= Math.exp(-3.2 * dt);
      if (drive > extraVel) {
        extraVel += (drive - extraVel) * (1 - Math.exp(-11.0 * dt));
      } else {
        extraVel *= Math.exp(-0.85 * dt);
      }

      if (extraVel < 0.05 && drive < 0.05) {
        extraVel = 0;
        drive = 0;
      }

      angle = (angle + (BASE_SPEED + extraVel) * dt) % 360;
      const transformValue = `rotate(${angle.toFixed(3)}deg)`;
      for (let i = 0; i < heroRotors.length; i++) {
        heroRotors[i].style.transform = transformValue;
      }

      rafId = window.requestAnimationFrame(tickWindmill);
    }

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) {
        lastTime = performance.now();
      }
    });

    if (reducedMotionQuery && reducedMotionQuery.addEventListener) {
      reducedMotionQuery.addEventListener("change", (ev) => {
        if (ev.matches && rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
          heroEmblem.classList.remove("is-js-driven");
          for (let i = 0; i < heroRotors.length; i++) {
            heroRotors[i].style.transform = "";
          }
        }
      });
    }

    rafId = window.requestAnimationFrame(tickWindmill);
  }
})();
