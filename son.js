document.addEventListener("DOMContentLoaded", () => {
  /* ===== Réglages (en secondes) ===== */
  const ENTREE = 0.8;    // fondu d'arrivée
  const SORTIE = 0.45;   // fondu de départ
  const REVERB = 1.8;    // longueur de la traîne
  const DOSE = 0.5;      // quantité de réverb à la sortie (0 à 1)

  const Ctx = window.AudioContext || window.webkitAudioContext;
  const videos = document.querySelectorAll(".proj video");
  if (!Ctx || !videos.length) return;

  const ctx = new Ctx();

  /* Réverb fabriquée en code : un bruit qui s'éteint */
  const reverb = ctx.createConvolver();
  const impulsion = ctx.createBuffer(2, ctx.sampleRate * REVERB, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const d = impulsion.getChannelData(c);
    for (let i = 0; i < d.length; i++)
      d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 3;
  }
  reverb.buffer = impulsion;
  reverb.connect(ctx.destination);

  /* Le navigateur n'autorise le son qu'après un clic ou une touche */
  let autorise = !!navigator.userActivation?.hasBeenActive;
  const debloquer = () => { autorise = true; ctx.resume(); };
  addEventListener("pointerdown", debloquer);
  addEventListener("keydown", debloquer);
  if (autorise) ctx.resume();

  function glisser(param, valeur, duree) {
    const t = ctx.currentTime;
    param.cancelScheduledValues(t);
    param.setValueAtTime(param.value, t);
    param.linearRampToValueAtTime(valeur, t + duree);
  }

  videos.forEach(video => {
    video.crossOrigin = "anonymous";   // indispensable avec Supabase
    video.load();

    let son, echo, minuterie;
    const pauseOrigine = video.pause.bind(video);

    video.addEventListener("play", () => {
      clearTimeout(minuterie);
      if (!autorise || ctx.state !== "running") return;
      if (!son) {
        const source = ctx.createMediaElementSource(video);
        son = ctx.createGain();
        echo = ctx.createGain();
        son.gain.value = echo.gain.value = 0;
        source.connect(son).connect(ctx.destination);
        son.connect(echo).connect(reverb);
      }
      video.muted = false;
      glisser(echo.gain, 0, 0.2);
      glisser(son.gain, 1, ENTREE);
    });

    /* Quand ton code met en pause : on fond le son, puis on fige l'image */
    video.pause = () => {
      clearTimeout(minuterie);
      if (!son) return pauseOrigine();
      glisser(echo.gain, DOSE, 0.1);
      glisser(son.gain, 0, SORTIE);
      minuterie = setTimeout(pauseOrigine, SORTIE * 1000);
    };
  });
});
