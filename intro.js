(() => {
  /* ===== À PERSONNALISER ===== */
  const MUSIQUE = "assets/intro.mp3";
  const LOGO = "assets/Fonts/NitromeFilms-TitleWHITE.png";
  const VITESSE = 1;          // 0.7 = plus rapide, 1.5 = plus lent
  const UNE_FOIS = true;      // false = rejouer à chaque chargement (pour tes tests)
  /* Texte : un couple [faute, correction] = faute de frappe retouchée */
  const PHRASE = [
    "Welcome to the ", ["distnat", "distant"],
    " shores of my mind...",
    1500,   // pause entre les 2 phrases
    " Feel free to wander through the ", ["draem", "dream"],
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
  // 1. Demande le plein écran dès le clic utilisateur
  try {
    if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(() => {
        console.warn("Le navigateur n'a pas autorisé le plein écran.");
      });
    }
  } catch (e) {
    console.warn("Plein écran indisponible :", e);
  }

  // 2. Débloque le moteur audio du portfolio
  window.unlockPortfolioAudio?.();

  // 3. Lance la musique de l'intro
  bouton.remove();
  musique.volume = 1;
  musique.play().catch(() => {
    console.warn("La musique de l'intro n'a pas pu démarrer.");
  });

  // 4. Lance l'animation habituelle
  $(".intro-ligne").hidden = false;
  await attendre(1200);

  for (const bout of PHRASE) {
    if (typeof bout === "number") await attendre(bout);
    else if (Array.isArray(bout)) await corriger(...bout);
    else await taper(bout);
  }

  await attendre(5000);

  $(".intro-ligne").hidden = true;
  $(".intro-chargement").hidden = false;

  const barre = $(".intro-barre span");
  let p = 0;

  while (p < 100) {
    p = Math.min(100, p + hasard(2, 17));
    barre.style.width = p + "%";
    await attendre(
      Math.random() < 0.2
        ? hasard(500, 900)
        : hasard(80, 260)
    );
  }

  if (document.readyState !== "complete") {
    await Promise.race([
      new Promise(ok => addEventListener("load", ok, { once: true })),
      attendre(6000)
    ]);
  }

  await attendre(400);
  terminer();
}

const VIDEO_LOGO = "";   // ex. "assets/logo-anim.mp4" quand tu l'auras

  function couperMusique(duree) {
    return new Promise(ok => {
      const depart = musique.volume;
      let pas = 0;
      const t = setInterval(() => {
        pas++;
        musique.volume = Math.max(0, depart * (1 - pas / 30));
        if (pas >= 30) { clearInterval(t); musique.pause(); ok(); }
      }, duree / 30);
    });
  }

  function jouerLogo() {
    return new Promise(ok => {
      const video = document.createElement("video");
      video.src = VIDEO_LOGO;
      video.muted = true;
      video.playsInline = true;
      video.style.cssText = "max-width:100%;max-height:60vh";
      video.onended = video.onerror = ok;
      $(".intro-chargement").replaceChildren(video);
      video.play().catch(ok);
    });
  }

  function cacherNav() {
    const racine = document.documentElement;
    racine.classList.add("nav-cachee");
    let depart;
    const montrer = e => {
      if (e.type === "pointermove") {
        depart ??= [e.clientX, e.clientY];
        if (Math.hypot(e.clientX - depart[0], e.clientY - depart[1]) < 8) return;
      }
      racine.classList.remove("nav-cachee");
      ["pointermove", "touchstart", "keydown", "wheel"]
        .forEach(n => removeEventListener(n, montrer));
    };
    ["pointermove", "touchstart", "keydown", "wheel"]
      .forEach(n => addEventListener(n, montrer));
  }

  async function terminer() {
    try { sessionStorage.setItem("introVue", "1"); } catch (e) {}

    await couperMusique(2500);
    await attendre(2000);                 // le silence

    if (VIDEO_LOGO) await jouerLogo();

    const bloc = $(".intro-chargement");  // le logo disparaît
    bloc.style.transition = "opacity .8s";
    bloc.style.opacity = 0;
    await attendre(1800);                 // écran noir

    cacherNav();
    intro.classList.add("fin");           // fondu vers le site
    document.documentElement.classList.remove("intro-active");
    setTimeout(() => intro.remove(), 1300);
  }

  /* Le clic est obligatoire : les navigateurs bloquent le son sinon */
  bouton.addEventListener("click", lancer, { once: true });
  bouton.focus();
})();
