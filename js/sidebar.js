(() => {
  const body = document.body;
  const page = body.dataset.page || "home";
  const base = body.dataset.base || (page === "home" ? "" : "../");
  const projectArea = ["mapless", "multi-robot", "digital-twin"].includes(page);
  const notesArea = page.startsWith("notes");
  const projects = [
    ["mapless", "p1.title", "Map-less Autonomous Navigation System", "mapless-navigation.html", [["overview", "p1.overview", "Overview"], ["architecture", "p1.architecture", "System Architecture"], ["implementation", "p1.implementation", "Implementation"], ["experiments", "p1.experiments", "Experiments"], ["results", "p1.results", "Results"]]],
    ["multi-robot", "p2.title", "Multi-Robot Task Allocation and Decision Coordination Framework", "multi-robot.html", [["overview", "p2.overview", "Overview"], ["architecture", "p2.architecture", "System Architecture"], ["task-allocation", "p2.task", "Task Allocation"], ["decision-coordination", "p2.decision", "Decision Coordination"], ["results", "p2.results", "Simulation Results"]]],
    ["digital-twin", "p3.title", "Digital Twin & Heavy-Duty Autonomous Platforms for Port Automation", "digital-twin-heavy-duty.html", [["overview", "p3.overview", "Overview"], ["digital-twin", "p3.twin", "Digital Twin"], ["localization-mapping", "p3.mapping", "Localization / Mapping"], ["autonomous-platform", "p3.platform", "Autonomous Platform"], ["port-automation", "p3.port", "Port Automation"], ["results", "p3.results", "Results"]]]
  ];
  const projectMarkup = projects.map(([id, key, title, file, sections]) => {
    const active = page === id;
    const links = sections.map(([hash, sectionKey, label]) => `<a class="nav-link" ${active ? `data-current-fragment="#${hash}"` : ""} href="${base}projects/${file}#${hash}" data-i18n="${sectionKey}">${label}</a>`).join("");
    return `<details class="nav-group" ${active ? "open" : ""}><summary class="nav-toggle ${active ? "is-active" : ""}"><span class="project-title" data-i18n="${key}">${title}</span></summary><div class="nav-children">${links}</div></details>`;
  }).join("");
  const systems = [
    ["ai-infrastructure", "infra.title", "AI Services & Secure Infrastructure", [
      ["architecture", "infra.architecture", "System Architecture", "architecture.html"],
      ["defense", "infra.defense", "Defense in Depth", "defense.html"],
      ["network", "infra.network", "Public and Private Networks", "network.html"],
      ["applications", "infra.applications", "AI Applications", "applications.html"],
      ["validation", "infra.validation", "Implementation and Validation", "validation.html"]
    ]]
  ];
  const systemsMarkup = systems.map(([id, key, title, pages]) => {
    const active = page.startsWith(`systems-${id}-`);
    const links = pages.map(([slug, labelKey, label, file]) => {
      const current = page === `systems-${id}-${slug}`;
      return `<a class="nav-link ${current ? "is-active" : ""}" ${current ? 'aria-current="page"' : ""} href="${base}systems/${id}/${file}" data-i18n="${labelKey}">${label}</a>`;
    }).join("");
    const landing = page === `systems-${id}-overview`;
    const childId = `nav-${id}-pages`;
    return `
      <div class="nav-branch">
        <div class="nav-branch-row ${active ? "is-active" : ""}">
          <a class="nav-link project-title ${landing ? "is-active" : ""}" ${landing ? 'aria-current="page"' : ""} href="${base}systems/${id}/index.html" data-i18n="${key}">${title}</a>
          <button class="nav-disclosure" type="button" aria-controls="${childId}" aria-expanded="${active}">
            <span class="visually-hidden" data-i18n="nav.projectSections">Toggle project sections</span>
          </button>
        </div>
        <div class="nav-children" id="${childId}" ${active ? "" : "hidden"}>${links}</div>
      </div>`;
  }).join("");
  const systemsArea = page.startsWith("systems-");
  const systemsNav = `<details class="nav-group" ${systemsArea ? "open" : ""}><summary class="nav-toggle ${systemsArea ? "is-active" : ""}" data-i18n="nav.systems">Systems &amp; Technology Development</summary><div class="nav-children">${systemsMarkup}</div></details>`;
  const isaacArea = page.startsWith("notes-isaac");
  const notesMarkup = `<a class="nav-link ${page === "notes" ? "is-active" : ""}" href="${base}notes/index.html" data-i18n="notes.all">All Notes</a><details class="nav-group" ${isaacArea ? "open" : ""}><summary class="nav-toggle ${isaacArea ? "is-active" : ""}"><span class="project-title" data-i18n="notes.isaac.title">Isaac Sim</span></summary><div class="nav-children"><a class="nav-link ${page === "notes-isaac" ? "is-active" : ""}" href="${base}notes/isaac-sim/index.html" data-i18n="notes.overview">Overview</a><a class="nav-link ${page === "notes-isaac-installation" ? "is-active" : ""}" href="${base}notes/isaac-sim/installation/index.html" data-i18n="notes.installation.title">Installation</a><a class="nav-link ${page === "notes-isaac-action-graph" ? "is-active" : ""}" href="${base}notes/isaac-sim/action-graph-bridge/index.html" data-i18n="notes.actionGraph.title">Action Graph &amp; ROS 2 Bridge</a></div></details>`;
  const sidebar = document.querySelector("#site-sidebar");
  sidebar.innerHTML = `<a class="site-brand" href="${base}index.html">billbif<span data-i18n="brand.role">Engineering Portfolio</span></a><nav class="side-nav"><a class="nav-link" ${page === "home" ? 'data-current-fragment=""' : ""} href="${base}index.html" data-i18n="nav.home">Home</a><details class="nav-group" ${projectArea ? "open" : ""}><summary class="nav-toggle ${projectArea ? "is-active" : ""}" data-i18n="nav.projects">Projects</summary><div class="nav-children">${projectMarkup}</div></details>${systemsNav}<details class="nav-group" ${notesArea ? "open" : ""}><summary class="nav-toggle ${notesArea ? "is-active" : ""}" data-i18n="nav.notes">Technical Notes</summary><div class="nav-children">${notesMarkup}</div></details><details class="nav-group"><summary class="nav-toggle" data-i18n="nav.outputs">Research Outputs</summary><div class="nav-children"><a class="nav-link" ${page === "home" ? 'data-current-fragment="#demo-videos"' : ""} href="${base}index.html#demo-videos" data-i18n="nav.videos">Demo Videos</a><a class="nav-link" href="https://github.com/billbif">GitHub</a><a class="nav-link" ${page === "home" ? 'data-current-fragment="#publications"' : ""} href="${base}index.html#publications" data-i18n="nav.documents">Publications / Documents</a></div></details><a class="nav-link" ${page === "home" ? 'data-current-fragment="#about"' : ""} href="${base}index.html#about" data-i18n="nav.about">About</a></nav>`;
  sidebar.querySelectorAll(".nav-disclosure").forEach(button => {
    button.addEventListener("click", () => {
      const open = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!open));
      document.getElementById(button.getAttribute("aria-controls")).hidden = open;
    });
  });

  const fragmentLinks = sidebar.querySelectorAll("[data-current-fragment]");
  const updateCurrentFragment = () => {
    fragmentLinks.forEach(link => {
      const current = link.dataset.currentFragment === location.hash;
      link.classList.toggle("is-active", current);
      if (current) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
    sidebar.querySelector('[aria-current="location"]')?.closest("details")?.setAttribute("open", "");
  };
  updateCurrentFragment();
  window.addEventListener("hashchange", updateCurrentFragment);

  const menu = document.querySelector(".menu-toggle");
  const setDrawer = open => {
    body.classList.toggle("nav-open", open);
    menu?.setAttribute("aria-expanded", String(open));
  };
  menu?.addEventListener("click", () => {
    const open = !body.classList.contains("nav-open");
    setDrawer(open);
    if (open) sidebar.querySelector(".site-brand").focus();
  });
  sidebar.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setDrawer(false)));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && body.classList.contains("nav-open")) {
      setDrawer(false);
      menu?.focus();
    }
  });
})();
