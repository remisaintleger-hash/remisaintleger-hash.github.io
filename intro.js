(() => {
  /* ===== À PERSONNALISER ===== */
  const MUSIQUE = "assets/intro.mp3";
  const LOGO = "assets/Fonts/NitromeFilms-S4.png";
  const VITESSE = 1;          // 0.7 = plus rapide, 1.5 = plus lent
  const UNE_FOIS = true;      // false = rejouer à chaque chargement (pour tes tests)
  /* Texte : un couple [faute, correction] = faute de frappe retouchée */
  const PHRASE = [
    "Welcome to the ", ["distnat", "distant"],
    " shores of my mind. Wander freely through the ", ["draem", "dream"],
    "like realms that dwell within me."
  ];
  /* =========================== */

  const intro = document.getElementById("intro");
  if (!intro) return;

  try {
    if (UNE_FOIS && sessionStorage.getItem("introVue")) return intro.remove();
  } catch (e) {}

  document.documentElement.classList.add("intro-active");
  intro.innerHTML = `
    <button type="button" class="intro-entrer">Press Enter_</button>
    <p class="intro-ligne" hidden><span class="intro-texte"></span><span class="intro-curseur"></span></p>
    <div class="intro-chargement" hidden>
      <img src="${LOGO}" alt="Logo">
      <div class="intro-barre"><span></span></div>
    </div>`;

  const $ = s => intro.querySelector(s);
  const bouton = $(".intro-entrer");
  const texte = $(".intro-texte");
  const attendre = ms => new Promise(ok => setTimeout(ok, ms * VITESSE));
  const hasard = (min, max) => min + Math.random() * (max - min);
  const musique = new Audio(MUSIQUE);
  musique.loop = true;

  async function taper(mot) {
    for (const c of mot) {
      texte.textContent += c;
      let pause = hasard(35, 110);
      if (Math.random() < 0.08) pause += hasard(200, 450);  // hésitation
      if (".,".includes(c)) pause += 450;
      await attendre(pause);
    }
  }

  async function corriger(faute, juste) {
    await taper(faute);
    await attendre(420);                                    // « oups »
    let commun = 0;
    while (faute[commun] === juste[commun] && commun < juste.length) commun++;
    for (let i = faute.length; i > commun; i--) {
      texte.textContent = texte.textContent.slice(0, -1);
      await attendre(70);
    }
    await attendre(180);
    await taper(juste.slice(commun));
  }

  async function lancer() {
    bouton.remove();
    musique.play().catch(() => {});
    $(".intro-ligne").hidden = false;
    await attendre(1200);
    for (const bout of PHRASE) {
      if (Array.isArray(bout)) await corriger(...bout);
      else await taper(bout);
    }
    await attendre(1400);

    /* « Entrée » : changement net, sans transition */
    $(".intro-ligne").hidden = true;
    $(".intro-chargement").hidden = false;

    const barre = $(".intro-barre span");
    let p = 0;
    while (p < 100) {
      p = Math.min(100, p + hasard(2, 17));
      barre.style.width = p + "%";
      await attendre(Math.random() < 0.2 ? hasard(500, 900) : hasard(80, 260));
    }
    /* on attend aussi le site (6 s maximum) */
    if (document.readyState !== "complete") {
      await Promise.race([
        new Promise(ok => addEventListener("load", ok, { once: true })),
        attendre(6000)
      ]);
    }
    await attendre(400);
    terminer();
  }

  function terminer() {
    try { sessionStorage.setItem("introVue", "1"); } catch (e) {}
    intro.classList.add("fin");
    document.documentElement.classList.remove("intro-active");
    const fondu = setInterval(() => {
      musique.volume = Math.max(0, musique.volume - 0.05);
      if (musique.volume === 0) { musique.pause(); clearInterval(fondu); }
    }, 60);
    setTimeout(() => intro.remove(), 1300);
  }

  /* Le clic est obligatoire : les navigateurs bloquent le son sinon */
  bouton.addEventListener("click", lancer, { once: true });
  bouton.focus();
})();
