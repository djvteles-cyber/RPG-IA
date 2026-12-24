/* ALTERION: não força tela cheia nem bloqueia a orientação do aparelho.
   O jogador mantém o controle do modo retrato/paisagem e dos recursos do navegador. */
(() => {
  "use strict";
  const media = window.matchMedia("(pointer: coarse)");
  const update = event => document.documentElement.classList.toggle("has-touch-input", event.matches);
  update(media);
  if (media.addEventListener) media.addEventListener("change", update);
  else media.addListener(update);
})();