/* ===== À PERSONNALISER : tes rubriques, projets et liens ===== */
const RUBRIQUES = [
  { titre: "Movies", projets: [
    { titre: "Projet film 1", lien: "movies/projet-1.html" },
    { titre: "Projet film 2", lien: "movies/projet-2.html" },
  ]},
  { titre: "Work", projets: [
    { titre: "Projet work 1", lien: "work/projet-1.html" },
  ]},
  { titre: "Photography/stills", projets: [
    { titre: "Série 1", lien: "photo/serie-1.html" },
  ]},
  { titre: "Contact", lien: "contact.html" },
];
/* Sélecteur de ton logo cliquable */
const LOGO = "#logo";
/* Si tes pages sont dans des sous-dossiers, mets "/" (site en ligne) */
const RACINE = "";
/* ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  const logo = document.querySelector(LOGO);
  if (!logo) return console.warn("Menu : logo introuvable (" + LOGO + ")");

  document.body.insertAdjacentHTML("beforeend", `
    <div class="menu-voile"></div>
    <nav class="menu" id="menu" aria-label="Menu principal" inert>
      <button type="button" class="menu-item menu-retour" hidden>← Retour</button>
      <div class="menu-scroll"><ul></ul></div>
    </nav>`);

  const menu = document.getElementById("menu");
  const voile = document.querySelector(".menu-voile");
  const retour = menu.querySelector(".menu-retour");
  const zone = menu.querySelector(".menu-scroll");
  const liste = zone.querySelector("ul");
  const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const SIGNES = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&@<>/\\_*";

  /* Effet « code hacké » : les lettres se fixent de gauche à droite */
  function brouiller(el, texte, delai = 0) {
    cancelAnimationFrame(el.anim);
    if (calme) { el.textContent = texte; return; }
    const debut = performance.now() + delai;
    const duree = 350 + texte.length * 25;
    (function image(t) {
      const p = Math.min(Math.max((t - debut) / duree, 0), 1);
      const fixes = Math.floor(p * texte.length);
      el.textContent = [...texte].map((c, i) =>
        i < fixes || c === " " ? c : SIGNES[Math.random() * SIGNES.length | 0]
      ).join("");
      if (p < 1) el.anim = requestAnimationFrame(image);
    })(performance.now());
  }

  /* Fondu en bas de liste seulement s'il reste des titres à voir */
  function majFondu() {
    const reste = zone.scrollHeight - zone.clientHeight - zone.scrollTop;
    zone.classList.toggle("fondu", reste > 2);
  }

  function afficher(elements, sousMenu) {
    retour.hidden = !sousMenu;
    liste.innerHTML = "";
    elements.forEach((e, i) => {
      const item = document.createElement(e.projets ? "button" : "a");
      item.className = "menu-item";
      item.setAttribute("aria-label", e.titre);
      if (e.projets) {
        item.type = "button";
        item.onclick = () => {
          afficher(e.projets, true);
          retour.focus();
        };
      } else {
        item.href = RACINE + e.lien;
      }
      const li = document.createElement("li");
      li.append(item);
      liste.append(li);
      brouiller(item, e.titre, Math.min(i, 10) * 60);
    });
    zone.scrollTop = 0;
    majFondu();
  }

  function basculer(ouvrir) {
    menu.classList.toggle("ouvert", ouvrir);
    voile.classList.toggle("ouvert", ouvrir);
    menu.inert = !ouvrir;
    logo.setAttribute("aria-expanded", ouvrir);
    if (ouvrir) afficher(RUBRIQUES, false);
  }

  logo.setAttribute("aria-controls", "menu");
  logo.setAttribute("aria-expanded", "false");
  logo.addEventListener("click", e => {
    e.preventDefault();
    basculer(!menu.classList.contains("ouvert"));
  });
  voile.addEventListener("click", () => basculer(false));
  retour.addEventListener("click", () => afficher(RUBRIQUES, false));
  zone.addEventListener("scroll", majFondu);
  addEventListener("resize", majFondu);
  addEventListener("keydown", e => {
    if (e.key === "Escape" && menu.classList.contains("ouvert")) {
      basculer(false);
      logo.focus();
    }
  });
});
