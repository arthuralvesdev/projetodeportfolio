(() => {
  const data = window.PORTFOLIO_DATA;
  const languages = data.translations;
  const languageButtons = [...document.querySelectorAll("[data-language]")];
  const tableBody = document.querySelector("#project-rows");
  const filterBar = document.querySelector("#project-filters");
  const featuredGrid = document.querySelector("#featured-grid");
  const projectsOverline = document.querySelector("#projects-overline");
  const dossierModal = document.querySelector("#dossier-modal");
  const dossierClose = document.querySelector("#dossier-close");
  const map = document.querySelector("#terrain-map");
  const mapFrame = document.querySelector("#map-frame");
  const mapViewport = document.querySelector("#map-viewport");
  const menuToggle = document.querySelector("#menu-toggle");
  const mainNav = document.querySelector("#main-nav");
  const routesLayer = map.querySelector("[data-map-layer='links']");
  const projectsLayer = map.querySelector("[data-map-layer='projects']");
  const nearOutput = document.querySelector("#readout-near");
  function detectInitialLanguage() {
    try {
      const param = new URLSearchParams(window.location.search).get("lang");
      if (param === "en" || param === "pt") return param;
    } catch (_) {}
    try {
      const saved = localStorage.getItem("arthur-portfolio-language");
      if (saved === "en" || saved === "pt") return saved;
    } catch (_) {
      // Language still works in private browsing modes that block storage.
    }
    const browserLang = (navigator.language || "").toLowerCase();
    return browserLang.startsWith("pt") ? "pt" : "en";
  }

  let language = detectInitialLanguage();
  let activeCategory = "all";
  let highlightedProjectId = null;
  let activeDossierId = null;
  let lastDossierTrigger = null;

  const tr = (key) => languages[language][key] || key;
  const localized = (value) => typeof value === "string" ? value : value[language];
  const categoryLabel = (category) => {
    const mapKey = { product: "catProduct", automation: "catAutomation", mobile: "catMobile", study: "catStudy" };
    return tr(mapKey[category] || category);
  };
  const visibilityLabel = (visibility) => tr(visibility === "private" ? "visibilityPrivate" : "visibilityPublic");
  const padCount = (count) => String(count).padStart(2, "0");
  const filteredProjects = () => activeCategory === "all"
    ? data.projects
    : data.projects.filter((project) => project.category === activeCategory);

  function updateProjectsOverline(visibleCount = data.projects.length) {
    if (!projectsOverline) return;
    const total = data.projects.length;
    projectsOverline.textContent = activeCategory === "all"
      ? `${tr("projectsOverlinePrefix")} / ${padCount(total)} ${tr("projectsOverlineUnit")}`
      : `${tr("projectsOverlinePrefix")} / ${padCount(visibleCount)} ${tr("projectsOverlineOf")} ${padCount(total)} ${tr("projectsOverlineUnit")}`;
  }

  function renderFilterChips() {
    if (!filterBar || !data.projectCategories) return;
    filterBar.innerHTML = data.projectCategories.map((cat) => {
      const count = cat.key === "all"
        ? data.projects.length
        : data.projects.filter((p) => p.category === cat.key).length;
      return `<button type="button" class="filter-chip" data-filter-category="${cat.key}" aria-pressed="${String(activeCategory === cat.key)}">
        <span>${localized(cat.label)}</span><span class="filter-count">${padCount(count)}</span>
      </button>`;
    }).join("");
  }

  function syncMapFilter() {
    const visibleIds = new Set(filteredProjects().map((p) => p.id));
    projectsLayer.querySelectorAll("[data-project-id]").forEach((pin) => {
      const hidden = !visibleIds.has(pin.dataset.projectId);
      pin.classList.toggle("is-filtered-out", hidden);
      pin.setAttribute("tabindex", hidden ? "-1" : "0");
    });
    routesLayer.querySelectorAll("[data-route-id]").forEach((route) => {
      route.classList.toggle("is-filtered-out", !visibleIds.has(route.dataset.routeId));
    });
  }

  function setHighlightedProject(projectId) {
    highlightedProjectId = projectId;
    tableBody.querySelectorAll("tr[data-project-row]").forEach((row) => {
      row.classList.toggle("is-highlighted", Boolean(projectId) && row.dataset.projectRow === projectId);
    });
    projectsLayer.querySelectorAll("[data-project-id]").forEach((pin) => {
      pin.classList.toggle("is-highlighted", Boolean(projectId) && pin.dataset.projectId === projectId);
    });
    routesLayer.querySelectorAll("[data-route-id]").forEach((route) => {
      route.classList.toggle("is-highlighted", Boolean(projectId) && route.dataset.routeId === projectId);
    });
    if (projectId) {
      const project = data.projects.find((p) => p.id === projectId);
      if (project && nearOutput) nearOutput.textContent = project.name;
    } else if (nearOutput) {
      nearOutput.textContent = tr("mapHome");
    }
  }

  function renderFeaturedProjects() {
    if (!featuredGrid) return;
    const featured = data.projects.filter((project) => project.featured);
    featuredGrid.innerHTML = featured.map((project) => `
      <article class="case-card" data-project-card="${project.id}">
        <div class="case-card-top">
          <span class="case-card-id">${project.id} · ${categoryLabel(project.category)}</span>
          <span class="visibility-badge ${project.visibility}">${visibilityLabel(project.visibility)}</span>
        </div>
        <h3>${project.name}</h3>
        <div class="case-card-meta">
          <span class="tech-label">${project.tech}</span>
          <span class="case-status">${localized(project.status)}</span>
        </div>
        <p>${localized(project.description)}</p>
        <div class="case-card-actions">
          <button type="button" class="dossier-trigger" data-open-dossier="${project.id}">${tr("openDossier")} <span aria-hidden="true">→</span></button>
          ${project.url ? `<a class="case-repo-link" href="${project.url}" target="_blank" rel="noreferrer" aria-label="${tr("openProject")}: ${project.name}">GitHub ↗</a>` : ""}
        </div>
      </article>`).join("");
  }

  function renderProjects() {
    const list = filteredProjects();
    updateProjectsOverline(list.length);
    renderFeaturedProjects();
    renderFilterChips();
    syncMapFilter();
    if (!list.length) {
      tableBody.innerHTML = `<tr class="projects-empty-row"><td colspan="5">${tr("projectsEmpty")}</td></tr>`;
      return;
    }
    tableBody.innerHTML = list.map((project) => {
      const isPrivate = project.visibility === "private" || !project.url;
      const nameControl = isPrivate
        ? `<button type="button" class="project-name project-name-btn" data-open-dossier="${project.id}">${project.name}<span aria-hidden="true">→</span></button>`
        : `<a class="project-name" href="${project.url}" target="_blank" rel="noreferrer">${project.name}<span aria-hidden="true">↗</span></a>`;
      const actionControl = isPrivate
        ? `<button type="button" class="row-link" data-open-dossier="${project.id}" aria-label="${tr("openDossier")}: ${project.name}">☰</button>`
        : `<a class="row-link" href="${project.url}" target="_blank" rel="noreferrer" aria-label="${tr("openProject")}: ${project.name}">↗</a>`;
      return `
      <tr data-project-row="${project.id}">
        <td data-label="${tr("colId")}" class="project-id">${project.id}</td>
        <td data-label="${tr("colName")}">
          <div class="project-name-cell">
            ${nameControl}
            <span class="visibility-badge ${project.visibility}">${visibilityLabel(project.visibility)}</span>
          </div>
        </td>
        <td data-label="${tr("colTech")}"><span class="tech-label">${project.tech}</span></td>
        <td data-label="${tr("colDescription")}" class="project-description">${localized(project.description)}</td>
        <td data-label="${tr("colLink")}">${actionControl}</td>
      </tr>`;
    }).join("");
    if (highlightedProjectId) setHighlightedProject(highlightedProjectId);
  }

  function renderDossierContent(project) {
    if (!dossierModal || !project) return;
    document.querySelector("#dossier-id").textContent = project.id;
    const visBadge = document.querySelector("#dossier-visibility");
    visBadge.textContent = visibilityLabel(project.visibility);
    visBadge.className = `visibility-badge ${project.visibility}`;
    document.querySelector("#dossier-title").textContent = project.name;
    document.querySelector("#dossier-tags").innerHTML = `
      <span class="tech-label">${project.tech}</span>
      <span class="dossier-chip">${categoryLabel(project.category)}</span>
      <span class="dossier-chip">${localized(project.status)}</span>
    `;
    document.querySelector("#dossier-summary").textContent = localized(project.description);
    const highlights = (project.highlights && project.highlights[language]) || [];
    document.querySelector("#dossier-highlights").innerHTML = highlights.map((item) => `<li>${item}</li>`).join("");
    const privacyNote = document.querySelector("#dossier-privacy-note");
    if (project.visibility === "private" || !project.url) {
      privacyNote.textContent = tr("dossierPrivateNote");
      privacyNote.hidden = false;
    } else {
      privacyNote.hidden = true;
    }
    const foot = document.querySelector("#dossier-foot");
    const primaryAction = project.url
      ? `<a class="dossier-primary-btn" href="${project.url}" target="_blank" rel="noreferrer">${tr("dossierOpenRepo")} <span aria-hidden="true">↗</span></a>`
      : `<a class="dossier-primary-btn" href="#contact" data-close-dossier>${tr("dossierDiscuss")} <span aria-hidden="true">↗</span></a>`;
    foot.innerHTML = `
      <button type="button" class="dossier-secondary-btn" data-jump-project="${project.id}">${tr("dossierLocateRow")} ↓</button>
      ${primaryAction}
    `;
  }

  function openDossier(projectId, triggerEl) {
    const project = data.projects.find((item) => item.id === projectId);
    if (!project || !dossierModal) return;
    activeDossierId = projectId;
    lastDossierTrigger = triggerEl || document.activeElement;
    renderDossierContent(project);
    if (typeof dossierModal.showModal === "function") {
      if (!dossierModal.open) dossierModal.showModal();
    } else {
      dossierModal.setAttribute("open", "");
    }
    dossierClose?.focus();
  }

  function closeDossier() {
    if (!dossierModal) return;
    if (typeof dossierModal.close === "function" && dossierModal.open) {
      dossierModal.close();
    } else {
      dossierModal.removeAttribute("open");
    }
    activeDossierId = null;
    if (lastDossierTrigger && typeof lastDossierTrigger.focus === "function" && lastDossierTrigger.isConnected) {
      lastDossierTrigger.focus();
    }
    lastDossierTrigger = null;
  }

  function renderMapPins() {
    routesLayer.replaceChildren();
    projectsLayer.replaceChildren();
    data.projects.forEach((project) => {
      const route = document.createElementNS("http://www.w3.org/2000/svg", "path");
      route.setAttribute("d", `M501 264 Q ${(501 + project.x) / 2 + 20} ${(264 + project.y) / 2 - 24} ${project.x} ${project.y}`);
      route.setAttribute("class", "map-route");
      route.setAttribute("data-route-id", project.id);
      routesLayer.append(route);

      const pin = document.createElementNS("http://www.w3.org/2000/svg", "a");
      pin.setAttribute("href", project.url || `#dossier-${project.id}`);
      pin.setAttribute("data-open-dossier", project.id);
      pin.setAttribute("class", "map-pin");
      pin.setAttribute("data-project-id", project.id);
      pin.setAttribute("aria-label", `${project.id}: ${project.name}`);
      const title = document.createElementNS("http://www.w3.org/2000/svg", "title");
      title.textContent = `${project.id} / ${project.name}`;
      const halo = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      halo.setAttribute("cx", project.x);
      halo.setAttribute("cy", project.y);
      halo.setAttribute("r", "11");
      halo.setAttribute("class", "pin-halo");
      const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      dot.setAttribute("cx", project.x);
      dot.setAttribute("cy", project.y);
      dot.setAttribute("r", "3.4");
      dot.setAttribute("class", "pin-dot");
      const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
      label.setAttribute("x", project.x + 14);
      label.setAttribute("y", project.y + 3);
      label.setAttribute("class", "map-label project-label");
      label.textContent = project.id;
      pin.append(title, halo, dot, label);
      projectsLayer.append(pin);
    });
  }

  function renderTracks() {
    document.querySelector("#track-grid").innerHTML = data.tracks.map((track) => `
      <article class="track-card ${track.accent}">
        <div class="track-card-top"><span>${track.number} / ${tr(track.key === "backend" ? "trackBackendLabel" : "trackQualityLabel")}</span><span class="track-dot"></span></div>
        <h3>${localized(track.title)}</h3><p>${localized(track.body)}</p>
        <div class="track-tags">${track.tags.map((tag) => `<span>${tag}</span>`).join("")}</div>
      </article>`).join("");
  }

  function renderTimeline() {
    const timeline = document.querySelector("#experience-timeline");
    if (!timeline || !data.experience) return;
    timeline.innerHTML = data.experience.map((item) => `
      <li class="timeline-item">
        <div class="timeline-meta">
          <span class="timeline-index">${item.index}</span>
          <span class="timeline-period">${localized(item.period)}</span>
        </div>
        <div class="timeline-content">
          <div class="timeline-head">
            <h3>${localized(item.role)}</h3>
            <span class="timeline-scope">${localized(item.scope)}</span>
          </div>
          <p>${localized(item.summary)}</p>
          <ul>${item.highlights[language].map((point) => `<li>${point}</li>`).join("")}</ul>
        </div>
      </li>`).join("");
  }

  function updateCvLink() {
    const cvLink = document.querySelector("#cv-link");
    if (cvLink) cvLink.setAttribute("href", `cv.html?lang=${language}`);
  }

  function renderSkills() {
    document.querySelector("#skills-grid").innerHTML = data.skills.map((group, index) => `
      <article class="skill-group ${group.accent}">
        <div class="skill-group-top"><span>0${index + 1}</span><span class="skill-group-dot"></span></div>
        <h3>${localized(group.title)}</h3>
        <ul>${group.items.map((item) => `<li>${item}</li>`).join("")}</ul>
      </article>`).join("");
  }

  function renderSetup() {
    document.querySelector("#setup-grid").innerHTML = data.setup.map((card) => `
      <article class="setup-card">
        <div class="setup-card-head"><span class="setup-card-icon">${card.icon}</span><span class="setup-card-index">${tr("referenceLabel")} / ${card.id}</span></div>
        <h3>${localized(card.title)}</h3><p>${localized(card.summary)}</p>
        <ul>${card.items.map((item) => `<li>${item}</li>`).join("")}</ul>
      </article>`).join("");
  }

  function renderContacts() {
    document.querySelector("#contact-list").innerHTML = data.contact.map((item) => `
      <div class="contact-row">
        <span class="contact-index">${item.index}</span>
        <span class="contact-type">${localized(item.label)}</span>
        <a class="contact-value" href="${item.href}" target="${item.key === "email" ? "_self" : "_blank"}" rel="noreferrer">${item.value}</a>
        <span class="contact-detail">${localized(item.detail)}</span>
        ${item.key === "email" ? `<button class="copy-button" type="button" data-copy-email aria-label="${data.copyLabel[language]} email">${data.copyLabel[language]}</button>` : `<span class="contact-arrow" aria-hidden="true">↗</span>`}
      </div>`).join("");
    document.querySelector("[data-copy-email]").addEventListener("click", copyEmail);
  }

  function copyEmail(event) {
    const button = event.currentTarget;
    const value = "contatoarthuralves@gmail.com";
    const fallbackCopy = () => {
      const input = document.createElement("textarea");
      input.value = value;
      input.setAttribute("readonly", "");
      input.style.position = "fixed";
      input.style.opacity = "0";
      document.body.append(input);
      input.select();
      document.execCommand("copy");
      input.remove();
    };
    const write = navigator.clipboard?.writeText ? navigator.clipboard.writeText(value).catch(fallbackCopy) : Promise.resolve(fallbackCopy());
    const statusNode = document.querySelector("#copy-status");
    Promise.resolve(write).then(() => {
      button.textContent = data.copiedLabel[language];
      if (statusNode) {
        statusNode.textContent = "";
        window.requestAnimationFrame(() => {
          statusNode.textContent = tr("emailCopiedStatus");
        });
      }
      window.setTimeout(() => {
        if (button.isConnected) button.textContent = data.copyLabel[language];
      }, 1600);
    });
  }

  function updateCopyButton() {
    const button = document.querySelector("[data-copy-email]");
    if (button) {
      button.textContent = data.copyLabel[language];
      button.setAttribute("aria-label", tr("copyEmailAria"));
    }
  }

  function setLanguage(nextLanguage, syncUrl = false) {
    language = nextLanguage;
    document.documentElement.lang = language === "pt" ? "pt-BR" : "en";
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      node.textContent = tr(node.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((node) => {
      node.setAttribute("aria-label", tr(node.dataset.i18nAria));
    });
    document.title = tr("docTitle");
    const desc = tr("metaDescription");
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", desc);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", tr("docTitle"));
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", desc);
    const ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale) ogLocale.setAttribute("content", language === "pt" ? "pt_BR" : "en_US");
    const twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle) twTitle.setAttribute("content", tr("docTitle"));
    const twDesc = document.querySelector('meta[name="twitter:description"]');
    if (twDesc) twDesc.setAttribute("content", desc);
    if (syncUrl && window.history?.replaceState) {
      try {
        const url = new URL(window.location.href);
        url.searchParams.set("lang", language);
        window.history.replaceState(null, "", url.toString());
      } catch (_) {}
    }
    languageButtons.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.language === language)));
    renderProjects();
    renderTracks();
    renderTimeline();
    renderSkills();
    updateCvLink();
    renderSetup();
    renderContacts();
    updateCopyButton();
    updateMenuToggleLabel();
    if (activeDossierId) {
      const current = data.projects.find((item) => item.id === activeDossierId);
      if (current) renderDossierContent(current);
    }
    try { localStorage.setItem("arthur-portfolio-language", language); } catch (_) {}
  }

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-open-dossier]");
    if (trigger) {
      event.preventDefault();
      openDossier(trigger.dataset.openDossier, trigger);
      return;
    }
    if (event.target.closest("[data-close-dossier]")) {
      closeDossier();
    }
  });

  if (dossierClose) {
    dossierClose.addEventListener("click", closeDossier);
  }
  if (dossierModal) {
    dossierModal.addEventListener("click", (event) => {
      if (event.target === dossierModal) {
        closeDossier();
        return;
      }
      const jumpBtn = event.target.closest("[data-jump-project]");
      if (jumpBtn) {
        const id = jumpBtn.dataset.jumpProject;
        closeDossier();
        let row = tableBody.querySelector(`tr[data-project-row="${id}"]`);
        if (!row && activeCategory !== "all") {
          activeCategory = "all";
          renderProjects();
          row = tableBody.querySelector(`tr[data-project-row="${id}"]`);
        }
        if (row) {
          row.scrollIntoView({ behavior: "smooth", block: "center" });
          setHighlightedProject(id);
        }
      }
    });
    dossierModal.addEventListener("cancel", (event) => {
      event.preventDefault();
      closeDossier();
    });
  }

  if (filterBar) {
    filterBar.addEventListener("click", (event) => {
      const chip = event.target.closest("[data-filter-category]");
      if (!chip) return;
      activeCategory = chip.dataset.filterCategory;
      highlightedProjectId = null;
      renderProjects();
    });
  }

  tableBody.addEventListener("pointerover", (event) => {
    const row = event.target.closest("tr[data-project-row]");
    if (row) setHighlightedProject(row.dataset.projectRow);
  });
  tableBody.addEventListener("pointerleave", () => setHighlightedProject(null));
  tableBody.addEventListener("focusin", (event) => {
    const row = event.target.closest("tr[data-project-row]");
    if (row) setHighlightedProject(row.dataset.projectRow);
  });
  tableBody.addEventListener("focusout", (event) => {
    if (!tableBody.contains(event.relatedTarget)) setHighlightedProject(null);
  });

  projectsLayer.addEventListener("pointerover", (event) => {
    const pin = event.target.closest(".map-pin[data-project-id]");
    if (pin && !pin.classList.contains("is-filtered-out")) setHighlightedProject(pin.dataset.projectId);
  });
  projectsLayer.addEventListener("pointerleave", () => setHighlightedProject(null));
  projectsLayer.addEventListener("focusin", (event) => {
    const pin = event.target.closest(".map-pin[data-project-id]");
    if (pin && !pin.classList.contains("is-filtered-out")) setHighlightedProject(pin.dataset.projectId);
  });
  projectsLayer.addEventListener("focusout", (event) => {
    if (!projectsLayer.contains(event.relatedTarget)) setHighlightedProject(null);
  });

  const layerMap = { projects: projectsLayer, links: routesLayer, contours: map.querySelector(".contour-layer"), graticule: map.querySelector(".graticule-layer") };
  document.querySelectorAll("[data-layer-toggle]").forEach((input) => {
    input.addEventListener("change", () => {
      layerMap[input.dataset.layerToggle].classList.toggle("is-hidden", !input.checked);
    });
  });

  const readouts = {
    lat: document.querySelector("#readout-lat"), lon: document.querySelector("#readout-lon"), elev: document.querySelector("#readout-elev"),
    near: nearOutput, crosshair: document.querySelector("#cursor-crosshair")
  };
  const home = { x: 501, y: 264 };
  const mapPoint = (event) => {
    const point = map.createSVGPoint();
    point.x = event.clientX;
    point.y = event.clientY;
    return point.matrixTransform(map.getScreenCTM().inverse());
  };
  const coordinate = (value, positiveHemisphere, negativeHemisphere) => {
    const absolute = Math.abs(value).toFixed(5);
    return `${absolute}°${value < 0 ? negativeHemisphere : positiveHemisphere}`;
  };
  function updateReadout(event) {
    const point = mapPoint(event);
    const normalizedX = (point.x - home.x) / 1000;
    const normalizedY = (point.y - home.y) / 520;
    const latitude = -3.7319 + normalizedY * 0.005;
    const longitude = -38.5267 + normalizedX * 0.01;
    const elevation = Math.round(16 + Math.sin(point.x / 80) * 7 + Math.cos(point.y / 57) * 5 + Math.abs(normalizedY) * 32);
    let closest = { name: "home", distance: Math.hypot(point.x - home.x, point.y - home.y) };
    data.projects.forEach((project) => {
      const distance = Math.hypot(point.x - project.x, point.y - project.y);
      if (distance < closest.distance) closest = { name: project.name, distance };
    });
    readouts.lat.textContent = coordinate(latitude, "N", "S");
    readouts.lon.textContent = coordinate(longitude, "E", "W");
    readouts.elev.textContent = `${elevation} m`;
    readouts.near.textContent = closest.name === "home" ? tr("mapHome") : closest.name;
    readouts.crosshair.setAttribute("transform", `translate(${point.x} ${point.y})`);
    readouts.crosshair.classList.add("is-active");
  }
  function resetReadout() {
    readouts.lat.textContent = "3.73190°S";
    readouts.lon.textContent = "38.52670°W";
    readouts.elev.textContent = "16 m";
    readouts.near.textContent = tr("mapHome");
    readouts.crosshair.classList.remove("is-active");
  }
  mapFrame.addEventListener("pointermove", updateReadout);
  mapFrame.addEventListener("pointerleave", resetReadout);

  function updateMenuToggleLabel() {
    if (!menuToggle) return;
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-label", tr(isOpen ? "menuCloseAria" : "menuOpenAria"));
  }

  function setMenuOpen(open, restoreFocus = false) {
    if (!menuToggle || !mainNav) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    mainNav.classList.toggle("is-open", open);
    updateMenuToggleLabel();
    if (!open && restoreFocus) menuToggle.focus();
  }

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const next = menuToggle.getAttribute("aria-expanded") !== "true";
      setMenuOpen(next);
    });
    mainNav.addEventListener("click", (event) => {
      if (event.target.closest("a")) setMenuOpen(false);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        setMenuOpen(false, true);
      }
    });
    document.addEventListener("click", (event) => {
      if (menuToggle.getAttribute("aria-expanded") === "true" && !event.target.closest(".site-header")) {
        setMenuOpen(false);
      }
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 900 && menuToggle.getAttribute("aria-expanded") === "true") {
        setMenuOpen(false);
      }
    });
  }

  function centerMobileMap() {
    if (!mapViewport) return;
    if (mapViewport.scrollWidth > mapViewport.clientWidth) {
      mapViewport.scrollLeft = Math.round((mapViewport.scrollWidth - mapViewport.clientWidth) / 2);
    }
  }

  languageButtons.forEach((button) => button.addEventListener("click", () => setLanguage(button.dataset.language, true)));
  document.querySelector("#year").textContent = String(new Date().getFullYear());
  renderMapPins();
  setLanguage(language);
  window.requestAnimationFrame(centerMobileMap);
})();
