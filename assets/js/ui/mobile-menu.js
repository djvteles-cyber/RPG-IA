/* ALTERION: navegação acessível por toque, teclado e leitor de tela */
(() => {
  "use strict";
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
  nav.setAttribute("role", "tablist");
  nav.setAttribute("aria-label", "Seções do jogo");
  nav.setAttribute("aria-orientation", "vertical");

  const backdrop = document.createElement("div");
  backdrop.className = "alterion-menu-backdrop";
  backdrop.setAttribute("aria-hidden", "true");
  game.appendChild(backdrop);

  const close = document.createElement("button");
  close.type = "button";
  close.className = "alterion-menu-close";
  close.textContent = "Fechar menu";
  close.setAttribute("aria-label", "Fechar menu principal");
  side.insertBefore(close, side.firstChild);

  const tabButtons = () => [...nav.querySelectorAll("[data-tab]")];
  function syncTabs() {
    const buttons = tabButtons();
    buttons.forEach(button => {
      const selected = button.classList.contains("active");
      const panel = document.getElementById("tab-" + button.dataset.tab);
      button.id ||= "alterion-tab-" + button.dataset.tab;
      button.setAttribute("role", "tab");
      button.setAttribute("aria-controls", panel?.id || "tab-" + button.dataset.tab);
      button.setAttribute("aria-selected", String(selected));
      button.tabIndex = selected ? 0 : -1;
      if (panel) {
        panel.setAttribute("role", "tabpanel");
        panel.setAttribute("aria-labelledby", button.id);
        panel.tabIndex = 0;
      }
    });
  }
  syncTabs();

  nav.addEventListener("click", event => {
    const button = event.target.closest("[data-tab]");
    if (!button) return;
    requestAnimationFrame(syncTabs);
    // Só fecha automaticamente após toque/clique; teclado mantém o menu aberto.
    if (event.detail > 0 && game.classList.contains("alterion-menu-open")) hide(true);
  });

  nav.addEventListener("keydown", event => {
    const buttons = tabButtons();
    const current = buttons.indexOf(event.target.closest("[data-tab]"));
    if (current < 0) return;
    let next = current;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = (current + 1) % buttons.length;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = (current - 1 + buttons.length) % buttons.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = buttons.length - 1;
    else return;
    event.preventDefault();
    buttons[next].focus();
    buttons[next].click();
  });

  const focusable = () => [...side.querySelectorAll('button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])')]
    .filter(element => element.getClientRects().length > 0);
  const modalBackground = [
    document.querySelector(".top"),
    hero,
    game.querySelector(".main"),
    document.querySelector(".footer")
  ].filter(Boolean);

  function setModalContext(active) {
    if (active) {
      side.setAttribute("role", "dialog");
      side.setAttribute("aria-modal", "true");
      modalBackground.forEach(element => {
        element.inert = true;
        element.setAttribute("aria-hidden", "true");
      });
      document.body.classList.add("alterion-menu-visible");
    } else {
      side.removeAttribute("role");
      side.removeAttribute("aria-modal");
      modalBackground.forEach(element => {
        element.inert = false;
        element.removeAttribute("aria-hidden");
      });
      document.body.classList.remove("alterion-menu-visible");
    }
  }

  const hide = (restoreFocus = false) => {
    game.classList.remove("alterion-menu-open");
    setModalContext(false);
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Abrir menu principal");
    if (restoreFocus) toggle.focus();
  };
  const show = () => {
    game.classList.add("alterion-menu-open");
    setModalContext(true);
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Fechar menu principal");
    close.focus();
  };

  toggle.addEventListener("click", () => {
    if (game.classList.contains("alterion-menu-open")) hide();
    else show();
  });
  close.addEventListener("click", () => hide(true));
  backdrop.addEventListener("click", () => hide(true));
  side.querySelector("#saveNow")?.addEventListener("click", () => hide(true));
  side.querySelector("#reset")?.addEventListener("click", () => hide(true));

  document.addEventListener("keydown", event => {
    if (!game.classList.contains("alterion-menu-open")) return;
    if (event.key === "Escape") {
      event.preventDefault();
      hide(true);
      return;
    }
    if (event.key !== "Tab") return;
    const items = focusable();
    if (!items.length) {
      event.preventDefault();
      close.focus();
      return;
    }
    const first = items[0], last = items[items.length - 1];
    if (event.shiftKey && (document.activeElement === first || !side.contains(document.activeElement))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (document.activeElement === last || !side.contains(document.activeElement))) {
      event.preventDefault();
      first.focus();
    }
  });

  const mobile = window.matchMedia("(max-width: 800px)");
  const onViewportChange = event => { if (!event.matches) hide(false); };
  if (mobile.addEventListener) mobile.addEventListener("change", onViewportChange);
  else mobile.addListener(onViewportChange);

  const observer = new MutationObserver(syncTabs);
  observer.observe(nav, { subtree: true, childList: true, attributes: true, attributeFilter: ["class"] });
})();