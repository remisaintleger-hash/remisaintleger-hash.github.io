/* Navigation commune à toutes les pages.
   Modifie ICI (nom, logo, liens) : ça se répercute partout automatiquement. */

function renderNav() {
  const nav = document.createElement("header");
  nav.className = "nav";
  nav.innerHTML = `
    <a href="index.html" class="nav__brand">
      <img src="assets/Fonts/NitromeFilms-S4.png" alt="Logo" class="nav__logo">
    </a>
    <nav class="nav__links">
      <a href="index.html#projets">Films</a>
      <a href="about.html">Work</a>
      <a href="about.html">Photography</a>
      <a href="contact.html">About</a>
    </nav>
  `;
  document.getElementById("nav-placeholder").replaceWith(nav);
}

document.addEventListener("DOMContentLoaded", renderNav);
