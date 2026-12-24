
function buildProjectCard(project) {

  const card = document.createElement("a");

  card.href = `project.html?slug=${project.slug}`;

  card.className =
    `proj proj--${project.layout} align-${project.textAlign}`;

  card.innerHTML = `
    <div class="proj__media">
      <video
        class="proj__video"
        muted
        playsinline
        loop
        preload="none">
      </video>
    </div>

    <div class="proj__caption">
      <h3 class="text-title">${project.title}</h3>
      <p class="text-description">${project.description}</p>
      <span class="text-subtitle">
        ${project.role} — ${project.year}
      </span>
    </div>
  `;

  const video = card.querySelector(".proj__video");

  video.crossOrigin = "anonymous";

  function activate() {

    card.classList.add("is-active");

    if (!video.src) {
      video.src = project.video;
      video.load();
    }

    video.play().then(() => {

      if (PortfolioAudio) {
        PortfolioAudio.enter(video);
      }

    }).catch(() => {});

  }

  function deactivate() {

    card.classList.remove("is-active");

    if (PortfolioAudio) {
      PortfolioAudio.leave(video);
    } else {
      video.pause();
    }

  }

  card.addEventListener("mouseenter", activate);
  card.addEventListener("mouseleave", deactivate);

  card.addEventListener("touchstart", activate, {
    passive: true
  });

  card.addEventListener("touchend", deactivate);

  card._project = project;
  card._video = video;

  return card;
}


function renderProjectGrid() {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  const cards = PROJECTS.map(project => buildProjectCard(project));
  cards.forEach(card => grid.appendChild(card));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      const card = entry.target;
      card.classList.add("is-visible");

      const video = card._video;
      if (video && !video.src) {
        video.src = card._project.video;

        // force l'affichage de la 1ère frame sans lecture visible
        video.addEventListener("loadeddata", () => {
          video.play().then(() => video.pause()).catch(() => {});
        }, { once: true });

        video.load();
      }

      observer.unobserve(card);
    });
  }, { threshold: 0.2, rootMargin: "0px 0px -10% 0px" });

  cards.forEach(card => observer.observe(card));
}

document.addEventListener("DOMContentLoaded", renderProjectGrid);

function buildNavPanel() {
  const navPanel = document.createElement("div");
  navPanel.className = "nav-panel";

  const links = document.createElement("nav");
  links.className = "nav-panel__links";

  PROJECTS.forEach((project, index) => {
    const link = document.createElement("a");
    link.className = "nav-panel__link";

    const number = String(index + 1).padStart(2, "0");

    link.innerHTML = `
      <span class="nav-panel__number">${number}</span>
      <span class="nav-panel__title">${project.title}</span>
      <span class="nav-panel__year">${project.year}</span>
    `;

    link.href = `project-detail.html?slug=${encodeURIComponent(project.slug)}`;

    links.appendChild(link);
  });

  navPanel.appendChild(links);

  return navPanel;
}

