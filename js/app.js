(() => {
  const data = window.PORTFOLIO_DATA;
  const translations = data.translations;
  const languageButtons = [...document.querySelectorAll("[data-language]")];
  const categoryHost = document.querySelector("#category-filters");
  const languageHost = document.querySelector("#language-filters");
  const projectGrid = document.querySelector("#project-grid");
  const emptyMessage = document.querySelector("#filter-empty");
  const stageHost = document.querySelector("#pipeline-stages");
  const stressButton = document.querySelector("#stress-button");
  let language = "en";
  let categoryFilter = "all";
  let stackFilter = "all";
  let activeStage = data.telemetry[0].key;
  let stressTimer;

  try {
    const saved = localStorage.getItem("arthur-portfolio-language");
    if (saved === "en" || saved === "pt") language = saved;
  } catch (_) {
    // The page remains bilingual when storage is unavailable.
  }

  const tr = (key) => translations[language][key] || key;
  const localize = (value) => typeof value === "string" ? value : value[language];
  const categoryLabel = (key) => tr(`category${key[0].toUpperCase()}${key.slice(1)}`);

  function renderFilterButtons(host, values, active, onSelect, labelFor) {
    host.replaceChildren();
    values.forEach((value) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "filter-pill";
      button.textContent = labelFor(value);
      button.setAttribute("aria-pressed", String(value === active));
      button.addEventListener("click", () => onSelect(value));
      host.append(button);
    });
  }

  function renderFilters() {
    renderFilterButtons(categoryHost, data.projectCategories.map((item) => item.key), categoryFilter, (value) => {
      categoryFilter = value;
      renderFilters();
      renderProjects();
    }, (key) => localize(data.projectCategories.find((item) => item.key === key).label));

    const stacks = ["all", ...new Set(data.projects.map((project) => project.language))];
    renderFilterButtons(languageHost, stacks, stackFilter, (value) => {
      stackFilter = value;
      renderFilters();
      renderProjects();
    }, (key) => key === "all" ? tr("stackAll") : key);
  }

  function renderProjects() {
    const filtered = data.projects.filter((project) =>
      (categoryFilter === "all" || project.category === categoryFilter) &&
      (stackFilter === "all" || project.language === stackFilter)
    );
    projectGrid.replaceChildren();
    emptyMessage.hidden = filtered.length > 0;
    document.querySelector("#project-count").textContent = tr("projectsShown")
      .replace("{shown}", String(filtered.length))
      .replace("{total}", String(data.projects.length));

    filtered.forEach((project) => {
      const card = document.createElement("article");
      card.className = `project-card${project.featured ? " project-featured" : ""} accent-${project.category}`;
      const top = document.createElement("div");
      top.className = "project-card-top";
      const category = document.createElement("span");
      category.className = "project-category";
      category.innerHTML = `<i aria-hidden="true"></i>${categoryLabel(project.category)}`;
      top.append(category);
      if (project.featured) {
        const featured = document.createElement("span");
        featured.className = "featured-label";
        featured.textContent = tr("featured");
        top.append(featured);
      }

      const name = document.createElement("h3");
      const titleLink = document.createElement("a");
      titleLink.href = project.url;
      titleLink.target = "_blank";
      titleLink.rel = "noopener noreferrer";
      titleLink.textContent = project.name;
      titleLink.setAttribute("aria-label", `${tr("openProject")}: ${project.name}`);
      titleLink.append(Object.assign(document.createElement("span"), { textContent: " ↗", ariaHidden: true }));
      name.append(titleLink);

      const description = document.createElement("p");
      description.className = "project-description";
      description.textContent = localize(project.description);

      const tags = document.createElement("div");
      tags.className = "project-tags";
      project.stack.forEach((item) => {
        const tag = document.createElement("span");
        tag.textContent = item;
        tags.append(tag);
      });

      const footer = document.createElement("div");
      footer.className = "project-card-footer";
      const tech = document.createElement("span");
      tech.textContent = project.tech;
      const open = document.createElement("a");
      open.href = project.url;
      open.target = "_blank";
      open.rel = "noopener noreferrer";
      open.className = "project-open";
      open.setAttribute("aria-label", `${tr("openProject")}: ${project.name}`);
      open.textContent = "↗";
      footer.append(tech, open);
      card.append(top, name, description, tags, footer);
      projectGrid.append(card);
    });
  }

  function renderStages() {
    stageHost.replaceChildren();
    data.telemetry.forEach((stage) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `pipeline-stage stage-${stage.color}`;
      button.dataset.stageKey = stage.key;
      button.setAttribute("aria-pressed", String(stage.key === activeStage));
      button.innerHTML = `<span class="stage-number">${stage.symbol}</span><span class="stage-name"><strong>${localize(stage.title)}</strong><small>${stage.short}</small></span><span class="stage-arrow" aria-hidden="true">↗</span>`;
      button.addEventListener("click", () => setActiveStage(stage.key));
      stageHost.append(button);
    });
  }

  function setActiveStage(key) {
    if (stressTimer) window.clearTimeout(stressTimer);
    stressTimer = undefined;
    stressButton.disabled = false;
    document.querySelector("#stress-result").textContent = tr("stressPrompt");
    activeStage = key;
    const stage = data.telemetry.find((item) => item.key === key);
    stageHost.querySelectorAll("[data-stage-key]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.stageKey === key));
    });
    document.querySelector("#stage-kicker").textContent = `${stage.symbol} / ${stage.short}`;
    document.querySelector("#stage-title").textContent = localize(stage.title);
    document.querySelector("#stage-principle").textContent = localize(stage.principle);
    document.querySelector("#stage-latency").innerHTML = `${stage.latency}<span>ms</span>`;
    document.querySelector("#stage-pass").innerHTML = `${stage.pass.toFixed(1)}<span>%</span>`;
    document.querySelector("#latency-bar").style.width = `${Math.min(stage.latency / 1.5, 100)}%`;
    document.querySelector("#pass-bar").style.width = `${stage.pass}%`;
  }

  function runStressCheck() {
    const stage = data.telemetry.find((item) => item.key === activeStage);
    stressButton.disabled = true;
    document.querySelector("#stress-result").textContent = tr("stressRunning");
    stressTimer = window.setTimeout(() => {
      document.querySelector("#stress-result").textContent = tr("stressDone").replace("{result}", localize(stage.check));
      stressButton.disabled = false;
      stressTimer = undefined;
    }, 780);
  }

  function renderTracks() {
    const host = document.querySelector("#track-list");
    host.replaceChildren();
    data.experience.tracks.forEach((track) => {
      const article = document.createElement("article");
      article.className = `track-card accent-${track.accent}`;
      const label = document.createElement("span");
      label.className = "mono-label track-label";
      label.textContent = localize(track.label);
      const heading = document.createElement("h4");
      heading.textContent = localize(track.title);
      const body = document.createElement("p");
      body.textContent = localize(track.body);
      const tags = document.createElement("div");
      tags.className = "track-tags";
      track.tags.forEach((tag) => {
        const item = document.createElement("span");
        item.textContent = tag;
        tags.append(item);
      });
      article.append(label, heading, body, tags);
      host.append(article);
    });
  }

  function renderCapabilities() {
    const host = document.querySelector("#capability-matrix");
    host.replaceChildren();
    data.capabilities.forEach((group, index) => {
      const section = document.createElement("section");
      section.className = `capability-group accent-${group.accent}`;
      const heading = document.createElement("h4");
      const number = document.createElement("span");
      number.className = "capability-number";
      number.textContent = String(index + 1).padStart(2, "0");
      const title = document.createElement("span");
      title.textContent = localize(group.title);
      heading.append(number, title);
      const list = document.createElement("ul");
      group.items.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        list.append(li);
      });
      section.append(heading, list);
      host.append(section);
    });
  }

  function renderSetup() {
    const host = document.querySelector("#setup-grid");
    host.replaceChildren();
    data.setup.forEach((item) => {
      const card = document.createElement("article");
      card.className = `setup-card accent-${item.accent}`;
      const header = document.createElement("div");
      header.className = "setup-card-top";
      const symbol = document.createElement("span");
      symbol.className = "setup-symbol";
      symbol.textContent = item.symbol;
      const kind = document.createElement("span");
      kind.className = "mono-label";
      kind.textContent = item.kind;
      header.append(symbol, kind);
      const title = document.createElement("h3");
      title.textContent = localize(item.title);
      const summary = document.createElement("p");
      summary.textContent = localize(item.summary);
      const items = document.createElement("div");
      items.className = "setup-tags";
      item.items.forEach((value) => {
        const tag = document.createElement("span");
        tag.textContent = value;
        items.append(tag);
      });
      card.append(header, title, summary, items);
      host.append(card);
    });
  }

  function copyEmail(event) {
    const button = event.currentTarget;
    const email = data.contact.find((item) => item.key === "email").value;
    const showFeedback = () => {
      button.textContent = data.copiedLabel[language];
      button.classList.add("is-copied");
      window.setTimeout(() => {
        if (button.isConnected) {
          button.textContent = data.copyLabel[language];
          button.classList.remove("is-copied");
        }
      }, 1800);
    };
    const fallbackCopy = () => {
      const input = document.createElement("textarea");
      input.value = email;
      input.setAttribute("readonly", "");
      input.style.position = "fixed";
      input.style.opacity = "0";
      document.body.append(input);
      input.select();
      const copied = document.execCommand("copy");
      input.remove();
      if (copied) showFeedback();
    };
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(email).then(showFeedback).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }
  }

  function renderContacts() {
    const host = document.querySelector("#contact-grid");
    host.replaceChildren();
    data.contact.forEach((item) => {
      const card = document.createElement("article");
      card.className = `contact-card contact-${item.key}`;
      const link = document.createElement("a");
      link.className = "contact-card-main";
      link.href = item.href;
      link.target = item.key === "email" ? "_self" : "_blank";
      if (item.key !== "email") link.rel = "noopener noreferrer";
      link.innerHTML = `<span class="contact-symbol" aria-hidden="true">${item.symbol}</span><span class="contact-label">${localize(item.label)}</span><strong>${item.value}</strong><small>${localize(item.detail)}</small>`;
      const arrow = document.createElement("span");
      arrow.className = "contact-arrow";
      arrow.setAttribute("aria-hidden", "true");
      arrow.textContent = "↗";
      card.append(link, arrow);
      if (item.key === "email") {
        const copy = document.createElement("button");
        copy.className = "copy-button";
        copy.type = "button";
        copy.textContent = data.copyLabel[language];
        copy.setAttribute("aria-label", tr("copyEmailAria"));
        copy.addEventListener("click", copyEmail);
        card.append(copy);
      }
      host.append(card);
    });
  }

  function setLanguage(nextLanguage) {
    language = nextLanguage;
    document.documentElement.lang = language === "pt" ? "pt-BR" : "en";
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      node.textContent = tr(node.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((node) => {
      node.setAttribute("aria-label", tr(node.dataset.i18nAria));
    });
    document.title = tr("docTitle");
    languageButtons.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.language === language)));
    renderFilters();
    renderProjects();
    renderStages();
    setActiveStage(activeStage);
    renderTracks();
    renderCapabilities();
    renderSetup();
    renderContacts();
    try { localStorage.setItem("arthur-portfolio-language", language); } catch (_) {}
  }

  languageButtons.forEach((button) => button.addEventListener("click", () => setLanguage(button.dataset.language)));
  stressButton.addEventListener("click", runStressCheck);
  document.querySelector("#year").textContent = String(new Date().getFullYear());
  setLanguage(language);
})();
