const fs = require("node:fs");
const readme = fs.readFileSync("README.md", "utf8");
const vm = require("node:vm");
const html = fs.readFileSync("index.html", "utf8");
const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)];
if (scripts.length < 5) throw new Error("Expected the base game and four expansion scripts.");
for (const [i, match] of scripts.entries()) new vm.Script(match[1], { filename: "index.html script " + (i + 1) });
const required = [
  "Descendente do Rei Demônio",
  "Sangue do Rei Demônio",
  "racialRandomStats",
  "+10 Beleza (representada por Charme)",
  "Draconato Carmesim",
  "Anjo do Abismo",
  "ALTERION_SPECIALTIES",
  "specialtyBonusesApplied",
  "Especialidade",
  "Mira precisa",
  "originTemplates",
  "Charme",
  "pulseEvents",
  "raceNames.length!==251",
  "creation-shell",
  "raceSearch",
  "needCost",
  "talkResult===\"Essa pessoa não está aqui.\"",
  "equipar",
  "s.player.stats.luck??=5;",
  "Explorador",
  "Aventureiro",
  "Social",
  "Comerciante",
  "Sobrevivente",
  "Inspetor independente",
  "const playerSnapshot=JSON.stringify(state);",
  "const sim=M.load(JSON.stringify(state));",
  "JSON.stringify(state)===playerSnapshot",
  "As cinco simulações não alteraram o salvamento principal.",
  "Contratos dinâmicos",
  "Bestiário",
  "Conquistas",
  "contractPool",
  "archetypeBonusesApplied",
  "archetypePassive",
  "Postura firme",
  "Lâmina precisa",
  "Foco arcano",
  "Olho atento",
  "Repouso restaurador",
  "Vínculo espiritual",
  "Negociante técnico",
  "Sintonia natural",
  "Boa conversa",
  "Instinto predador",
  "archetypeInfo",
  "Fome e sede",
  "Montar acampamento",
  "needsBoard",
  "Água potável",
  "survival-v1",
  "migrateSurvival",
  "narratorChoiceBoard",
  "resolveNarratorChoice",
  "Patentes das facções",
  "factionRankBoard",
  "guildDiscount",
  "watchBonus",
  "crownBonus",
  "MYTHOS_LEXICON_500K",
  "DB_VERSION = 2",
  "CAPACITY = 2000000",
  "VOLUME_CAPACITY = 1000000",
  "volumeLastSeen",
  "countByStatus",
  "lookupMeaning",
  "learnFromAction",
  "MYTHOS_LEXICON_CONTEXT",
  "Dicionário Aberto",
  "Wikcionário"
];
for (const feature of required) if (!html.includes(feature)) throw new Error("Missing feature: " + feature);
if (!html.includes('const VERSION="1.5.0";')) throw new Error("ALTERION version must be 1.5.0.");
if (!html.includes('mythos.save.v13') || !html.includes('localStorage.getItem("mythos.save.v12")')) throw new Error("Version 1.2 save migration is missing.");
if (!html.includes('ALTERION V1.5.0')) throw new Error("Visible version label is missing.");
if (!html.includes("251 raças jogáveis") || !html.includes("filtrar as 251 raças")) throw new Error("Visible race count must match the 251-entry catalog.");
if (!html.includes('<label for="role">Especialidade</label>')) throw new Error("The character creator must call the archetype selector Especialidade.");
if (!html.includes('" · Especialidade: "+p.role+" · "')) throw new Error("Character profile must show the chosen specialty exactly once.");
if (!html.includes('entries.length>10000') || !html.includes('slice(-10000)')) throw new Error("Long-term dialogue memory limit is missing.");
if (!html.includes('recentMaraHook') || !html.includes('"proucurar":"procurar"')) throw new Error("Contextual quest and typo-tolerant commands are missing.");

const archetypeMatch = html.match(/const archetypes=\{([\s\S]*?)\n  \};/);
if (!archetypeMatch) throw new Error("Missing archetype profiles.");
const archetypeNames = [...archetypeMatch[1].matchAll(/^    "([^"]+)":\{/gm)].map(x => x[1]);
if (archetypeNames.length !== 80 || new Set(archetypeNames).size !== 80) throw new Error("Expected exactly eighty unique archetypes.");
if (!html.includes("function emblemMarkup(name,kind)")) throw new Error("Unique race/class emblem generator is missing.");
if (!html.includes('emblemMarkup(r.name,"race")') || !html.includes('emblemMarkup(roleSelect.value,"class")')) throw new Error("Race and class selection previews must display their emblems.");
if (!html.includes('emblemMarkup(p.race,"race")+emblemMarkup(p.role,"class")')) throw new Error("Character profile must display both identity emblems.");
if (!html.includes('roleSelect.innerHTML=Object.keys(archetypes)')) throw new Error("Class selector must load the complete class catalog.");
const roleSelectorDeclaration = html.indexOf('const roleSelect=document.getElementById("role");');
const roleSelectorPopulation = html.indexOf('roleSelect.innerHTML=Object.keys(archetypes)');
if (roleSelectorDeclaration < 0 || roleSelectorPopulation < roleSelectorDeclaration) throw new Error("Archetype selector must be initialized before its options are populated.");
const raceSelectorDeclaration = html.indexOf('const raceSelect=document.getElementById("race");');
const raceSelectorPopulation = html.indexOf("  fillRaces();");
if (raceSelectorDeclaration < 0 || raceSelectorPopulation < raceSelectorDeclaration) throw new Error("Race selector must be initialized before its options are populated.");
if (!html.includes('"Guardião Astral":{stats:') || !html.includes('s.player.role!=="Guardião Astral"') || !html.includes("Égide astral")) throw new Error("The 80th class must have a wired, testable passive.");
if (!html.includes('roleSelect.addEventListener("change",updateArchetype)')) throw new Error("Archetype selection preview is missing.");
const raceMatch = html.match(/const raceNames = \[([\s\S]*?)\];/);
if (!raceMatch) throw new Error("Missing race catalog.");
const raceNames = vm.runInNewContext("[" + raceMatch[1] + "]");
const raceCount = raceNames.length;
if (raceCount !== 251) throw new Error("Expected exactly 251 playable races, found " + raceCount + ".");
const raceSelectMarkup = html.match(/<select id="race">([\s\S]*?)<\/select>/)?.[1] || "";
const fallbackRaceOptions = [...raceSelectMarkup.matchAll(/<option value=/g)].length;
if (fallbackRaceOptions !== 251) throw new Error("Race selector must contain 251 fallback options before JavaScript runs.");
const roleSelectMarkup = html.match(/<select id="role">([\s\S]*?)<\/select>/)?.[1] || "";
const fallbackRoleOptions = [...roleSelectMarkup.matchAll(/<option value=/g)].length;
if (fallbackRoleOptions !== 80) throw new Error("Archetype selector must contain 80 fallback options before JavaScript runs.");
if (new Set(raceNames).size !== 251) throw new Error("Race names must be unique.");
if (!html.includes("const code=i+1;") || !html.includes("const racialStats=")) throw new Error("Unique racial stat inheritance is missing.");
if (html.includes('previousAct(s,"status")')) throw new Error("Fake status action still advances the narrator.");
if (!html.includes('"proucurar":"procurar"') || !html.includes('const routeSearch=includesAny') || !html.includes('progress(s,"route","clue")')) throw new Error("Natural language route investigation handling is missing.");
// The browser game must resolve its story locally, without paid AI endpoints.
if (html.includes("NARRATOR_URL") || html.includes("fetch(NARRATOR_URL")) throw new Error("External AI narrator is still wired into the game.");
if (!html.includes("function localStory(text,game,outcome)")) throw new Error("Authored local story resolver is missing.");
if (!html.includes("function action(text)")) throw new Error("Player action handler is missing.");
if (!html.includes("A história, os diálogos e os acontecimentos são definidos pelo próprio jogo.")) throw new Error("The interface must identify the authored story system.");
if (!html.includes('const VERSION="1.5.0";')) throw new Error("ALTERION version must be 1.5.0.");
if (html.includes("mythos-groq-narrator.djvteles.workers.dev")) throw new Error("Old paid narrator endpoint remains in the page.");
if(!readme.includes("1.000 missões") || !readme.includes("9.000")) throw new Error("README must describe the 1,000-mission campaign and 9,000 branch endings.");
console.log("ALTERION validation passed: " + scripts.length + " scripts parsed; 251 races, eighty archetypes, save migration and local authored story resolver found.");
console.log("Validation scope: syntax and static feature checks; browser gameplay still requires manual playtesting.");

// Validate the complete, deterministic, locally authored ALTERION campaign.
(async()=>{
  const campaignModule=await import("../alterion-campaign.mjs");
  const first=campaignModule.createCampaign("validation-seed-one");
  const second=campaignModule.createCampaign("validation-seed-two");
  if(first.missionOrder.length!==1000)throw new Error("ALTERION campaign must contain exactly 1,000 mission identifiers.");
  if(Object.keys(first.missions).length!==0)throw new Error("Campaign missions must be generated lazily.");
  const missions=first.missionOrder.map(id=>campaignModule.getMission(first,id));
  if(campaignModule.CHAPTERS.length!==10)throw new Error("ALTERION campaign must contain ten chapters.");
  if(new Set(missions.map(m=>m.id)).size!==1000)throw new Error("Campaign mission IDs must be unique.");
  if(first.missionOrder.join("|")===second.missionOrder.join("|"))throw new Error("New saves must produce different mission sequences.");
  if(first.seed===second.seed||first.missionOrder.join("|")===second.missionOrder.join("|"))throw new Error("New saves must have independent campaign seeds and mission sequences.");
  for(const mission of missions){
    const choices=mission.firstDecision.choices;
    if(choices.length!==3)throw new Error("Every mission must offer exactly three first choices: "+mission.id);
    const outcomes=choices.flatMap(choice=>choice.followups);
    if(choices.some(choice=>choice.followups.length!==3))throw new Error("Every first choice must open exactly three follow-up choices: "+mission.id);
    if(outcomes.length!==9||new Set(outcomes.map(x=>x.outcome.id)).size!==9)throw new Error("Every mission must have nine distinct outcomes: "+mission.id);
    if(outcomes.some(x=>!x.outcome.text||x.outcome.text.includes("undefined")||!x.outcome.ending?.id||!x.outcome.ending?.title||!x.outcome.ending?.text))throw new Error("Every branch needs its own complete final: "+mission.id);
    if(new Set(outcomes.map(x=>x.outcome.ending.id)).size!==9)throw new Error("Every mission must lead to nine unique branch finals: "+mission.id);
  }
  const mission=campaignModule.getMission(first);
  const choice=mission.firstDecision.choices[0];
  const follow=choice.followups[0];
  const result=campaignModule.resolveChoice(first,mission.id,choice.id,follow.id);
  if(result.completed!==1||first.completed[0]!==mission.id||!first.decisions[mission.id])throw new Error("Campaign choices must persist in the save state.");
  if(!result.nextMission)throw new Error("The campaign must advance after a resolved mission.");
  console.log("ALTERION campaign passed: 1,000 missions, 10 chapters, 9,000 unique branch finals, seeded save variation and persistent consequences.");
})().catch(error=>{console.error(error);process.exitCode=1;});


(async()=>{
  const exploration=await import("../alterion-exploration.mjs");
  const {LOCATIONS,EQUIPMENT,COUNTS,ensureProgress,totalEquipmentStats,equip,unequip,explore,startEncounter,resolveEncounter,retreatEncounter,getCounts}=exploration;
  if(LOCATIONS.length!==650||COUNTS.total!==650)throw new Error("Exploration must contain exactly 650 optional locations.");
  const expected={mysterious:50,caves:100,dungeons:200,ruins:300};
  for(const [kind,count] of Object.entries(expected)){
    const group=LOCATIONS.filter(x=>x.kind===kind);
    if(group.length!==count)throw new Error("Incorrect location count for "+kind);
    if(new Set(group.map(x=>x.name)).size!==count)throw new Error("Location names must be unique for "+kind);
  }
  if(new Set(LOCATIONS.map(x=>x.creature.name)).size!==650)throw new Error("Every optional location must have its own creature.");
  if(new Set(LOCATIONS.map(x=>x.reward.id)).size!==650)throw new Error("Every location must have its own reward.");
  if(!LOCATIONS.some(x=>x.reward.stats.attack>0)||!LOCATIONS.some(x=>x.reward.stats.defense>0))throw new Error("Weapons must add attack and armor must add defense.");
  const player={stats:{strength:5,agility:5,intellect:5,vitality:5,charisma:5,perception:5},inventory:[],gold:0};
  ensureProgress(player);
  const first=LOCATIONS[0],result=explore(player,first.id);
  if(!result.ok||player.inventory.length!==1)throw new Error("Exploration must grant its unique equipment reward.");
  const itemId=first.reward.id;
  if(!equip(player,itemId).ok)throw new Error("A discovered equipment reward must be equippable.");
  const bonuses=totalEquipmentStats(player);
  if(!Object.values(bonuses).some(x=>x>0))throw new Error("Equipped gear must contribute attribute bonuses.");
  if(!unequip(player,first.reward.slot).ok)throw new Error("Equipment must be removable.");
  const nextSite=LOCATIONS[1],started=startEncounter(player,nextSite.id);
  if(!started.ok||player.exploration.activeSite!==nextSite.id)throw new Error("A location must begin a creature encounter.");
  let battle={won:false};
  for(let turn=0;turn<30&&!battle.won;turn++)battle=resolveEncounter(player,"attack");
  if(!battle.won||!player.exploration.completed.includes(nextSite.id))throw new Error("Defeating a unique creature must complete the location and grant its reward.");
  const thirdSite=LOCATIONS[2];
  if(!startEncounter(player,thirdSite.id).ok||!retreatEncounter(player).ok)throw new Error("Exploration encounters must support retreating without losing the location.");

  const counts=getCounts(player);
  if(counts.completed!==2||counts.remaining!==648)throw new Error("Exploration progress must persist and count correctly.");
  console.log("ALTERION exploration passed: 50 mysterious places, 100 caves, 200 dungeons, 300 ruins, 650 unique creatures and rewards; equipment and attribute totals verified.");
})().catch(error=>{console.error(error);process.exitCode=1;});
