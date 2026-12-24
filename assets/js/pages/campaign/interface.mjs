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
  section.innerHTML = '<div class="panel"><div class="eyebrow">O Eclipse Vermelho · campanha principal</div><div class="row"><div><h2>Suas escolhas mudam o rumo da história.</h2><p class="muted">Suas escolhas mudam o caminho da história.</p></div><span class="tag" id="campaignVersion">Campanha 3.3</span></div><div id="campaignOpening" class="entry"></div><div class="row"><b id="campaignProgress">Prólogo · aos doze anos</b></div></div><div class="panel" id="campaignMission"><p class="muted">A campanha começa assim que você criar o personagem.</p></div><div class="panel"><div class="eyebrow">Consequências do salvamento</div><div id="campaignConsequences" class="muted tiny">Suas escolhas e seus efeitos aparecem aqui.</div></div>';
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
  function render() {
    if (!campaign || !api) return;
    const summary = api.getCampaignSummary(campaign);
    document.getElementById("campaignOpening").innerHTML = campaign.age===12
      ? '<div class="eyebrow">Prólogo · O Eclipse Vermelho</div><h2>Você tem doze anos.</h2><p>O dia começa como qualquer outro, até o céu ficar vermelho e criaturas invadirem sua cidade. Seus pais tentam manter a família unida. Suas decisões começam aqui.</p>'
      : '<div class="eyebrow">Quatro anos depois</div><h2>Você tem dezesseis anos.</h2><p>Depois de escapar do Reino de Ferro durante uma revolta, você encontra Maya, Leon e Nina. Agora, a busca pela mãe e pela irmã começa nas ruínas da cidade natal.</p>';
    document.getElementById("campaignProgress").textContent = campaign.age===12 ? "Prólogo · aos 12 anos" : "Depois da fuga · aos 16 anos";
    const panel = document.getElementById("campaignMission");
    const mission = currentMission();
    if (campaign.lastOutcome) {
      const out = campaign.lastOutcome;
      const timeSkip = !!campaign.timeSkipPending;
      const transition = timeSkip ? out.transition : null;
      const branchTitle = out.branch?.label ? "Caminho " + out.branch.label : "Consequência da decisão";
      panel.innerHTML = '<div class="eyebrow">' + (timeSkip ? 'Salto temporal' : 'A história mudou') + '</div><h2>' + escapeHTML(transition?.title || branchTitle) + '</h2><p>' + escapeHTML(transition?.text || out.text) + '</p><p class="muted tiny">' + (timeSkip ? 'Sua jornada continua aos dezesseis anos.' : 'Essa escolha pode mudar pistas, relações e os caminhos disponíveis mais adiante.') + '</p><div class="row" style="gap:8px;flex-wrap:wrap"><button class="primary" id="campaignContinue">' + (timeSkip ? 'Continuar aos 16 anos' : 'Continuar a história') + '</button>' + (campaign.undoSnapshot ? '<button id="campaignUndo">Voltar e mudar escolha</button>' : '') + '</div>';
      return;
    }
    if (!mission) {
      const ending = campaign.ending || api.calculateEnding(campaign);
      panel.innerHTML = '<div class="eyebrow">Final alternativo</div><h2>' + escapeHTML(ending.title) + '</h2><p>' + escapeHTML(ending.text) + '</p><p class="muted">Você concluiu esta jornada.</p>';
      return;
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
        html += '<button id="campaignBack">Voltar às três escolhas</button>';
      }
    }
    panel.innerHTML = html;
    document.getElementById("campaignConsequences").textContent = "Cada escolha abre uma possibilidade e influencia as próximas cenas e o final da campanha.";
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
          campaign = api.createCampaign();
        } else if (saved.missions && Object.keys(saved.missions).length) {
          // Compatibilidade com salvamentos antigos que continham todas as missões.
          campaign = saved;
        } else {
          // Recria o conteúdo determinístico e reaplica somente o progresso do jogador.
          campaign = api.createCampaign(saved.seed);
          Object.assign(campaign, saved);
        }
      }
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
      try {
        const b = bridge();
        const playerBefore = b?.getState()?.player;
        const undoSnapshot = structuredClone(campaign);
        delete undoSnapshot.undoSnapshot;
        campaign.undoSnapshot = {
          campaign: undoSnapshot,
          player: playerBefore ? {
            xp: playerBefore.xp || 0,
            gold: playerBefore.gold || 0,
            rep: structuredClone(playerBefore.rep || {})
          } : null
        };
        const result = api.resolveChoice(campaign, mission.id, choice, followButton.dataset.campaignFollowup);
        campaign.lastOutcome = result.outcome;
        campaign.lastOutcomeMission = mission.id;
        selectedApproach = null;
        const player = b?.getState()?.player;
        if (player) {
          player.xp = (player.xp || 0) + 10;
          player.gold = (player.gold || 0) + 2;
          for (const [faction, value] of Object.entries(result.outcome.effects.reputation || {})) {
            if (player.rep && Object.prototype.hasOwnProperty.call(player.rep, faction)) player.rep[faction] += value;
          }
          b.say("Campanha", "Escolha registrada: caminho " + (result.outcome.branch?.label || "alternativo") + ". Essa decisão poderá alterar as próximas cenas e o final da campanha. Você recebeu 10 XP e 2 moedas.");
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
    if (event.target.closest("#campaignUndo") && campaign?.undoSnapshot) {
      const snapshot = campaign.undoSnapshot;
      const b = bridge();
      const state = b?.getState();
      campaign = structuredClone(snapshot.campaign);
      if (state?.player && snapshot.player) {
        state.player.xp = snapshot.player.xp;
        state.player.gold = snapshot.player.gold;
        state.player.rep = structuredClone(snapshot.player.rep);
      }
      selectedApproach = null;
      persistCampaign();
      b?.render?.();
      b?.persist?.();
      render();
      return;
    }
    if (event.target.closest("#campaignContinue")) {
      delete campaign.lastOutcome;
      delete campaign.lastOutcomeMission;
      delete campaign.undoSnapshot;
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
  window.ALTERION_CAMPAIGN_UI = { version: "3.3.0", boot, getCampaign: () => campaign, refresh: render };
  const pendingBoot = window.ALTERION_PENDING_CAMPAIGN_BOOT;
  if (pendingBoot) {
    delete window.ALTERION_PENDING_CAMPAIGN_BOOT;
    boot(!!pendingBoot.isNew);
  }
})();
