/* ============================================================
   PAGE DÉTAIL
   Lit le slug dans l'URL et affiche le projet correspondant.
   ============================================================ */

function renderProjectDetail() {
  const params = new URLSearchParams(window.location.search);
  const slug = params.get("slug");
  const project = PROJECTS.find(p => p.slug === slug);
  const container = document.getElementById("project-detail");

  if (!container) return;

  if (!project) {
    container.innerHTML = `
      <p>
        Projet introuvable.
        <a href="index.html">Retour à l'accueil</a>
      </p>
    `;
    return;
  }

  document.title = `${project.title} — Portfolio`;

  container.innerHTML = `
    ${project.video ? `
      <video
        class="detail__video"
        src="${project.video}"
        poster="${project.image}"
        controls
        playsinline>
      </video>
    ` : `
      <img
        class="detail__image"
        src="${project.image}"
        alt="${project.title}">
    `}

    <div class="detail__info">
      <h1>${project.title}</h1>

      <p class="detail__meta">
        ${project.role} — ${project.year}
      </p>

      <p class="detail__desc">
        ${project.description}
      </p>

      <a class="detail__back" href="index.html#projets">
        ← Retour aux projets
      </a>
    </div>
  `;
}


/* ============================================================
   NAVIGATION
   Génère automatiquement une ligne par projet.
   ============================================================ */

function buildNavPanel() {
  const navPanel = document.createElement("div");
  navPanel.className = "nav-panel";

  const links = document.createElement("nav");
  links.className = "nav-panel__links";

  PROJECTS.forEach((project, index) => {

    const link = document.createElement("a");
    link.className = "nav-panel__link";

    const number = String(index + 1).padStart(2, "0");

    link.href = `project-detail.html?slug=${encodeURIComponent(project.slug)}`;

    link.innerHTML = `
      <span class="nav-panel__number">${number}</span>
      <span class="nav-panel__title">${project.title}</span>
      <span class="nav-panel__year">${project.year}</span>
    `;

    links.appendChild(link);
  });

  navPanel.appendChild(links);

  return navPanel;
}


/* ============================================================
   INITIALISATION
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {

  renderProjectDetail();

  const navPanel = buildNavPanel();

  document.body.appendChild(navPanel);

});

const FORMATS = {
  "16:9":         "16 / 9",
  "cinemascope":  "2.39 / 1",
  "anamorphique": "2.39 / 1",
  "4:3":          "4 / 3",
  "1:1":          "1 / 1",
  "vertical":     "9 / 16",
  "academy":      "1.37 / 1",
};

function getRatio(format) {
  if (FORMATS[format]) return FORMATS[format];
  if (/^[\d.]+:[\d.]+$/.test(format)) return format.replace(":", " / ");
  return "16 / 9";
}