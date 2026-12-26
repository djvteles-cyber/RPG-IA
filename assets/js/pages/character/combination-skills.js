/* ALTERION — Habilidades exclusivas por combinação de raça e classe.
 * Cada entrada é escrita para a combinação exata. Não há fallback genérico:
 * combinações sem catálogo retornam uma lista vazia até receberem conteúdo próprio.
 */
(() => {
  const combinations = {
    "Descendente do Rei Demônio|Invocador": {
      race: "Descendente do Rei Demônio",
      class: "Invocador",
      identity: "Herdeiro de uma corte infernal extinta que convoca criaturas ligadas ao antigo trono.",
      resource: "energia",
      abilities: [
        {
          id: "dkr_inv_01",
          name: "Selo do Vassalo Carmesim",
          unlockLevel: 1,
          category: "Vínculo",
          cost: 8,
          cooldown: 2,
          target: "self",
          description: "Marca o chão com o brasão da linhagem. O próximo demônio convocado recebe proteção inicial e permanece por mais uma rodada.",
          effect: { type: "summon_modifier", shield: 12, durationBonus: 1, appliesTo: "next_summon" },
          lore: "O selo não obriga a criatura a obedecer; ele reconhece o sangue que ainda carrega o título."
        },
        {
          id: "dkr_inv_02",
          name: "Cão de Cinzas de Vhar",
          unlockLevel: 3,
          category: "Invocação",
          cost: 14,
          cooldown: 3,
          target: "enemy",
          summon: { id: "vhar_ashhound", name: "Cão de Cinzas de Vhar", hp: 42, attack: 9, duration: 3, role: "caçador" },
          description: "Invoca um cão infernal coberto por cinzas frias. Ele persegue o alvo marcado e ataca novamente quando o inimigo tenta se fortalecer.",
          effect: { type: "summon", summonId: "vhar_ashhound", bonusVsBuffed: 5 },
          lore: "Os cães de Vhar farejavam magia ativa nos corredores do palácio destruído."
        },
        {
          id: "dkr_inv_03",
          name: "Correntes do Trono Oco",
          unlockLevel: 5,
          category: "Controle",
          cost: 16,
          cooldown: 4,
          target: "enemy",
          description: "Abre fendas sob o alvo e prende seus movimentos com correntes marcadas pelo brasão do antigo rei. Criaturas muito maiores resistem parcialmente.",
          effect: { type: "bind", damage: 11, skipActionChance: 0.65, duration: 1, reducedAgainstBoss: true },
          lore: "As correntes foram forjadas para manter os próprios generais do Rei Demônio diante do trono."
        },
        {
          id: "dkr_inv_04",
          name: "Mordomo de Ossos Negros",
          unlockLevel: 8,
          category: "Invocação",
          cost: 20,
          cooldown: 5,
          target: "self",
          summon: { id: "blackbone_steward", name: "Mordomo de Ossos Negros", hp: 58, attack: 5, duration: 4, role: "protetor" },
          description: "Convoca um antigo servidor da corte. Ele intercepta parte do primeiro golpe recebido e recupera uma pequena quantidade de energia quando desaparece.",
          effect: { type: "summon_guardian", summonId: "blackbone_steward", intercept: 0.3, energyOnDismiss: 5 },
          lore: "Mesmo depois da queda da corte, o mordomo continua cumprindo a última ordem que recebeu."
        },
        {
          id: "dkr_inv_05",
          name: "Imposto de Sangue Infernal",
          unlockLevel: 12,
          category: "Pacto",
          cost: 0,
          cooldown: 5,
          target: "self",
          description: "Consome parte da vitalidade do invocador para reduzir o custo da próxima invocação e fortalecer sua criatura. Não pode ser usada se isso deixar o personagem em estado crítico.",
          effect: { type: "blood_pact", hpCost: 10, nextSummonCostReduction: 12, summonAttackBonus: 6, duration: 2, minimumHp: 20 },
          lore: "A linhagem paga seus pactos com a própria força, não com promessas vazias."
        },
        {
          id: "dkr_inv_06",
          name: "Arauto dos Sete Chifres",
          unlockLevel: 16,
          category: "Invocação",
          cost: 28,
          cooldown: 6,
          target: "all_enemies",
          summon: { id: "seven_horn_herald", name: "Arauto dos Sete Chifres", hp: 76, attack: 13, duration: 2, role: "disruptor" },
          description: "Traz um arauto colossal por duas rodadas. Sua chegada abala a formação inimiga e enfraquece a defesa de todos os adversários.",
          effect: { type: "summon_and_weaken", summonId: "seven_horn_herald", defenseDown: 3, damage: 8 },
          lore: "O arauto anuncia o retorno de uma autoridade que talvez já não exista."
        },
        {
          id: "dkr_inv_07",
          name: "Cortejo dos Sem-Nome",
          unlockLevel: 20,
          category: "Invocação múltipla",
          cost: 34,
          cooldown: 7,
          target: "all_enemies",
          summon: { id: "nameless_court", name: "Cortejo dos Sem-Nome", count: 3, hpEach: 22, attackEach: 6, duration: 2, role: "flanqueadores" },
          description: "Convoca três servos menores da antiga corte. Eles cercam alvos diferentes; se concentrarem o mesmo alvo, o terceiro golpe causa dano adicional.",
          effect: { type: "summon_pack", summonId: "nameless_court", focusBonus: 8 },
          lore: "Seus nomes foram apagados dos registros para que nenhum herdeiro pudesse reivindicar seus serviços."
        },
        {
          id: "dkr_inv_08",
          name: "Mandato: Ajoelhem-se",
          unlockLevel: 25,
          category: "Domínio",
          cost: 32,
          cooldown: 6,
          target: "all_enemies",
          description: "A presença da linhagem atravessa o campo. Inimigos comuns hesitam e perdem força; criaturas de vontade excepcional recebem apenas parte do efeito.",
          effect: { type: "royal_command", damage: 10, attackDown: 4, duration: 2, reducedAgainstBoss: true },
          lore: "Por um instante, o campo de batalha lembra a sala do trono."
        },
        {
          id: "dkr_inv_09",
          name: "Devorador de Juramentos",
          unlockLevel: 30,
          category: "Invocação",
          cost: 42,
          cooldown: 8,
          target: "enemy",
          summon: { id: "oath_eater", name: "Devorador de Juramentos", hp: 88, attack: 17, duration: 3, role: "anti-guard" },
          description: "Invoca uma criatura que se alimenta de proteções mágicas. Ela causa pouco dano contra alvos desprotegidos, mas rompe barreiras e escudos antes de atacar.",
          effect: { type: "summon_counter_defense", summonId: "oath_eater", barrierDamage: 30, bonusVsShield: 12 },
          lore: "O Devorador foi criado para caçar os cavaleiros que juraram derrubar o Rei Demônio."
        },
        {
          id: "dkr_inv_10",
          name: "Regência do Trono Partido",
          unlockLevel: 40,
          category: "Suprema",
          cost: 70,
          cooldown: 12,
          target: "all_enemies",
          summon: { id: "broken_throne_avatar", name: "Avatar do Trono Partido", hp: 160, attack: 24, duration: 3, role: "supreme" },
          description: "Manifesta por três rodadas o avatar incompleto do antigo trono. A criatura ataca todos os inimigos ao surgir e fortalece as demais invocações ativas. Ao terminar, o invocador fica exausto por uma rodada.",
          effect: { type: "supreme_summon", summonId: "broken_throne_avatar", entryDamage: 22, empowerOtherSummons: 0.2, exhaustion: 1 },
          lore: "Não é o Rei Demônio que retorna. É apenas o peso de seu trono, lembrando ao mundo quem já governou."
        }
      ]
    }
  };

  function normalize(value) {
    return String(value || "").trim().normalize("NFC");
  }

  function getCombinationSkills(race, characterClass) {
    const key = normalize(race) + "|" + normalize(characterClass);
    const entry = combinations[key];
    return entry ? entry.abilities.map(skill => ({ ...skill, summon: skill.summon ? { ...skill.summon } : undefined, effect: { ...skill.effect } })) : [];
  }

  function getCombinationProfile(race, characterClass) {
    const key = normalize(race) + "|" + normalize(characterClass);
    const entry = combinations[key];
    return entry ? { race: entry.race, class: entry.class, identity: entry.identity, resource: entry.resource, abilities: getCombinationSkills(race, characterClass) } : null;
  }

  window.ALTERION_COMBINATION_SKILLS = Object.freeze({
    version: "1.0.0",
    getCombinationSkills,
    getCombinationProfile,
    list: () => Object.keys(combinations)
  });

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
  }
  function renderSkillBook() {
    const gameState = typeof state !== "undefined" ? state : window.state;
    const mount = document.getElementById("attributes");
    if (!gameState?.player || !mount) return;
    const profile = getCombinationProfile(gameState.player.race, gameState.player.role);
    let card = document.getElementById("combinationSkillBook");
    if (!profile) {
      card?.remove();
      return;
    }
    if (!card) {
      card = document.createElement("section");
      card.id = "combinationSkillBook";
      card.className = "origin-card";
      mount.appendChild(card);
    }
    const level = Number(gameState.player.level || 1);
    const unlocked = profile.abilities.filter(skill => level >= skill.unlockLevel).length;
    card.innerHTML = '<b>Habilidades da combinação · ' + escapeHtml(profile.race) + ' + ' + escapeHtml(profile.class) + '</b>' +
      '<p>' + escapeHtml(profile.identity) + '</p>' +
      '<p><b>' + unlocked + '/' + profile.abilities.length + ' habilidades liberadas</b> · As demais aparecem conforme seu nível aumenta.</p>' +
      profile.abilities.map(skill => {
        const isUnlocked = level >= skill.unlockLevel;
        return '<article class="combination-skill-entry" style="padding:10px 0;border-top:1px solid rgba(180,190,210,.16)">' +
          '<b>' + escapeHtml(skill.name) + '</b> <span class="muted">· ' + (isUnlocked ? 'Liberada' : 'Nível ' + skill.unlockLevel) + '</span>' +
          '<div class="tiny muted">' + escapeHtml(skill.category) + ' · Custo: ' + skill.cost + ' energia · Recarga: ' + skill.cooldown + ' rodadas</div>' +
          '<p>' + escapeHtml(skill.description) + '</p>' +
          (skill.summon ? '<div class="tiny muted">Invocação: ' + escapeHtml(skill.summon.name) + (skill.summon.count ? ' (' + skill.summon.count + ')' : '') + ' · duração: ' + skill.summon.duration + ' rodadas</div>' : '') +
          '</article>';
      }).join("");
  }
  const previousRender = window.render;
  if (typeof previousRender === "function") {
    window.render = function(...args) {
      const result = previousRender.apply(this, args);
      renderSkillBook();
      return result;
    };
  }
  document.addEventListener("DOMContentLoaded", renderSkillBook);

})();
