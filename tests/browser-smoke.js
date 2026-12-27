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
      const racePicker = document.getElementById("race");
      const classPicker = document.getElementById("role");
      if (racePicker && [...racePicker.options].some(option => option.value === "Descendente do Rei Demônio")) racePicker.value = "Descendente do Rei Demônio";
      if (classPicker && [...classPicker.options].some(option => option.value === "Invocador")) classPicker.value = "Invocador";
      racePicker?.dispatchEvent(new Event("change", { bubbles: true }));
      classPicker?.dispatchEvent(new Event("change", { bubbles: true }));
      document.getElementById("newGame")?.click();
      await sleep(100);
      const gameStarted = !!window.ALTERION_GAME_BRIDGE?.getState?.()?.player && !document.getElementById("game")?.classList.contains("hidden");
      add("Novo jogo inicia o personagem", gameStarted);
      const campaignOpenedAutomatically = await waitFor(() => !!window.ALTERION_CAMPAIGN_UI?.getCampaign?.() && document.getElementById("tab-campaign")?.classList.contains("active"));
      add("Nova campanha abre automaticamente na aba Campanha", campaignOpenedAutomatically);

      const gameBridge = window.ALTERION_GAME_BRIDGE;
      const liveState = gameBridge?.getState?.();
      liveState.player.level = 40;
      liveState.player.energy = liveState.player.maxEnergy;
      liveState.player.hp = liveState.player.maxHp;
      gameBridge.render();
      const battleSnapshot = JSON.stringify(liveState);
      const battleSaveSnapshot = localStorage.getItem("alterion.save.v14");
      const battleLaunch = document.getElementById("openBattle");
      battleLaunch?.click();
      add("Arena pode ser aberta mesmo com a aba Campanha selecionada", !document.getElementById("battleOverlay")?.classList.contains("hidden") && document.getElementById("battleOverlay")?.getAttribute("role") === "dialog");
      document.getElementById("battleFindEnemy")?.click();
      add("Buscar adversário inicia combate na arena", !!liveState?.combat && !!document.getElementById("battleEnemyName")?.textContent);
      if (liveState?.combat) { liveState.combat.hp = 500; liveState.combat.maxHp = 500; gameBridge.render(); }
      const passiveCards = [...document.querySelectorAll("#battlePassiveSkills article")];
      add("Duas passivas permanentes aparecem na arena", passiveCards.length === 3 && passiveCards.slice(0,2).every(card => card.textContent.trim().length > 15));
      add("Sinergia da combinação aparece na arena", passiveCards[2]?.textContent.includes("Sinergia") && passiveCards[2]?.textContent.includes("0/3"), passiveCards[2]?.textContent.trim() || "Sinergia ausente");
      const racialButtons = [...document.querySelectorAll("#battleRacialSkills [data-battle-skill]")];
      add("Dez habilidades da combinação aparecem na arena", racialButtons.length === 10, racialButtons.length + " habilidades");
      const racialSkill = document.querySelector('#battleRacialSkills [data-battle-skill="dkr_inv_02"]');
      const manaBeforeRacialSkill = liveState?.player?.energy;
      racialSkill?.click();
      add("Habilidade racial invoca criatura, aplica passiva de classe e consome energia", !!liveState?.combat?.summons?.some(ally => ally.id === "vhar_ashhound" && ally.attack >= 11) && liveState.player.energy < manaBeforeRacialSkill);
      add("Primeiro uso da habilidade é registrado para evolução", liveState?.player?.skillEvolution?.dkr_inv_02?.uses === 1);
      add("Arena mostra o domínio acumulado da habilidade", document.querySelector('#battleRacialSkills [data-battle-skill="dkr_inv_02"]')?.textContent.includes("1 usos"));
      add("Recarga da habilidade racial é registrada", liveState?.combat?.skillCooldowns?.dkr_inv_02 === 3);
      liveState.player.level = Math.max(5, liveState.player.level || 1);
      liveState.player.energy = Math.max(80, liveState.player.energy || 0);
      gameBridge.render();
      document.querySelector('#battleRacialSkills [data-battle-skill="dkr_inv_03"]')?.click();
      add("Combinação invocação + controle ativa um combo real", liveState?.combat?.lastCombo?.effect === "control" && liveState?.combat?.lastCombo?.name?.includes("Cão de Cinzas de Vhar") && liveState?.combat?.lastCombo?.name?.includes("Correntes do Trono Oco"));
      add("Combo é mostrado na arena", document.querySelector("#battleRacialSkills")?.textContent.includes("COMBO ATIVADO"));
      add("Combo impede a ação do adversário nesta sequência", liveState?.combat?.boundTurns >= 1 && liveState?.combat?.round >= 3);
      liveState.player.level = 20;
      liveState.player.hp = liveState.player.maxHp;
      liveState.combat.awakeningCharge = 100;
      gameBridge.render();
      document.querySelector("#battleAwakening [data-battle-awaken]")?.click();
      add("Despertar ativa após alcançar nível e carga exigidos", liveState?.combat?.awakeningUsed === true && liveState?.combat?.awakeningTurns === 3);
      add("Forma de despertar aparece na arena", document.querySelector("#battleAwakening")?.textContent.includes("Soberania das Invocações"));
      liveState.combat.intent = "brace";
      document.querySelector('[data-battle-action="attack"]')?.click();
      add("Despertar permanece ativo e conta duração após uma rodada", liveState?.combat?.awakeningTurns === 2);
      liveState.combat.intent = "strike";
      gameBridge.render();
      const initialEnemyHp = liveState?.combat?.hp;
      document.querySelector('[data-battle-action="attack"]')?.click();
      add("Golpe básico reduz a vida do adversário e avança o turno", !!liveState?.combat && liveState.combat.hp < initialEnemyHp && liveState.combat.round >= 2);
      const enemyHpBeforeRejectedSkill = liveState?.combat?.hp;
      const playerHpBeforeRejectedSkill = liveState?.player?.hp;
      const manaBeforeRejectedSkill = liveState?.player?.energy;
      liveState.player.energy = 0;
      gameBridge.render();
      document.querySelector('[data-battle-action="technique"]')?.click();
      add("Técnica sem mana é rejeitada sem consumir o turno", liveState?.combat?.hp === enemyHpBeforeRejectedSkill && liveState?.player?.hp === playerHpBeforeRejectedSkill && liveState?.player?.energy === 0);
      liveState.player.energy = Math.max(25, manaBeforeRejectedSkill);
      liveState.combat.intent = "charge";
      const momentumBeforeGuard = liveState.combat.momentum;
      document.querySelector('[data-battle-action="guard"]')?.click();
      add("Defender uma investida gera Ritmo", !!liveState?.combat && liveState.combat.momentum > momentumBeforeGuard);
      liveState.combat.momentum = 2;
      liveState.player.energy = Math.max(25, liveState.player.energy);
      gameBridge.render();
      const enemyHpBeforeBurst = liveState.combat?.hp ?? 0;
      document.querySelector('[data-battle-action="burst"]')?.click();
      add("Ruptura consome Ritmo e causa dano", !liveState.combat || (liveState.combat.hp < enemyHpBeforeBurst && liveState.combat.momentum === 0));
      if (liveState.combat) document.getElementById("battleRetreat")?.click();
      add("Recuar encerra o combate sem apagar o progresso", !liveState?.combat && ["retreat","victory"].includes(liveState?.lastBattle?.result));
      document.getElementById("battleClose")?.click();
      add("Fechar a arena devolve o foco ao botão do HUD", document.activeElement === battleLaunch && document.getElementById("battleOverlay")?.classList.contains("hidden"));
      Object.assign(liveState, JSON.parse(battleSnapshot));
      if (battleSaveSnapshot === null) localStorage.removeItem("alterion.save.v14");
      else localStorage.setItem("alterion.save.v14", battleSaveSnapshot);
      gameBridge.render();

      const hpProgress = document.getElementById("hpBar")?.parentElement;
      const energyProgress = document.getElementById("energyBar")?.parentElement;
      add("Vida e energia têm barras anunciadas com valores atuais", hpProgress?.getAttribute("role") === "progressbar" && energyProgress?.getAttribute("role") === "progressbar" && Number(hpProgress?.getAttribute("aria-valuenow")) === liveState?.player?.hp && Number(energyProgress?.getAttribute("aria-valuenow")) === liveState?.player?.energy);
      add("Barras de vida e energia informam seus limites", hpProgress?.getAttribute("aria-valuemax") === String(liveState?.player?.maxHp) && energyProgress?.getAttribute("aria-valuemax") === String(liveState?.player?.maxEnergy));
      const campaignBeforeCancel = window.ALTERION_CAMPAIGN_UI?.getCampaign?.();
      const stateBeforeCancel = JSON.stringify(liveState);
      const saveBeforeCancel = localStorage.getItem("alterion.save.v14");
      const originalConfirm = window.confirm;
      window.confirm = () => false;
      document.getElementById("newGame")?.click();
      window.confirm = originalConfirm;
      add("Cancelar novo jogo preserva o personagem e o salvamento", JSON.stringify(gameBridge?.getState?.()) === stateBeforeCancel && localStorage.getItem("alterion.save.v14") === saveBeforeCancel);
      add("Cancelar novo jogo não reinicia a campanha", window.ALTERION_CAMPAIGN_UI?.getCampaign?.() === campaignBeforeCancel);

      const originalAlert = window.alert;
      window.alert = () => {};
      localStorage.setItem("alterion.save.v14", "{invalid-json");
      document.getElementById("loadGame")?.click();
      const failedLoadPreservedState = JSON.stringify(gameBridge?.getState?.()) === stateBeforeCancel && window.ALTERION_CAMPAIGN_UI?.getCampaign?.() === campaignBeforeCancel;
      localStorage.setItem("alterion.save.v14", saveBeforeCancel);
      window.alert = originalAlert;
      add("Falha ao carregar não altera o personagem nem a campanha", failedLoadPreservedState);

      const dayBeforeRejectedExplore = liveState?.player?.day;
      const hungerBeforeRejectedExplore = liveState?.needs?.hunger;
      const thirstBeforeRejectedExplore = liveState?.needs?.thirst;
      const energyBeforeRejectedExplore = liveState?.player?.energy;
      liveState.player.energy = 0;
      gameBridge.render();
      document.getElementById("explore")?.click();
      add("Exploração sem energia não consome fome ou sede", liveState.needs.hunger === hungerBeforeRejectedExplore && liveState.needs.thirst === thirstBeforeRejectedExplore && liveState.player.day === dayBeforeRejectedExplore && liveState.player.energy === 0);
      liveState.player.energy = energyBeforeRejectedExplore;
      gameBridge.render();

      const water = liveState.player.inventory.find(item => item.item === "water" && item.qty > 0);
      const waterBefore = water?.qty || 0;
      liveState.needs.thirst = 40;
      gameBridge.render();
      const waterButton = document.querySelector('#tab-inventory [data-use="water"]');
      waterButton?.click();
      add("Água potável pode ser usada diretamente na mochila", !!waterButton && liveState.needs.thirst === 85 && (liveState.player.inventory.find(item => item.item === "water")?.qty || 0) === waterBefore - 1);
      const menuToggle = document.getElementById("alterionMenuToggle");
      const menuPanel = document.getElementById("alterionMenuPanel");
      add("Menu móvel tem rótulo e painel associados", !!menuToggle && !!menuPanel && menuToggle.getAttribute("aria-controls") === "alterionMenuPanel");
      add("Estado de salvamento é anunciado por leitor de tela", document.getElementById("saveState")?.getAttribute("role") === "status" && document.getElementById("saveState")?.getAttribute("aria-live") === "polite");
      if (window.matchMedia("(pointer: coarse)").matches) {
        const undersizedButtons = [...document.querySelectorAll("#game button, #creation button, #mythosIntro button")]
          .filter(button => button.getClientRects().length && button.getBoundingClientRect().height < 48);
        add("Botões em dispositivos de toque têm pelo menos 48 px", undersizedButtons.length === 0, undersizedButtons.map(button => button.id || button.textContent.trim()).join(", "));
      }
      add("Atalho para pular ao conteúdo principal existe", !!document.querySelector('.skip-link[href="#mainContent"]') && !!document.getElementById("mainContent"));
      add("Navegação usa semântica de abas acessíveis", document.querySelector(".nav")?.getAttribute("role") === "tablist" && !!document.querySelector('.nav [role="tab"][aria-selected="true"]'));
      add("Painel ativo está ligado à aba por ARIA", !!document.querySelector('.nav [aria-selected="true"][aria-controls]') && !!document.querySelector('[role="tabpanel"][aria-labelledby]'));
      const mobileViewport = window.matchMedia("(max-width: 800px)").matches;
      if (mobileViewport) {
        add("Seta do teclado navega entre abas", true, "A navegação é verificada no menu móvel.");
      } else {
        const selectedTab = document.querySelector('.nav [aria-selected="true"]');
        selectedTab?.focus();
        selectedTab?.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true }));
        add("Seta do teclado navega entre abas", document.activeElement?.getAttribute("role") === "tab" && document.activeElement !== selectedTab);
      }
      if (mobileViewport) {
        menuToggle?.click();
        add("Menu móvel abre como diálogo modal", menuPanel?.getAttribute("role") === "dialog" && menuPanel?.getAttribute("aria-modal") === "true" && document.querySelector("#game .hero")?.inert === true && document.querySelector("#game .main")?.inert === true);
        const firstDrawerFocus = document.activeElement;
        const drawerTab = menuPanel?.querySelector('.nav [data-tab]');
        drawerTab?.focus();
        drawerTab?.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true }));
        add("Navegação por teclado mantém o menu móvel aberto", document.getElementById("game")?.classList.contains("alterion-menu-open") && document.activeElement?.getAttribute("role") === "tab");
        const lastDrawerControl = menuPanel?.querySelector("#reset");
        lastDrawerControl?.focus();
        document.dispatchEvent(new KeyboardEvent("keydown", { key: "Tab", bubbles: true }));
        add("Menu móvel prende o foco durante a navegação", !!firstDrawerFocus && menuPanel?.contains(firstDrawerFocus) && document.activeElement === menuPanel?.querySelector(".alterion-menu-close"));
        document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
        add("Tecla Escape fecha o menu e devolve o foco", !document.getElementById("game")?.classList.contains("alterion-menu-open") && document.activeElement === menuToggle);
        add("Fechar menu restaura a navegação do restante da tela", !menuPanel?.hasAttribute("aria-modal") && document.querySelector("#game .hero")?.inert === false && document.querySelector("#game .main")?.inert === false);
      }
      add("Celular não é forçado para tela cheia ou paisagem", !document.fullscreenElement && (window.innerWidth > 600 || window.innerHeight >= window.innerWidth));

      menuToggle?.click();
      add("Menu móvel abre e atualiza seu estado acessível", !!menuPanel && document.getElementById("game")?.classList.contains("alterion-menu-open") && menuToggle?.getAttribute("aria-expanded") === "true");
      menuToggle?.click();
      add("Menu móvel fecha e atualiza seu estado acessível", !document.getElementById("game")?.classList.contains("alterion-menu-open") && menuToggle?.getAttribute("aria-expanded") === "false");
      const ui = window.ALTERION_CAMPAIGN_UI;
      const campaign = ui?.getCampaign?.();
      add("Campanha inicial criada automaticamente", !!campaign);
      add("Campanha começa com o prólogo aos 12 anos", campaign?.age === 12 && campaign?.currentMission === "prologue-1");
      add("A interface não revela a quantidade total de missões", !document.getElementById("tab-campaign")?.textContent.match(/\b\d+\s*missões\b|\/\s*\d+/i));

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
        if (id === "survival") {
          const needBars = [...document.querySelectorAll("#needsBoard [role=progressbar]")];
          add("Fome e sede têm barras acessíveis", needBars.length === 2 && needBars.every(bar => bar.getAttribute("aria-valuemin") === "0" && bar.getAttribute("aria-valuemax") === "100" && !!bar.getAttribute("aria-label")));
        }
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
      add("A campanha continua aos 16 anos", timeSkipCampaign?.age === 16 && timeSkipCampaign?.timeSkipPending === false && /(dezesseis|16) anos/i.test(document.getElementById("campaignOpening")?.textContent || ""));
      document.querySelector("#tab-agents #runAgents")?.click();
      const originInspector = window.MYTHOS_AGENT_REPORT?.inspector?.checks?.find(check => check.name === "Origem");
      add("Inspetor reconhece a idade após o salto temporal", originInspector?.ok === true, originInspector?.detail || "Verificação de origem indisponível.");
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
