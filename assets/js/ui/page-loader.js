/* ALTERION page loader
 * Carrega a marcação de cada tela antes de iniciar os sistemas do jogo.
 * Os scripts são mantidos na ordem original para preservar dependências.
 */
(() => {
  "use strict";
  const pages = [
    { mount: "page-adventure", file: "./pages/adventure.html" },
    { mount: "page-world", file: "./pages/world.html" },
    { mount: "page-quests", file: "./pages/quests.html" },
    { mount: "page-people", file: "./pages/people.html" },
    { mount: "page-market", file: "./pages/market.html" },
    { mount: "page-character", file: "./pages/character.html" },
    { mount: "page-inventory", file: "./pages/inventory.html" },
    { mount: "page-journal", file: "./pages/journal.html" }
  ];
  const scripts = [
    { src: "./assets/js/core/engine.js" },
    { src: "./assets/js/core/character-progression.js" },
    { src: "./assets/js/pages/adventure/adventure-rules.js" },
    { src: "./assets/js/pages/world/world-rules.js" },
    { src: "./assets/js/pages/adventure/battle-ui.js", id: "alterion-battle-ui" },
    { src: "./assets/js/pages/adventure/chat.js" },
    { src: "./assets/js/pages/market/market.js" },
    { src: "./assets/js/core/intent-engine.js" },
    { src: "./assets/js/pages/character/races.js" },
    { src: "./assets/js/pages/lexicon/lexicon.js", id: "MYTHOS_LEXICON_500K" },
    { src: "./assets/js/pages/character/specialties.js", id: "mythos-specialty-expansion" },
    { src: "./assets/js/pages/character/combination-skills.js", id: "alterion-combination-skills" },
    { src: "./assets/js/ui/intro.js" },
    { src: "./assets/js/ui/mobile-controls.js", id: "alterion-mobile-controls" },
    { src: "./assets/js/ui/mobile-menu.js", id: "alterion-mobile-menu-drawer" },
    { src: "./assets/js/pages/campaign/core.mjs", id: "alterion-campaign-core", type: "module" },
    { src: "./assets/js/pages/campaign/interface.mjs", id: "alterion-campaign-ui", type: "module" },
    { src: "./assets/js/pages/exploration/interface.js", id: "alterion-exploration-system" },
    { src: "./assets/js/pages/character/picker.js", id: "alterion-character-picker" },
    { src: "./assets/js/tests/browser-smoke-loader.js", id: "alterion-browser-smoke-loader" }
  ];

  async function loadPages() {
    const loaded = await Promise.all(pages.map(async page => {
      const response = await fetch(page.file);
      if (!response.ok) throw new Error("Não foi possível carregar a página " + page.file);
      return { page, markup: await response.text() };
    }));
    for (const item of loaded) {
      const mount = document.getElementById(item.page.mount);
      if (!mount) throw new Error("Área de conteúdo não encontrada: " + item.page.mount);
      mount.outerHTML = item.markup;
    }
  }

  function loadScript(entry) {
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      if (entry.type) script.type = entry.type;
      if (entry.id) script.id = entry.id;
      script.src = entry.src;
      script.async = false;
      script.onload = resolve;
      script.onerror = () => reject(new Error("Não foi possível carregar " + entry.src));
      document.body.appendChild(script);
    });
  }

  async function start() {
    try {
      await loadPages();
      for (const entry of scripts) await loadScript(entry);
    } catch (error) {
      console.error("Falha ao preparar ALTERION:", error);
      const notice = document.createElement("p");
      notice.className = "panel danger";
      notice.setAttribute("role", "alert");
      notice.textContent = "Não foi possível carregar todas as telas do jogo. Atualize a página e tente novamente.";
      document.body.appendChild(notice);
    }
  }

  start();
})();