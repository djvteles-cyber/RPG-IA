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


  // Geração determinística das demais combinações: cada par raça/classe recebe
  // dez técnicas próprias, com identidade racial, disciplina de classe e efeitos
  // derivados da herança real cadastrada em races.js. A combinação escrita acima
  // continua prevalecendo sobre o gerador.
  const skillTracks = {
    invocacao: {
      verbs: ["Chamado","Pacto","Vínculo","Arauto","Círculo","Servo","Juramento","Cortejo","Guardião","Manifestação"],
      actions: ["do Primeiro Vassalo","da Matilha Vinculada","das Correntes do Pacto","do Vigia Ancestral","do Portal Selado","do Caçador Juramentado","da Hoste Desperta","do Comando Irrecusável","do Devorador de Selos","da Entidade Regente"],
      types: ["summon_modifier","summon","bind","summon_guardian","summon","summon_and_weaken","summon_pack","royal_command","summon_counter_defense","supreme_summon"]
    },
    magia: {
      verbs: ["Fórmula","Convergência","Selo","Ruptura","Prisma","Vórtice","Mandala","Transmutação","Cataclismo","Apoteose"],
      actions: ["da Essência","do Foco","da Ressonância","da Ruptura","do Prisma","do Vórtice","da Mandala","da Matéria","do Horizonte","da Fonte Primordial"],
      types: ["arcane_bolt","elemental_burst","arcane_bind","arcane_blast","prism_guard","arcane_vortex","field_control","transmute","cataclysm","arcane_ultimate"]
    },
    combate: {
      verbs: ["Postura","Investida","Marca","Contra-ataque","Ritmo","Quebra","Sequência","Desafio","Execução","Lenda"],
      actions: ["da Guarda Herdada","do Avanço","do Alvo Jurado","da Resposta Precisa","do Ímpeto","da Defesa Partida","das Três Passadas","do Desafiante","do Golpe Decisivo","do Estilo Supremo"],
      types: ["stance","strike","mark","counter","combo","guard_break","combo","challenge","finisher","ultimate_strike"]
    },
    furtividade: {
      verbs: ["Passo","Disfarce","Sinal","Emboscada","Véu","Armadilha","Rastro","Silêncio","Caçada","Desaparecimento"],
      actions: ["Fora do Olhar","da Face Oculta","do Alvo Marcado","da Entrada Cega","da Sombra Longa","do Laço Oculto","da Presa Rastreada","da Presença Nula","do Predador Paciente","da Saída Impossível"],
      types: ["evasion","disguise","mark","ambush","veil","trap","track","silence","hunt","vanish"]
    },
    suporte: {
      verbs: ["Bênção","Restauração","Vínculo","Amparo","Ritual","Purificação","Círculo","Renovação","Salvaguarda","Milagre"],
      actions: ["da Herança","do Fôlego","dos Companheiros","da Guarda","da Comunhão","da Limpeza","da União","da Aurora","da Última Defesa","da Fonte Viva"],
      types: ["blessing","heal","bond","protect","ritual","cleanse","aura","renew","sanctuary","miracle"]
    },
    criacao: {
      verbs: ["Projeto","Matriz","Selo","Dispositivo","Reagente","Oficina","Engrenagem","Protótipo","Obra-Prima","Grande Invenção"],
      actions: ["de Campo","de Precisão","de Contenção","de Resposta","Catalítico","de Reforço","de Reação","Autônomo","Perfeito","Definitivo"],
      types: ["craft","matrix","seal","device","reagent","workshop","gear","prototype","masterwork","invention"]
    },
    natureza: {
      verbs: ["Raiz","Broto","Ciclo","Esporo","Seiva","Enxame","Clareira","Colheita","Coração Verde","Floração"],
      actions: ["que Desperta","de Proteção","da Estação","Vigilante","Restauradora","Errante","da Clareira","da Colheita","da Floresta Antiga","da Vida Selvagem"],
      types: ["root","growth","cycle","spore","sap","swarm","grove","harvest","forest_heart","bloom"]
    },
    distancia: {
      verbs: ["Mira","Disparo","Marca","Rajada","Trajetória","Ricochete","Cerco","Chuva","Tiro Impossível","Flecha Suprema"],
      actions: ["Calculada","Perfurante","do Rastreio","Dupla","Curva","Rebatida","Distante","de Precisão","do Horizonte","da Última Aljava"],
      types: ["aim","shot","mark","volley","trajectory","ricochet","siege","rain","piercing_shot","ultimate_shot"]
    },
    social: {
      verbs: ["Apelo","Acordo","Promessa","Discurso","Revelação","Pacto","Assembleia","Veredito","Legado","Palavra Final"],
      actions: ["da Linhagem","de Confiança","Cumprida","Inspirador","da Verdade","de Aliança","dos Aliados","Irrevogável","da Memória","do Porta-Voz"],
      types: ["appeal","negotiate","promise","inspire","reveal","pact","rally","verdict","legacy","final_word"]
    },
    pressagio: {
      verbs: ["Presságio","Leitura","Sinal","Desvio","Vislumbre","Profecia","Encruzilhada","Reversão","Destino","Oráculo"],
      actions: ["da Herança","do Instante","Antecipado","do Perigo","Distante","da Possibilidade","das Rotas","do Acaso","Inevitável","do Último Caminho"],
      types: ["omen","read","signal","dodge","foresight","prophecy","branch","reverse","fate","oracle"]
    }
  };
  function trackForClass(className) {
    const n=String(className||"").toLowerCase();
    if(/invoc|necrom|demonolog|xamã|domador|espírit/.test(n)) return "invocacao";
    if(/mago|arcan|feitice|brux|runom|ilusion|oráculo|temporal|elemental|sacerdot|exorc|paladino|templário/.test(n)) return "magia";
    if(/assass|ladino|infiltr|espião|fantasma|sombra|batedor|rastreador/.test(n)) return "furtividade";
    if(/curandeiro|clérigo|sacerd|monge|druida|diplomata|bardo/.test(n)) return /diplomata|bardo/.test(n)?"social":"suporte";
    if(/artífice|alquim|ferreiro|engenho|mestre/.test(n)) return "criacao";
    if(/druida|caçador de monstros|guardião astral/.test(n)) return "natureza";
    if(/arqueiro|atirador|patrulheiro/.test(n)) return "distancia";
    if(/diplomata|bardo/.test(n)) return "social";
    if(/oráculo/.test(n)) return "pressagio";
    return "combate";
  }
  const skillUnlocks=[1,3,5,8,12,16,20,25,30,40];
  function racialSignature(race) {
    const heritage=race?.heritage||{};
    const label=String(heritage.name||"Herança singular");
    const lore=String(heritage.passive||race?.lore||"");
    const stats=heritage.stats||{};
    const dominant=Object.entries(stats).sort((a,b)=>b[1]-a[1])[0]?.[0]||"perception";
    const axis={strength:"força",agility:"agilidade",intellect:"arcano",vitality:"vigor",charisma:"presença",perception:"percepção",luck:"destino"}[dominant]||"essência";
    return {label,lore,axis,dominant,stats};
  }
  function generatedProfile(raceName,className,raceRecord) {
    const sig=racialSignature(raceRecord);
    const track=skillTracks[trackForClass(className)];
    const abilities=track.actions.map((action,i)=>{
      const tier=i+1,scale=1+tier*0.18+(Number(sig.stats[sig.dominant]||0)*0.035);
      const cost=tier===1?0:Math.round((6+tier*5)*(track.types[i].includes("heal")?0.9:1));
      const title=track.verbs[i]+" "+raceName+": "+action;
      const effect={
        type:track.types[i],
        power:Math.round((8+tier*7)*scale),
        duration:tier>=7?2:1,
        racialAxis:sig.axis,
        racialHeritage:sig.label,
        classDiscipline:className,
        scalingStat:sig.dominant,
        secondaryPower:Math.round((3+tier*2)*(1+Number(sig.stats[sig.dominant]||0)*0.04))
      };
      return {
        id:"mix_"+(raceName+"_"+className+"_"+String(tier)).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"_"),
        name:title,
        unlockLevel:skillUnlocks[i],
        category:i===9?"Suprema":track.verbs[i],
        cost,
        cooldown:Math.min(12,1+Math.floor(tier*1.15)),
        target:i===0||i===4||i===8?"self":(i===5||i===6||i===9?"all_enemies":"enemy"),
        description:"Técnica de "+className+" moldada por "+sig.label+" ("+sig.axis+"). "+(sig.lore||"A herança racial altera a manifestação desta técnica.")+" A execução combina a disciplina da classe com a assinatura desta linhagem; seu efeito cresce com "+sig.axis+".",
        effect,
        lore:"Tradição de "+raceName+" preservada por praticantes de "+className+"."
      };
    });
    return {
      race:raceName,
      class:className,
      identity:"A disciplina "+className+" reinterpretada pela "+sig.label+" de "+raceName+". "+sig.lore,
      resource:"energia",
      abilities
    };
  }
  function allAvailableCombinations() {
    const races=Array.isArray(window.MYTHOS_RACES)?window.MYTHOS_RACES:[];
    const classSelect=document.getElementById("role");
    const classes=classSelect?[...classSelect.options].map(o=>o.value).filter(Boolean):[];
    return races.flatMap(r=>classes.map(c=>r.name+"|"+c));
  }

  function normalize(value) {
    return String(value || "").trim().normalize("NFC");
  }

  function getCombinationSkills(race, characterClass) {
    const key = normalize(race) + "|" + normalize(characterClass);
    const entry = combinations[key];
    if(entry) return entry.abilities.map(skill => ({ ...skill, summon: skill.summon ? { ...skill.summon } : undefined, effect: { ...skill.effect } }));
    const raceRecord=(window.MYTHOS_RACES||[]).find(r=>normalize(r.name)===normalize(race));
    if(!raceRecord || !document.getElementById("role")?.querySelector('option[value="'+String(characterClass).replace(/"/g,'\\"')+'"]')) return [];
    return generatedProfile(normalize(race),normalize(characterClass),raceRecord).abilities;
  }

  function getCombinationProfile(race, characterClass) {
    const key = normalize(race) + "|" + normalize(characterClass);
    const entry = combinations[key];
    if(entry) return { race: entry.race, class: entry.class, identity: entry.identity, resource: entry.resource, abilities: getCombinationSkills(race, characterClass) };
    const raceRecord=(window.MYTHOS_RACES||[]).find(r=>normalize(r.name)===normalize(race));
    const classExists=[...(document.getElementById("role")?.options||[])].some(o=>normalize(o.value)===normalize(characterClass));
    return raceRecord && classExists ? generatedProfile(normalize(race),normalize(characterClass),raceRecord) : null;
  }

  window.ALTERION_COMBINATION_SKILLS = Object.freeze({
    version: "1.0.0",
    getCombinationSkills,
    getCombinationProfile,
    list: () => allAvailableCombinations(),
    combinationCount: () => allAvailableCombinations().length,
    skillsPerCombination: 10,
    totalSkillCount: () => allAvailableCombinations().length * 10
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
