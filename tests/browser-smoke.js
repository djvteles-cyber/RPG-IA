(() => {
  const checks = [];
  const errors = [];
  const add = (name, ok, detail = "") => checks.push({ name, ok: !!ok, detail });
  const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
  const waitFor = async (predicate, timeout = 10000) => {
    const end = Date.now() + timeout;
    while (Date.now() < end) {
      try { if (predicate()) return true; } catch (_) {}
      await sleep(25);
    }
    return false;
  };
  window.addEventListener("error", event => errors.push(String(event.message || event.error || "Erro de execução")));
  window.addEventListener("unhandledrejection", event => errors.push(String(event.reason?.stack || event.reason || "Promise rejeitada")));

  (async () => {
    try {
      const ready = await waitFor(() => window.ALTERION_CAMPAIGN_UI && window.ALTERION_EXPLORATION);
      add("Módulos da campanha e exploração carregados", ready);
      add("Criador de personagem disponível", !!document.getElementById("newGame") && !!document.getElementById("race") && !!document.getElementById("role"));
      add("Catálogo de raças carregado", document.querySelectorAll("#race option").length === 251, document.querySelectorAll("#race option").length + " opções");
      add("Catálogo de especialidades carregado", document.querySelectorAll("#role option").length === 80, document.querySelectorAll("#role option").length + " opções");

      const introButton = document.getElementById("introStart");
      add("Tela inicial apresenta o botão COMEÇAR", !!introButton);
      introButton?.click();
      const introClosed = await waitFor(() => !document.getElementById("mythosIntro"), 1800);
      add("Botão COMEÇAR abre a criação de personagem", introClosed);
      add("Criação de personagem fica visível", !document.getElementById("creation")?.classList.contains("hidden"));
      document.getElementById("newGame")?.click();
      await sleep(100);
      const gameStarted = !!window.ALTERION_GAME_BRIDGE?.getState?.()?.player && !document.getElementById("game")?.classList.contains("hidden");
      add("Novo jogo inicia o personagem", gameStarted);
      const menuToggle = document.getElementById("alterionMenuToggle");
      const menuPanel = document.getElementById("alterionMenuPanel");
      add("Menu móvel tem rótulo e painel associados", !!menuToggle && !!menuPanel && menuToggle.getAttribute("aria-controls") === "alterionMenuPanel");
      menuToggle?.click();
      add("Menu móvel abre e atualiza seu estado acessível", !!menuPanel && document.getElementById("game")?.classList.contains("alterion-menu-open") && menuToggle?.getAttribute("aria-expanded") === "true");
      menuToggle?.click();
      add("Menu móvel fecha e atualiza seu estado acessível", !document.getElementById("game")?.classList.contains("alterion-menu-open") && menuToggle?.getAttribute("aria-expanded") === "false");
      const ui = window.ALTERION_CAMPAIGN_UI;
      const campaign = ui?.getCampaign?.();
      add("Campanha inicial criada automaticamente", !!campaign);
      add("Campanha começa com o prólogo aos 12 anos", campaign?.age === 12 && campaign?.currentMission === "prologue-1");
      add("A interface não revela a quantidade total de missões", !document.getElementById("tab-campaign")?.textContent.match(/\b\d+\s*missões\b|\/\s*\d+/i));
      add("A aba Campanha abre automaticamente", document.getElementById("tab-campaign")?.classList.contains("active"));

      const firstMission = campaign?.currentMission;
      const firstApproach = document.querySelector("#tab-campaign [data-campaign-approach]");
      add("Primeira missão apresenta escolhas", !!firstApproach);
      if (firstApproach) {
        firstApproach.click();
        const followup = document.querySelector("#tab-campaign [data-campaign-followup]");
        add("A abordagem abre as decisões finais", !!followup);
        followup?.click();
        add("A escolha cria uma ramificação, sem encerrar a campanha", campaign?.completed?.length === 1 && campaign?.age === 12 && !!campaign?.lastOutcome?.branch && !campaign?.lastOutcome?.ending && document.getElementById("campaignMission")?.textContent.includes("A história mudou"));
        const continueButton = document.getElementById("campaignContinue");
        add("A consequência da escolha oferece continuação", !!continueButton);
        continueButton?.click();
        add("O prólogo avança para a segunda cena", campaign?.completed?.length === 1 && campaign?.currentMission === "prologue-2");
        add("A próxima cena incorpora a escolha anterior", document.getElementById("tab-campaign")?.textContent.includes("Consequência da escolha anterior"));
      }

      const navButtons = [...document.querySelectorAll(".nav [data-tab]")];
      const tabCounts = navButtons.reduce((map, button) => {
        const id = button.dataset.tab;
        map[id] = (map[id] || 0) + 1;
        return map;
      }, {});
      add("Nenhuma aba duplicada no menu", Object.values(tabCounts).every(count => count === 1), JSON.stringify(tabCounts));
      for (const button of navButtons) {
        const id = button.dataset.tab;
        button.click();
        const panel = document.getElementById("tab-" + id);
        const visiblePanels = [...document.querySelectorAll("#game .main > .tabs")].filter(item => getComputedStyle(item).display !== "none");
        add("Aba " + id + " abre e contém conteúdo", !!panel && panel.classList.contains("active") && panel.textContent.trim().length > 20, panel ? panel.textContent.trim().slice(0, 80) : "painel ausente");
        add("Aba " + id + " fica visível sem sobrepor outras abas", !!panel && visiblePanels.length === 1 && visiblePanels[0] === panel, visiblePanels.map(item => item.id).join(", "));
      }
      add("Exploração mantém 650 locais", window.ALTERION_EXPLORATION?.counts?.total === 650);
      add("Aba Campanha continua acessível", !!document.querySelector('.nav [data-tab="campaign"]') && !!document.getElementById("tab-campaign"));
      add("A aba Diário existe", !!document.getElementById("tab-journal"));

      window.alert = () => {};
      document.getElementById("saveNow")?.click();
      const savedRaw = localStorage.getItem("alterion.save.v14");
      add("Salvar cria um arquivo local de progresso", !!savedRaw);
      const secondApproach = document.querySelector("#tab-campaign [data-campaign-approach]");
      secondApproach?.click();
      document.querySelector("#tab-campaign [data-campaign-followup]")?.click();
      add("O progresso avança antes de recarregar", campaign?.completed?.length === 2 && campaign?.age === 12);
      const missionBeforeLoad = campaign?.currentMission;
      document.getElementById("loadGame")?.click();
      await sleep(100);
      const restored = window.ALTERION_CAMPAIGN_UI?.getCampaign?.();
      const loadedState = window.ALTERION_GAME_BRIDGE?.getState?.();
      const loadMarker = loadedState?.journal?.some(entry => String(entry.text || "").includes("Salvamento carregado"));
      add("Carregar executa a leitura do salvamento", !!loadMarker);
      add("Carregar restaura o progresso autosalvo", restored?.completed?.length === 2 && restored?.currentMission === missionBeforeLoad && restored?.age === 12, String(restored?.completed?.length ?? "ausente") + " missões concluídas");
      document.getElementById("campaignContinue")?.click();
      add("O desfecho salvo pode ser continuado após carregar", !document.getElementById("campaignContinue") && restored?.currentMission === "prologue-3");
      const thirdApproach = document.querySelector("#tab-campaign [data-campaign-approach]");
      thirdApproach?.click();
      document.querySelector("#tab-campaign [data-campaign-followup]")?.click();
      const timeSkipCampaign = window.ALTERION_CAMPAIGN_UI?.getCampaign?.();
      add("Terceira cena conclui o prólogo e avança quatro anos", timeSkipCampaign?.age === 16 && timeSkipCampaign?.timeSkipPending === true && !!timeSkipCampaign?.lastOutcome?.transition && !timeSkipCampaign?.lastOutcome?.ending);
      add("A transição temporal é apresentada ao jogador", /Quatro anos se passaram/.test(document.getElementById("campaignMission")?.textContent || "") && !!document.getElementById("campaignContinue"));
      document.getElementById("campaignContinue")?.click();
      add("A campanha continua aos 16 anos", timeSkipCampaign?.age === 16 && timeSkipCampaign?.timeSkipPending === false && /16 anos/i.test(document.getElementById("campaignOpening")?.textContent || ""));
    } catch (error) {
      add("Execução do teste sem exceção", false, String(error.stack || error));
    }

    for (const error of errors) add("Erro JavaScript durante interação", false, error);
    const failed = checks.filter(check => !check.ok);
    document.body.innerHTML =
      '<main id="alterion-browser-test" style="max-width:900px;margin:30px auto;padding:24px;font:16px system-ui;background:#101827;color:#eef2f8;border:1px solid #40506a;border-radius:16px">' +
      '<h1>ALTERION BROWSER TEST: ' + (failed.length ? "FALHOU" : "PASSOU") + '</h1>' +
      '<h2>' + (checks.length - failed.length) + ' de ' + checks.length + ' verificações aprovadas</h2>' +
      checks.map(check => (check.ok ? '<p><b>PASS</b> — ' + check.name : '<h3>FAIL — ' + check.name + (check.detail ? ' — ' + String(check.detail) : '') + '</h3>') + (check.ok && check.detail ? '<p><small>' + String(check.detail).replace(/[&<>]/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[char])) + '</small></p>' : '')).join("") +
      '</main>';
    document.title = "ALTERION Browser Test — " + (failed.length ? "FALHOU" : "PASSOU");
  })();
})();
