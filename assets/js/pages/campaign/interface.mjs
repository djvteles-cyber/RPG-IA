/* Original script id: alterion-campaign-ui */
import * as campaignApi from "../../../../alterion-campaign.mjs";
window.ALTERION_CAMPAIGN = campaignApi;
(() => {
  const game = document.getElementById("game");
  if (!game || document.getElementById("tab-campaign")) return;

  const section = document.createElement("section");
  const nav = game.querySelector(".nav");
  const main = game.querySelector(".main");
  if (!nav || !main) return;
  let campaignButton = nav.querySelector('[data-tab="campaign"]');
  if (!campaignButton) {
    campaignButton = document.createElement("button");
    campaignButton.type = "button";
    campaignButton.dataset.tab = "campaign";
    campaignButton.textContent = "✦ Campanha";
    nav.appendChild(campaignButton);
  }
  section.className = "tabs campaign-embedded";
  section.id = "tab-campaign";
  section.innerHTML = '<div class="panel"><div class="eyebrow">O Eclipse Vermelho · campanha principal</div><div class="row"><div><h2>Suas escolhas mudam o rumo da história.</h2><p class="muted">Suas escolhas mudam o caminho da história.</p></div><span class="tag" id="campaignVersion">Campanha 9.0.0</span></div><div id="campaignOpening" class="entry"></div><div class="row"><b id="campaignProgress">Prólogo · aos doze anos</b></div></div><div class="panel" id="campaignMission"><p class="muted">A campanha começa assim que você criar o personagem.</p></div><div class="panel"><div class="eyebrow">Consequências do salvamento</div><div id="campaignConsequences" class="muted tiny">Suas escolhas e seus efeitos aparecem aqui.</div></div>';
  main.appendChild(section);
  function activateCampaignTab() {
    document.querySelectorAll(".tabs").forEach(x => x.classList.remove("active"));
    document.querySelectorAll("[data-tab]").forEach(x => x.classList.remove("active"));
    section.classList.add("active");
    campaignButton.classList.add("active");
  }
  campaignButton.addEventListener("click", activateCampaignTab);

  const api = campaignApi;
  let campaign = null;
  let legacySaveKey = null;
  let selectedApproach = null;

  const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const bridge = () => window.ALTERION_GAME_BRIDGE;
  function persistCampaign() {
    const b = bridge();
    const base = b?.getState?.();
    if (!campaign || !base || !b?.persist) return;
    // O conteúdo da campanha é reconstruído pela semente; só o progresso ocupa o localStorage.
    const { missions, ...savedProgress } = campaign;
    base.storyCampaign = savedProgress;
    base.origin ||= {};
    base.origin.age = campaign.age;
    b.persist();
  }
  function currentMission() {
    return campaign && api ? api.getMission(campaign) : null;
  }
  function renderConsequences() {
    const target = document.getElementById("campaignConsequences");
    if (!target || !campaign) return;
    const names = {
      daren: "Daren",
      breno: "Breno",
      lysa: "Lysa",
      guild: "Guilda",
      traveler: "Viajante",
      recordkeeper: "Responsável pelos registros",
      messenger: "Mensageiro"
    };
    const relations = Object.entries(campaign.relationships || {})
      .filter(([key, value]) => names[key] && Number(value) > 0)
      .map(([key, value]) => names[key] + ": " + (value >= 2 ? "confiança crescente" : "contato positivo"));
    const flags = new Set(campaign.flags || []);
    const notes = [
      ["daren_plan_trusted", "Você confiou no plano de Daren."],
      ["prisoners_organized", "Você ajudou a organizar os prisioneiros."],
      ["side_passage_observed", "Você memorizou uma passagem lateral."],
      ["capture_direction_remembered", "Você guardou a direção em que sua família foi levada."],
      ["met_lysa", "Você conheceu Lysa na floresta."],
      ["lysa_knows_forken", "Lysa sabe que você escapou de ForKen."],
      ["breno_offered_work", "Breno ofereceu uma oportunidade de trabalho."],
      ["guild_honest_report", "A guilda registrou seu relato honesto."],
      ["recordkeeper_helped", "Você ajudou a responsável pelos registros."],
      ["messenger_trip_accepted", "Você aceitou acompanhar o mensageiro."],
      ["ancient_marker_symbol_observed", "Você observou um símbolo antigo na estrada."],
      ["namar_depot_job_accepted", "Você aceitou um serviço no depósito de Namar."],
      ["namar_farmer_job_accepted", "Você aceitou um serviço com o agricultor."],
      ["escape_guard_defeated", "Você venceu o guarda ForKen durante a fuga."],
      ["escape_guard_evaded", "Você evitou o confronto e escapou por outra passagem."]
    ].filter(([flag]) => flags.has(flag)).map(([, label]) => label);
    const routeNames = { a: "Guilda de Estuter", b: "Floresta", c: "Estrada e carroças" };
    const route = campaign.initialRoute ? routeNames[campaign.initialRoute] : null;
    const postRoute = campaign.postRoute ? ({ a: "Acompanhar o grupo", b: "Esperar a guilda", c: "Seguir pela estrada" })[campaign.postRoute] : null;
    target.innerHTML =
      '<b>Relações</b><p>' + (relations.length ? relations.map(escapeHTML).join(" · ") : "Nenhuma relação mudou de nível até agora.") + '</p>' +
      '<b>Caminho escolhido</b><p>' + escapeHTML(route || "Ainda não definido") + (postRoute ? " · " + escapeHTML(postRoute) : "") + '</p>' +
      '<b>Registros importantes</b><p>' + (notes.length ? notes.map(escapeHTML).join(" · ") : "As consequências das primeiras escolhas aparecerão aqui.") + '</p>';
  }
  const escapeGuard = {
    name: "Guarda ForKen",
    description: "Um soldado tenta impedir sua saída durante a revolta.",
    hp: 58,
    attack: 9,
    defense: 1,
    xp: 45,
    gold: 0
  };
  function recordEscapeEncounter(result) {
    if (!campaign || (campaign.flags || []).includes("escape_combat_resolved")) return;
    campaign.flags ||= [];
    campaign.flags.push("escape_combat_resolved");
    const victory = result?.result === "victory";
    campaign.flags.push(victory ? "escape_guard_defeated" : "escape_guard_evaded");
    campaign.worldState ||= {};
    const key = victory ? "survival" : "freedom";
    campaign.worldState[key] = (campaign.worldState[key] || 0) + 1;
    const note = victory
      ? "Durante a fuga, você venceu o guarda que bloqueava a passagem."
      : "Durante a fuga, você recuou do confronto e conseguiu escapar por outra passagem.";
    campaign.nextSceneContext = [campaign.nextSceneContext, note].filter(Boolean).join("\\n\\n");
    persistCampaign();
  }
  function render() {
    if (!campaign || !api) return;
    const summary = api.getCampaignSummary(campaign);
    renderConsequences();
    document.getElementById("campaignOpening").innerHTML = campaign.age===12
      ? '<div class="eyebrow">Prólogo · O Eclipse Vermelho</div><h2>Você tem doze anos.</h2><p>O Eclipse Vermelho começa. Criaturas invadem sua cidade e sua família tenta encontrar uma saída. Suas primeiras decisões começam aqui.</p>'
      : '<div class="eyebrow">Quatro anos depois</div><h2>Você tem dezesseis anos.</h2><p>Quatro anos se passaram no Reino ForKen. Aos dezesseis anos, você encontra uma oportunidade de escapar durante uma revolta. O que viveu e decidiu até aqui acompanha sua jornada.</p>';
    document.getElementById("campaignProgress").textContent = campaign.age===12 ? "Prólogo · aos 12 anos" : "Depois da fuga · aos 16 anos";
    if (campaign.migrationNotice) {
      document.getElementById("campaignOpening").innerHTML += '<p class="muted tiny">' + escapeHTML(campaign.migrationNotice) + '</p>';
    }
    const panel = document.getElementById("campaignMission");
    const mission = currentMission();
    if (campaign.lastOutcome) {
      const out = campaign.lastOutcome;
      const timeSkip = !!campaign.timeSkipPending;
      const transition = timeSkip ? out.transition : null;
      const branchTitle = out.branch?.label ? "Caminho " + out.branch.label : "Consequência da decisão";
      panel.innerHTML = '<div class="eyebrow">' + (timeSkip ? 'Salto temporal' : 'A história mudou') + '</div><h2>' + escapeHTML(transition?.title || branchTitle) + '</h2><p>' + escapeHTML(transition?.text || out.text) + '</p><p class="muted tiny">' + (timeSkip ? 'Sua jornada continua aos dezesseis anos.' : 'Essa escolha pode mudar pistas, relações e os caminhos disponíveis mais adiante.') + '</p><button class="primary" id="campaignContinue">' + (timeSkip ? 'Continuar aos 16 anos' : 'Continuar a história') + '</button>';
      return;
    }
    if (!mission) {
      const ending = campaign.ending || api.calculateEnding(campaign);
      const label = ending.id === "marco-de-sal" ? "Marco de Sal" : ending.id === "namar-continuacao" ? "Namar" : ending.id === "namar-noite" ? "Fim da noite · Namar" : ending.id === "estrada-independente" ? "Estrada independente" : "Rota em aberto";
      panel.innerHTML = '<div class="eyebrow">' + label + '</div><h2>' + escapeHTML(ending.title) + '</h2><p>' + escapeHTML(ending.text) + '</p><p class="muted">Seu progresso e suas decisões foram salvos. Esta rota continua em aberto.</p>';
      return;
    }
    const escapeCombatDone = (campaign.flags || []).includes("escape_combat_resolved");
    if (mission.sourceCode === "PARTE 3" && !escapeCombatDone) {
      const gameState = bridge()?.getState?.();
      const activeCombat = gameState?.combat;
      const lastBattle = gameState?.lastBattle;
      if (!activeCombat && lastBattle?.enemy === "Guarda ForKen") {
        recordEscapeEncounter(lastBattle);
      }
      if ((campaign.flags || []).includes("escape_combat_resolved")) {
        // A batalha foi concluída antes de a tela ser atualizada.
      } else if (activeCombat?.enemy === "Guarda ForKen") {
        const intentLabels = {
          strike: "Golpe direto: prepare-se para defender.",
          charge: "Investida pesada: defenda ou interrompa com uma técnica.",
          brace: "Postura defensiva: o inimigo reduzirá o dano recebido.",
          recover: "Recuperação: o inimigo tentará recuperar vida."
        };
        const enemyPercent = Math.max(0, Math.min(100, activeCombat.hp / activeCombat.maxHp * 100));
        const player = gameState.player;
        const playerPercent = Math.max(0, Math.min(100, player.hp / player.maxHp * 100));
        const manaPercent = Math.max(0, Math.min(100, player.energy / player.maxEnergy * 100));
        const battleLog = (activeCombat.log || []).slice(-5).map(line => "<p>" + escapeHTML(line) + "</p>").join("");
        panel.innerHTML =
          '<div class="eyebrow">Combate da campanha · fuga de ForKen</div>' +
          '<h2>Guarda ForKen</h2><p>O guarda bloqueia a passagem durante a revolta. Leia a intenção dele e escolha sua ação.</p>' +
          '<div class="entry"><div class="row"><b>Guarda ForKen</b><span class="tag">Rodada ' + activeCombat.round + '</span></div>' +
          '<div class="meter"><i style="width:' + enemyPercent + '%"></i></div><p class="tiny muted">' + activeCombat.hp + '/' + activeCombat.maxHp + ' vida</p>' +
          '<p class="tiny">' + escapeHTML(intentLabels[activeCombat.intent] || "Observe o adversário.") + '</p></div>' +
          '<div class="entry"><b>' + escapeHTML(player.name) + '</b><div class="meter"><i style="width:' + playerPercent + '%"></i></div><p class="tiny muted">' + player.hp + '/' + player.maxHp + ' vida</p>' +
          '<div class="meter"><i style="width:' + manaPercent + '%"></i></div><p class="tiny muted">' + player.energy + '/' + player.maxEnergy + ' mana · Ritmo ' + activeCombat.momentum + '/3</p></div>' +
          '<div class="row" style="flex-wrap:wrap;gap:8px">' +
          '<button data-campaign-combat-action="attack">Atacar</button>' +
          '<button data-campaign-combat-action="technique" ' + (player.energy < 20 ? "disabled" : "") + '>Técnica · 20 mana</button>' +
          '<button data-campaign-combat-action="guard">Defender</button>' +
          '<button data-campaign-combat-action="focus" ' + (player.energy >= player.maxEnergy ? "disabled" : "") + '>Concentrar</button>' +
          '<button data-campaign-combat-action="burst" ' + (player.energy < 25 || activeCombat.momentum < 2 ? "disabled" : "") + '>Ruptura</button>' +
          '<button class="danger" data-campaign-combat-retreat>Recuar</button></div>' +
          '<div class="entry"><b>Registro do confronto</b>' + battleLog + '</div>';
        return;
      } else if (activeCombat) {
        panel.innerHTML = '<div class="eyebrow">Combate em andamento</div><h2>Finalize o confronto atual</h2><p>Há outro combate ativo. Termine-o antes de continuar a fuga da campanha.</p><button id="campaignOpenBattle">Abrir combate</button>';
        return;
      } else {
        panel.innerHTML =
          '<div class="eyebrow">Combate da campanha · fuga de ForKen</div>' +
          '<h2>A passagem está bloqueada</h2>' +
          '<p>Durante a revolta, um guarda ForKen percebe sua tentativa de fuga e bloqueia a saída. Você está sem equipamento; use os recursos básicos do combate por turnos para abrir caminho.</p>' +
          '<div class="entry"><b>Confronto obrigatório da história</b><p>O combate usa sua vida, mana e atributos atuais. Vencer concede experiência. Recuar também permite continuar a fuga, mas sem recompensa.</p></div>' +
          '<button class="primary" id="campaignStartEscapeBattle">Enfrentar o guarda</button>';
        return;
      }
    }
    if (mission.sourceCode === "PARTE 3" && (campaign.flags || []).includes("escape_combat_resolved")) {
      // O resultado do confronto fica registrado nas consequências da campanha.
    }
    const choices = mission.firstDecision.choices;
    let html = '<div class="eyebrow">' + (campaign.age===12 ? "Prólogo" : "O Eclipse Vermelho") + ' · ' + escapeHTML(mission.chapterTitle) + '</div><h2>' + escapeHTML(mission.title) + '</h2><p>' + escapeHTML(mission.premise) + '</p><div class="entry"><b>Objetivo</b><p>' + escapeHTML(mission.objective) + '</p><span class="tiny muted">Região: ' + escapeHTML(mission.region) + '</span></div><h3>Escolha como agir</h3>';
    if (!selectedApproach) {
      html += choices.map((choice, index) => '<button class="entry" style="display:block;width:100%;text-align:left;margin:9px 0" data-campaign-approach="' + escapeHTML(choice.id) + '"><b>' + (index + 1) + '. ' + escapeHTML(choice.label) + '</b><p>' + escapeHTML(choice.description) + '</p></button>').join("");
    } else {
      const choice = choices.find(x => x.id === selectedApproach);
      if (!choice) selectedApproach = null;
      else {
        html += '<div class="entry"><b>Caminho escolhido: ' + escapeHTML(choice.label) + '</b><p>' + escapeHTML(choice.description) + '</p></div><h3>Qual será sua decisão final?</h3>';
        html += choice.followups.map((follow, index) => '<button class="entry" style="display:block;width:100%;text-align:left;margin:9px 0" data-campaign-followup="' + escapeHTML(follow.id) + '"><b>' + (index + 1) + '. ' + escapeHTML(follow.label) + '</b><p>' + escapeHTML(follow.outcome.text) + '</p></button>').join("");
        html += '<button id="campaignBack">Rever opções antes de decidir</button>';
      }
    }
    panel.innerHTML = html;

  }
  function boot(isNew) {
    const b = bridge();
    if (!b || !b.getState()) {
      const panel = document.getElementById("campaignMission");
      if (panel) panel.innerHTML = '<p class="muted">Crie um personagem ou carregue um salvamento para começar O Eclipse Vermelho.</p>';
      return;
    }
    try {
      if (!api || typeof api.createCampaign !== "function" || typeof api.getMission !== "function" || typeof api.getCampaignSummary !== "function") {
        throw new Error("O módulo da campanha foi carregado, mas suas funções principais não estão disponíveis.");
      }
      const base = b.getState();
      legacySaveKey = "alterion.campaign.v3." + String(base.meta?.created || "default");
      if (isNew) {
        campaign = api.createCampaign();
      } else {
        let saved = base.storyCampaign || null;
        if (!saved) {
          try { saved = JSON.parse(localStorage.getItem(legacySaveKey) || "null"); } catch (_) { saved = null; }
        }
        if (!saved || saved.version !== api.CAMPAIGN_VERSION) {
          if (saved) {
            base.storyCampaignArchive ||= [];
            base.storyCampaignArchive.push({
              archivedAt: new Date().toISOString(),
              previousVersion: saved.version || "desconhecida",
              data: saved
            });
            campaign = api.createCampaign();
            campaign.migrationNotice = "Seu salvamento anterior foi preservado no arquivo de versões antigas. A campanha V9 começa em um novo registro para não misturar decisões incompatíveis.";
          } else {
            campaign = api.createCampaign();
          }
        } else if (saved.missions && Object.keys(saved.missions).length) {
          // Compatibilidade com salvamentos antigos que continham todas as missões.
          campaign = saved;
        } else {
          // Recria o conteúdo determinístico e reaplica somente o progresso do jogador.
          campaign = api.createCampaign(saved.seed);
          Object.assign(campaign, saved);
        }
      }
      campaign.playerName = base.player?.name || base.player?.username || base.character?.name || "";
      base.storyCampaign = campaign;
      selectedApproach = null;
      persistCampaign();
      render();
      activateCampaignTab();
    } catch (error) {
      document.getElementById("campaignMission").innerHTML =
        '<p class="danger">Não foi possível carregar a campanha: ' + escapeHTML(error.message || error) + '</p>';
    }
  }
  section.addEventListener("click", event => {
    if (event.target.closest("#campaignStartEscapeBattle")) {
      const b = bridge();
      const gameState = b?.getState?.();
      if (!b || !gameState) return;
      const message = b.startCombat(escapeGuard);
      b.say("Campanha", message);
      b.render();
      render();
      persistCampaign();
      return;
    }
    if (event.target.closest("#campaignOpenBattle")) {
      window.ALTERION_BATTLE_UI?.open?.();
      return;
    }
    const combatActionButton = event.target.closest("[data-campaign-combat-action]");
    if (combatActionButton) {
      const b = bridge();
      const gameState = b?.getState?.();
      if (!b || !gameState?.combat) return;
      const message = b.combatAction(combatActionButton.dataset.campaignCombatAction);
      b.say("Combate", message);
      b.render();
      if (!gameState.combat && gameState.lastBattle?.enemy === "Guarda ForKen") {
        recordEscapeEncounter(gameState.lastBattle);
      }
      render();
      persistCampaign();
      return;
    }
    if (event.target.closest("[data-campaign-combat-retreat]")) {
      const b = bridge();
      const gameState = b?.getState?.();
      if (!b || !gameState?.combat) return;
      const message = b.retreatCombat();
      b.say("Combate", message);
      b.render();
      if (gameState.lastBattle?.enemy === "Guarda ForKen") {
        recordEscapeEncounter(gameState.lastBattle);
      }
      render();
      persistCampaign();
      return;
    }
    const approachButton = event.target.closest("[data-campaign-approach]");
    const followButton = event.target.closest("[data-campaign-followup]");
    if (approachButton) {
      selectedApproach = approachButton.dataset.campaignApproach;
      render();
      return;
    }
    if (followButton && campaign && api) {
      const mission = currentMission();
      const choice = selectedApproach;
      const selectedFollowup = followButton.dataset.campaignFollowup;
      const followup = mission.firstDecision.choices.find(item => item.id === choice)?.followups.find(item => item.id === selectedFollowup);
      if (!followup) return;
      const confirmed = window.confirm("CONFIRMAR ESCOLHA DEFINITIVA?\\n\\n" + followup.outcome.text + "\\n\\nDepois de confirmar, esta decisão será salva e não poderá ser desfeita nem editada. Deseja continuar?");
      if (!confirmed) return;
      try {
        const result = api.resolveChoice(campaign, mission.id, choice, selectedFollowup);
        campaign.lastOutcome = result.outcome;
        campaign.lastOutcomeMission = mission.id;
        selectedApproach = null;
        const b = bridge();
        const player = b?.getState()?.player;
        if (player) {
          for (const [faction, value] of Object.entries(result.outcome.effects.reputation || {})) {
            if (player.rep && Object.prototype.hasOwnProperty.call(player.rep, faction)) player.rep[faction] += value;
          }
          b.say("Campanha", "Escolha registrada: " + (result.outcome.branch?.label || "continuação") + ". A decisão foi salva e não poderá ser desfeita.");
          b.render();
          b.persist();
        }
        persistCampaign();
        render();
      } catch (error) {
        document.getElementById("campaignMission").insertAdjacentHTML("afterbegin",
          '<p class="danger">' + escapeHTML(error.message || error) + '</p>');
      }
      return;
    }
    if (event.target.closest("#campaignBack")) {
      selectedApproach = null;
      render();
      return;
    }
    if (event.target.closest("#campaignContinue")) {
      delete campaign.lastOutcome;
      delete campaign.lastOutcomeMission;
      campaign.timeSkipPending = false;
      persistCampaign();
      render();
    }
  });

  // A inicialização é chamada diretamente pelos handlers dos botões após start/load concluírem.
  const saveButton = document.getElementById("saveNow");
  saveButton?.addEventListener("click", persistCampaign);
  const resetButton = document.getElementById("reset");
  resetButton?.addEventListener("click", () => {
    if (legacySaveKey) localStorage.removeItem(legacySaveKey);
  });
  window.ALTERION_CAMPAIGN_UI = { version: "9.0.0", boot, getCampaign: () => campaign, refresh: render };
  const pendingBoot = window.ALTERION_PENDING_CAMPAIGN_BOOT;
  if (pendingBoot) {
    delete window.ALTERION_PENDING_CAMPAIGN_BOOT;
    boot(!!pendingBoot.isNew);
  }
})();
