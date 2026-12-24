/* ALTERION: menu acessível para telas pequenas */
(() => {
  const game = document.getElementById("game");
  const side = game?.querySelector(".side");
  const hero = game?.querySelector(".hero");
  const nav = side?.querySelector(".nav");
  if (!game || !side || !hero || !nav || document.getElementById("alterionMenuToggle")) return;

  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.id = "alterionMenuToggle";
  toggle.className = "alterion-menu-toggle";
  toggle.setAttribute("aria-label", "Abrir menu principal");
  toggle.setAttribute("aria-controls", "alterionMenuPanel");
  toggle.setAttribute("aria-expanded", "false");
  toggle.innerHTML = "☰ <span>ABRIR MENU</span>";
  hero.insertBefore(toggle, hero.firstChild);

  side.id = "alterionMenuPanel";
  side.setAttribute("aria-label", "Menu do aventureiro");

  const backdrop = document.createElement("div");
  backdrop.className = "alterion-menu-backdrop";
  backdrop.setAttribute("aria-hidden", "true");
  game.appendChild(backdrop);

  const close = document.createElement("button");
  close.type = "button";
  close.className = "alterion-menu-close";
  close.textContent = "Fechar menu";
  side.insertBefore(close, side.firstChild);

  const hide = (restoreFocus = false) => {
    game.classList.remove("alterion-menu-open");
    toggle.setAttribute("aria-expanded", "false");
    if (restoreFocus) toggle.focus();
  };
  const show = () => {
    game.classList.add("alterion-menu-open");
    toggle.setAttribute("aria-expanded", "true");
    close.focus();
  };

  toggle.addEventListener("click", () => {
    if (game.classList.contains("alterion-menu-open")) hide();
    else show();
  });
  close.addEventListener("click", () => hide(true));
  backdrop.addEventListener("click", () => hide(true));
  nav.addEventListener("click", event => {
    if (event.target.closest("button")) hide(true);
  });
  side.querySelector("#saveNow")?.addEventListener("click", () => hide(true));
  side.querySelector("#reset")?.addEventListener("click", () => hide(true));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && game.classList.contains("alterion-menu-open")) hide(true);
  });
})();
