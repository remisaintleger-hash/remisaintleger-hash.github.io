
/* ============================================================
   PORTFOLIO AUDIO ENGINE
   Gestion centralisée des sons et transitions des vidéos.
   ============================================================ */

const PortfolioAudio = (() => {

  const SETTINGS = {
    fadeIn: 0.8,
    fadeOut: 0.45,
    reverbDuration: 1.8,
    reverbAmount: 0.30,
    reverbSend: 0.22
  };

  const AudioContextClass =
    window.AudioContext || window.webkitAudioContext;

  if (!AudioContextClass) return null;

  const ctx = new AudioContextClass();

  const channels = new WeakMap();
  let activeVideo = null;

  // ----------------------------------------------------------
  // RÉVERBÉRATION
  // ----------------------------------------------------------

  const convolver = ctx.createConvolver();

  const impulse = ctx.createBuffer(
    2,
    Math.floor(ctx.sampleRate * SETTINGS.reverbDuration),
    ctx.sampleRate
  );

  for (let channel = 0; channel < 2; channel++) {
    const data = impulse.getChannelData(channel);

    for (let i = 0; i < data.length; i++) {
      const decay = 1 - i / data.length;

      data[i] =
        (Math.random() * 2 - 1) *
        Math.pow(decay, 3);
    }
  }

  convolver.buffer = impulse;

  const reverbMaster = ctx.createGain();
  reverbMaster.gain.value = SETTINGS.reverbAmount;

  convolver.connect(reverbMaster);
  reverbMaster.connect(ctx.destination);

  // ----------------------------------------------------------
  // DÉBLOCAGE AUDIO AU PREMIER ENTER
  // ----------------------------------------------------------

  function unlock() {
    if (ctx.state !== "running") {
      return ctx.resume();
    }

    return Promise.resolve();
  }

  // Fonction accessible depuis intro.js
  window.unlockPortfolioAudio = unlock;

  // ----------------------------------------------------------
  // TRANSITIONS DE VOLUME
  // ----------------------------------------------------------

  function fade(param, value, duration) {
    const now = ctx.currentTime;

    param.cancelScheduledValues(now);
    param.setValueAtTime(param.value, now);

    param.linearRampToValueAtTime(
      value,
      now + duration
    );
  }

  // ----------------------------------------------------------
  // CRÉATION DES CANAUX AUDIO
  // ----------------------------------------------------------

  function getChannel(video) {

    if (channels.has(video)) {
      return channels.get(video);
    }

    const source = ctx.createMediaElementSource(video);

    const dry = ctx.createGain();
    const send = ctx.createGain();

    dry.gain.value = 0;
    send.gain.value = 0;

    source.connect(dry);
    dry.connect(ctx.destination);

    source.connect(send);
    send.connect(convolver);

    const channel = {
      dry,
      send,
      timer: null
    };

    channels.set(video, channel);

    return channel;
  }

  // ----------------------------------------------------------
  // ARRÊT PROGRESSIF
  // ----------------------------------------------------------

  function fadeOut(video) {

    const channel = channels.get(video);

    if (!channel) {
      video.pause();
      return;
    }

    clearTimeout(channel.timer);

    fade(channel.dry.gain, 0, SETTINGS.fadeOut);

    // On coupe l'envoi vers la réverb après le fondu.
    // La traîne déjà générée continue naturellement.
    fade(channel.send.gain, 0, SETTINGS.fadeOut);

    channel.timer = setTimeout(() => {
      video.pause();
      channel.timer = null;
    }, SETTINGS.fadeOut * 1000 + 30);
  }

  // ----------------------------------------------------------
  // ACTIVATION D'UNE VIDÉO
  // ----------------------------------------------------------

  async function enter(video) {

    if (ctx.state !== "running") {
      return;
    }

    if (activeVideo && activeVideo !== video) {
      fadeOut(activeVideo);
    }

    activeVideo = video;

    const channel = getChannel(video);

    clearTimeout(channel.timer);
    channel.timer = null;

    video.muted = false;
    video.volume = 1;

    fade(channel.dry.gain, 1, SETTINGS.fadeIn);

    fade(
      channel.send.gain,
      SETTINGS.reverbSend,
      SETTINGS.fadeIn
    );
  }

  // ----------------------------------------------------------
  // DÉSACTIVATION D'UNE VIDÉO
  // ----------------------------------------------------------

  function leave(video) {

    if (activeVideo !== video) {
      return;
    }

    activeVideo = null;

    fadeOut(video);
  }

  return {
    unlock,
    enter,
    leave
  };

})();
