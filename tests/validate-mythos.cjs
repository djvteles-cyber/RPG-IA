const fs = require("node:fs");
const vm = require("node:vm");
const html = fs.readFileSync("index.html", "utf8");
const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)];
if (scripts.length < 5) throw new Error("Expected the base game and four expansion scripts.");
for (const [i, match] of scripts.entries()) new vm.Script(match[1], { filename: "index.html script " + (i + 1) });
const required = [
  "Descendente do Rei Demônio", "Sangue do Rei Demônio", "racialRandomStats", "+10 Beleza (representada por Charme)",
  "Draconato Carmesim",
  "Anjo do Abismo",
  "ALTERION_SPECIALTIES",
  "specialtyBonusesApplied",
  "Especialidade",
  "Mira precisa",
  "originTemplates", "Charme", "pulseEvents", "ALTERION_RACES", "raceNames.length!==251", "ALTERION_DIFFICULTIES", "ALTERION_INTERACTION_ENGINE_FIX", "creation-shell", "raceSearch", "needCost", "talkResult===\"Essa pessoa não está aqui.\"", "equipar", "s.player.stats.luck??=5;",
  "Explorador", "Aventureiro", "Social", "Comerciante",
  "Sobrevivente", "Inspetor independente", "ALTERION_AGENT_REPORT",
  "const playerSnapshot=JSON.stringify(state);", "const sim=M.load(JSON.stringify(state));", "JSON.stringify(state)===playerSnapshot", "As cinco simulações não alteraram o salvamento principal.",
  "Contratos dinâmicos", "Bestiário", "Conquistas", "contractPool",
  "ALTERION_ARCHETYPES", "archetypeBonusesApplied", "archetypePassive",
  "Postura firme", "Lâmina precisa", "Foco arcano", "Olho atento",
  "Repouso restaurador", "Vínculo espiritual", "Negociante técnico",
  "Sintonia natural", "Boa conversa", "Instinto predador", "archetypeInfo",

  "Fome e sede", "Montar acampamento", "needsBoard", "Água potável", "survival-v1", "migrateSurvival", "narratorChoiceBoard", "resolveNarratorChoice", "Patentes das facções", "factionRankBoard", "guildDiscount", "watchBonus", "crownBonus",
  "ALTERION_LEXICON_500K", "DB_VERSION = 2", "CAPACITY = 2000000", "VOLUME_CAPACITY = 1000000", "volumeLastSeen", "countByStatus", "operation: \"define\"", "lookupMeaning", "learnFromAction", "ALTERION_LEXICON_CONTEXT", "Definição original · ALTERION IA", "Dicionário Aberto", "Wikcionário"
];
for (const feature of required) if (!html.includes(feature)) throw new Error("Missing feature: " + feature);
if (!html.includes('const VERSION="1.3.2";')) throw new Error("ALTERION version must be 1.3.2.");
if (!html.includes('alterion.save.v13') || !html.includes('localStorage.getItem("alterion.save.v12")')) throw new Error("Version 1.2 save migration is missing.");
if (!html.includes('ALTERION V1.3.2')) throw new Error("Visible version label is missing.");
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
// Exercise the real narrative parser for the Mara quest, including the typo shown in the player report.
const engineScript = scripts.map(x => x[1]).find(code => code.includes("ALTERION interactive intent engine"));
if (!engineScript) throw new Error("Interactive intent engine script is missing.");
const mockM = {
  act() {},
  DATA: { regions: { nym: { name: "Floresta de Nym" } }, quests: { route: { title: "Rota interrompida" } } },
  accept(s) { s.quests.active.route = { progress: [] }; },
  travel(s, region) { s.player.region = region; return "Você viajou para Nym."; },
  explore() { return "Você encontrou pistas."; },
  talk(s,id,input) { s.world.npcs[id].memory.push({day:1,text:input}); return "Mara escuta você."; }
};
const mockWindow = {};
vm.runInNewContext(engineScript, { M: mockM, window: mockWindow, progress() {} });
const mockState = {
  player: { region: "eldoria" },
  world: { npcs: { mara: { trust: 0 } } },
  quests: { active: {}, completed: [] },
  journal: [{ text: "Mara Vell: A estrada para Nym está perigosa. Descubra o que aconteceu com meus carregamentos." }]
};
const helped = mockWindow.ALTERION_INTERACTION_ENGINE.interpret(mockState, "quero ajudar a Mara");
if (!helped.includes("Você decidiu ajudar Mara") || !mockState.quests.active.route) throw new Error("The natural-language 'quero ajudar a Mara' command did not accept the route quest.");
const naturalState = {
  player: { region: "eldoria" },
  world: { npcs: { mara: { name:"Mara Vell", role:"Comerciante", goal:"reabrir a rota", region:"eldoria", trust:0, memory:[] } } },
  quests: { active: {}, completed: [] }, journal: []
};
const naturalHelp = mockWindow.ALTERION_INTERACTION_ENGINE.interpret(naturalState, "quero dar uma mao");
if (!naturalHelp.includes("Você decidiu ajudar Mara") || !naturalState.quests.active.route) throw new Error("Contextual 'quero dar uma mao' did not identify the nearby quest giver.");
const exploreState = { player:{region:"eldoria"}, world:{npcs:{}}, quests:{active:{},completed:[]}, journal:[] };
const naturalExplore = mockWindow.ALTERION_INTERACTION_ENGINE.interpret(exploreState, "dar uma olhada nos arredores");
if (!naturalExplore.includes("Você encontrou pistas")) throw new Error("Natural exploration phrase was not mapped to exploration.");
const guildVisit = mockWindow.ALTERION_INTERACTION_ENGINE.interpret(exploreState, "ir numa guilda");
if (!guildVisit.includes("sede da Liga dos Mercadores") || !guildVisit.includes("mural de contratos")) throw new Error("The natural-language guild visit command was not recognized.");
const guildContracts = mockWindow.ALTERION_INTERACTION_ENGINE.interpret(exploreState, "consultar contratos da guilda");
if (!guildContracts.includes("Mara Vell") || !guildContracts.includes("Floresta de Nym")) throw new Error("Guild contract board did not return the route contract.");
const accepted = mockWindow.ALTERION_INTERACTION_ENGINE.interpret(mockState, "ok");
if (!accepted.includes("aceitou ajudar Mara")) throw new Error("A short confirmation did not accept Mara's quest.");
const investigated = mockWindow.ALTERION_INTERACTION_ENGINE.interpret(mockState, "ir proucurar");
if (mockState.player.region !== "nym" || !investigated.includes("procure pistas")) throw new Error("The typo-tolerant 'ir proucurar' command did not start the Nym investigation.");
const memoryState = { player:{region:"eldoria"}, world:{npcs:{mara:{name:"Mara Vell",role:"Comerciante",goal:"reabrir a rota",memory:[{day:1,text:"Encontrei marcas de carroça perto do rio"}]},aldren:{},sila:{}}}, social:{mara:{trust:0,affinity:0}} };
const memoryReply = mockWindow.ALTERION_INTERACTION_ENGINE.interpret(memoryState, "falar com Mara");
if (!memoryReply.includes("Lembro que você comentou") || !memoryReply.includes("marcas de carroça")) throw new Error("NPC dialogue did not recall a previous player detail.");
console.log("ALTERION validation passed: " + scripts.length + " scripts parsed; ALTERION 1.3 save migration, 200 unique races, eighty archetypes with passives, five difficulty profiles, refreshed lobby, interaction fix, origin, narrator, agents, inspector and survival systems found.");
console.log("Validation scope: syntax only; browser gameplay still requires manual playtesting.");

const openaiWorker = fs.readFileSync("worker.mjs", "utf8");
if (!html.includes('id="narratorStatus"') || !html.includes('OPENAI_ENDPOINT=') || !html.includes('fetch(endpoint')) throw new Error("Automatic OpenAI narrator connection is missing.");
if (!html.includes('aguardando a primeira resposta da OpenAI') || !html.includes('falha na conexão')) throw new Error("Narrator connection status must reflect actual responses.");
const continueState = { player:{region:"nym"}, world:{npcs:{}}, quests:{active:{route:{progress:[]}},completed:[]}, journal:[] };
const continueReply = mockWindow.ALTERION_INTERACTION_ENGINE.interpret(continueState, "continuar");
if (!continueReply.includes("investigar a rota") || !continueReply.includes("explorar a floresta")) throw new Error("The continue command must guide the player to the next quest action.");
if (html.includes("OPENAI_API_KEY")) throw new Error("OpenAI secret must never be present in browser code.");
if (!openaiWorker.includes("api.openai.com/v1/chat/completions") || !openaiWorker.includes("env.OPENAI_API_KEY")) throw new Error("The server-side OpenAI request or protected API secret is missing.");
if (!openaiWorker.includes("resultado_mecanico") || !openaiWorker.includes("Não altere atributos")) throw new Error("Narrator must respect deterministic game outcomes.");
if (!html.includes("CAPACITY = 2000000") || !html.includes("VOLUME_CAPACITY = 1000000")) throw new Error("The lexicon must reserve two volumes of one million entries each.");
if (!openaiWorker.includes('operation === "define"') || !openaiWorker.includes("Lexicógrafo do ALTERION") || !openaiWorker.includes("Definição original")) throw new Error("The Worker must generate original ALTERION definitions.");
if (!html.includes("countByStatus(\"found\")") || !html.includes('index("volumeLastSeen")')) throw new Error("Lexicon counters and per-volume pagination are missing.");
if (!html.includes("function countVolume(volume)") || !html.includes("const PAGE_SIZE = 45") || !html.includes("lexiconPrev") || !html.includes("lexiconNext") || !html.includes("lexiconPageLabel")) throw new Error("The two vocabulary volumes must support page-by-page browsing.");
if (!openaiWorker.includes("Access-Control-Allow-Origin") || !openaiWorker.includes("14000") || !openaiWorker.includes('request.method === "GET"')) throw new Error("Worker CORS, health check or request size guard is missing.");
if (!fs.existsSync("wrangler.toml") || !fs.existsSync("README-OPENAI.md")) throw new Error("Worker deployment configuration or guide is missing.");
console.log("OpenAI integration checks passed: narrator, AI-authored lexicon definitions, protected API key, two-volume storage and deterministic game outcomes.");
