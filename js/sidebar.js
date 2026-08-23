(() => {
  const body = document.body;
  const page = body.dataset.page || "home";
  const base = page === "home" ? "" : "../";
  const projects = [
    ["mapless", "p1.title", "Map-less Autonomous Navigation System", "mapless-navigation.html", [["overview", "p1.overview", "Overview"], ["architecture", "p1.architecture", "System Architecture"], ["implementation", "p1.implementation", "Implementation"], ["experiments", "p1.experiments", "Experiments"], ["results", "p1.results", "Results"]]],
    ["multi-robot", "p2.title", "Multi-Robot Task Allocation and Decision Coordination Framework", "multi-robot.html", [["overview", "p2.overview", "Overview"], ["architecture", "p2.architecture", "System Architecture"], ["task-allocation", "p2.task", "Task Allocation"], ["decision-coordination", "p2.decision", "Decision Coordination"], ["results", "p2.results", "Simulation Results"]]],
    ["digital-twin", "p3.title", "Digital-Twin-Based Transformation and Coordination of Heavy-Duty Autonomous Platforms for Construction and Port Automation", "digital-twin-heavy-duty.html", [["overview", "p3.overview", "Overview"], ["digital-twin", "p3.twin", "Digital Twin"], ["localization-mapping", "p3.mapping", "Localization / Mapping"], ["autonomous-platform", "p3.platform", "Autonomous Platform"], ["construction-applications", "p3.construction", "Construction Applications"], ["port-automation", "p3.port", "Port Automation"], ["results", "p3.results", "Results"]]]
  ];
  const projectMarkup = projects.map(([id, key, title, file, sections]) => {
    const active = page === id;
    const links = sections.map(([hash, sectionKey, label]) => `<a class="nav-link ${active && location.hash === `#${hash}` ? "is-active" : ""}" href="${base}projects/${file}#${hash}" data-i18n="${sectionKey}">${label}</a>`).join("");
    return `<details class="nav-group" ${active ? "open" : ""}><summary class="nav-toggle ${active ? "is-active" : ""}"><span class="project-title" data-i18n="${key}">${title}</span></summary><div class="nav-children">${links}</div></details>`;
  }).join("");
  document.querySelector("#site-sidebar").innerHTML = `<a class="site-brand" href="${base}index.html">billbif<span data-i18n="brand.role">Engineering Portfolio</span></a><nav class="side-nav"><a class="nav-link ${page === "home" ? "is-active" : ""}" href="${base}index.html" data-i18n="nav.home">Home</a><details class="nav-group" ${page !== "home" ? "open" : ""}><summary class="nav-toggle ${page !== "home" ? "is-active" : ""}" data-i18n="nav.projects">Projects</summary><div class="nav-children">${projectMarkup}</div></details><details class="nav-group"><summary class="nav-toggle" data-i18n="nav.outputs">Research Outputs</summary><div class="nav-children"><a class="nav-link" href="${base}index.html#demo-videos" data-i18n="nav.videos">Demo Videos</a><a class="nav-link" href="https://github.com/billbif">GitHub</a><a class="nav-link" href="${base}index.html#publications" data-i18n="nav.documents">Publications / Documents</a></div></details><a class="nav-link" href="${base}index.html#about" data-i18n="nav.about">About</a></nav>`;
  const menu = document.querySelector(".menu-toggle");
  menu?.addEventListener("click", () => { const open = body.classList.toggle("nav-open"); menu.setAttribute("aria-expanded", String(open)); });
  document.querySelectorAll(".sidebar a").forEach(link => link.addEventListener("click", () => { body.classList.remove("nav-open"); menu?.setAttribute("aria-expanded", "false"); }));
})();
