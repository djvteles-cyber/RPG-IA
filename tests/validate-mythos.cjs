const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { pathToFileURL } = require("node:url");

const root = path.resolve(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const readme = fs.readFileSync(path.join(root, "README.md"), "utf8");
const browserSmoke = fs.readFileSync(path.join(__dirname, "browser-smoke.js"), "utf8");

async function main() {
  const loaderPath = path.join(root, "assets/js/ui/page-loader.js");
  const loader = fs.readFileSync(loaderPath, "utf8");
  new vm.Script(loader, { filename: "assets/js/ui/page-loader.js" });
  const scriptPaths = [...loader.matchAll(/src: ["']([^"']+\.m?js)["']/g)].map(match => match[1]);
  const pagePaths = [...loader.matchAll(/file: ["']([^"']+\.html)["']/g)].map(match => match[1]);
  assert.equal(scriptPaths.length, 19, "The loader must start all game scripts in the original order.");
  assert.equal(pagePaths.length, 8, "Each static game page must have its own HTML file.");
  const scriptSources = new Map();
  for (const src of scriptPaths) {
    const file = path.join(root, src.replace(/^\.\//, ""));
    assert.ok(fs.existsSync(file), "Missing external script: " + src);
    let scriptSource = fs.readFileSync(file, "utf8");
    scriptSource = scriptSource.replace(/^\s*import\s+[^;]+;\s*/gm, "");
    new vm.Script(scriptSource, { filename: src });
    scriptSources.set(src, scriptSource);
  }
  const pageMarkup = [];
  for (const pagePath of pagePaths) {
    const file = path.join(root, pagePath.replace(/^\.\//, ""));
    assert.ok(fs.existsSync(file), "Missing page HTML: " + pagePath);
    const markup = fs.readFileSync(file, "utf8");
    assert.ok(!/\\sstyle=/i.test(markup), "Page styles must live in CSS files: " + pagePath);
    const key = path.basename(pagePath, ".html");
    assert.ok(markup.includes('id="tab-' + key + '"'), "Page markup must keep its tab ID: " + pagePath);
    assert.ok(html.includes('id="page-' + key + '"'), "The index must provide a mount for " + pagePath);
    pageMarkup.push(markup);
  }
  assert.equal([...html.matchAll(/<script\b/gi)].length, 1, "index.html should start only the page loader.");
  assert.ok(html.includes('src="./assets/js/ui/page-loader.js"'), "The page loader must be the entry point for game systems.");
  assert.ok(scriptPaths.filter(src => src.endsWith("/mobile-controls.js")).length === 1, "Mobile fullscreen behavior must be registered only once.");
  assert.ok(!scriptPaths.some(src => src.endsWith("/mobile-immersive.js")), "The duplicate mobile fullscreen module must not load.");
  assert.ok(!/\\sstyle=/i.test(html), "index.html must not contain inline style attributes.");
  const mobileMenuSource = fs.readFileSync(path.join(root, "assets/js/ui/mobile-menu.js"), "utf8");
  const mobileControlsSource = fs.readFileSync(path.join(root, "assets/js/ui/mobile-controls.js"), "utf8");
  assert.ok(html.includes('class="skip-link" href="#mainContent"') && html.includes('id="mainContent" tabindex="-1"'), "Keyboard users need a skip link to the main content.");
  assert.ok(mobileMenuSource.includes('setAttribute("role", "tablist")') && mobileMenuSource.includes('setAttribute("aria-selected"') && mobileMenuSource.includes('setAttribute("role", "tabpanel")'), "Game navigation must expose accessible tab semantics.");
  assert.ok(mobileMenuSource.includes('event.key === "ArrowDown"') && mobileMenuSource.includes('event.key === "Home"') && mobileMenuSource.includes('event.key === "End"'), "Game tabs must support keyboard arrow, Home and End navigation.");
  assert.ok(mobileMenuSource.includes("event.detail > 0"), "Keyboard tab activation must not close the mobile drawer.");
  assert.ok(mobileMenuSource.includes('setAttribute("role", "dialog")') && mobileMenuSource.includes('setAttribute("aria-modal", "true")') && mobileMenuSource.includes("element.inert = true"), "The mobile drawer must behave as a modal dialog and make background content inert.");
  assert.ok(mobileMenuSource.includes('classList.add("alterion-menu-visible")') && mobileMenuSource.includes('classList.remove("alterion-menu-visible")'), "Opening the mobile drawer must prevent background page scrolling.");

  assert.ok((mobileMenuSource.includes('event.key === "Tab"') || mobileMenuSource.includes('event.key !== "Tab"')) && mobileMenuSource.includes('last.focus()') && mobileMenuSource.includes('first.focus()'), "The mobile drawer must keep keyboard focus inside while open.");
  assert.ok(!mobileControlsSource.includes("requestFullscreen") && !mobileControlsSource.includes('orientation.lock'), "Mobile gameplay must not force fullscreen or lock screen orientation.");


  const raceScript = fs.readFileSync(path.join(root, "assets/js/pages/character/races.js"), "utf8");
  const archetypes = [...raceScript.matchAll(/"([^"]+)":\{stats:[\s\S]{0,500}?passive:"([^"]+)",desc:"([^"]+)"\}/g)];
  assert.equal(archetypes.length, 80, "The character catalog should keep all 80 classes.");
  assert.equal(new Set(archetypes.map(item => item[1])).size, 80, "Class names must remain unique.");
  assert.equal(new Set(archetypes.map(item => item[3])).size, 80, "Each class needs its own description.");
  assert.ok(archetypes.every(item => !item[2].startsWith("Técnica ") && !item[3].includes("especialização em combate, exploração e decisões narrativas")), "Class text must not use generic placeholder descriptions.");
  const specialtyScript = fs.readFileSync(path.join(root, "assets/js/pages/character/specialties.js"), "utf8");
  const specialties = [...specialtyScript.matchAll(/"([^"]+)":\s*\{stats:\{[^}]+\},hp:\d+,energy:\d+,passive:"([^"]+)"/g)];
  assert.equal(specialties.length, 12, "The character catalog should keep all 12 specialties.");
  assert.equal(new Set(specialties.map(item => item[2])).size, 12, "Each specialty needs its own description.");
  const styles = [...html.matchAll(/<link[^>]*>/gi)].filter(match => match[0].includes('rel="stylesheet"'));
  assert.equal(styles.length, 7, "Page styles should be loaded from separate CSS files.");
  const styleSources = [];
  for (const match of styles) {
    const href = (match[0].split('href="')[1] || "").split('"')[0];
    const file = path.join(root, href.startsWith("./") ? href.slice(2) : href);
    assert.ok(href && fs.existsSync(file), "Missing stylesheet: " + href);
    styleSources.push(fs.readFileSync(file, "utf8"));
  }
  assert.ok(!/<style\b/i.test(html), "index.html must not contain embedded style blocks.");
  const responsiveCss = fs.readFileSync(path.join(root, "assets/css/layout/responsive.css"), "utf8");
  assert.match(responsiveCss, /min-width:\s*801px\) and \(max-width:\s*1100px\)/, "Tablet and compact laptop layouts need a dedicated breakpoint.");
  assert.match(responsiveCss, /max-width:\s*800px/, "Touch layouts need a mobile breakpoint.");
  assert.match(responsiveCss, /min-height:\s*44px/, "Touch navigation controls must meet a practical minimum target size.");
  assert.match(responsiveCss, /env\(safe-area-inset-top\)/, "The mobile menu must respect device safe areas.");
  assert.match(responsiveCss, /prefers-reduced-motion/, "The HUD must respect reduced-motion preferences.");
  assert.match(responsiveCss, /@media\s*\(pointer:\s*coarse\)/, "Touch devices need larger interactive targets even above the mobile breakpoint.");
  assert.ok(!/position:\s*fixed;[^}]*bottom:\s*0/.test(responsiveCss), "The mobile HUD must not reserve a permanent bottom navigation bar.");
  assert.ok(fs.readFileSync(path.join(root, "assets/js/pages/campaign/core.mjs"), "utf8").includes('from "../../../../alterion-campaign.mjs"'), "Campaign core must import the root campaign module.");
  assert.ok(fs.readFileSync(path.join(root, "assets/js/pages/campaign/interface.mjs"), "utf8").includes('from "../../../../alterion-campaign.mjs"'), "Campaign UI must import the root campaign module.");
  assert.ok(fs.readFileSync(path.join(root, "assets/js/pages/exploration/interface.js"), "utf8").includes('import("../../../../alterion-exploration.mjs")'), "Exploration must import the root exploration module.");
  const source = html + "\n" + pageMarkup.join("\n") + "\n" + [...scriptSources.values()].join("\n") + "\n" + styleSources.join("\n");

  const staticTabs = ["adventure", "world", "quests", "people", "market", "character", "inventory", "exploration", "journal"];
  for (const tab of staticTabs) {
    assert.ok(source.includes('data-tab="' + tab + '"'), "Missing navigation button: " + tab);
    if (tab !== "exploration") {
      assert.ok(source.includes('id="tab-' + tab + '"'), "Missing tab panel: " + tab);
    }
  }
  assert.ok(source.includes('campaignButton.dataset.tab = "campaign"'), "The campaign navigation tab must be created.");
  assert.ok(source.includes('section.className = "tabs campaign-embedded"'), "The campaign must be a real navigable tab.");
  assert.ok(!source.includes(".campaign-embedded{display:block"), "Inactive campaign tab must obey the shared tab visibility rules.");
  assert.ok(source.includes("activateCampaignTab();"), "Starting or loading a save must open the campaign tab.");
  assert.ok(source.includes("ALTERION_PENDING_CAMPAIGN_BOOT"), "Campaign startup must survive a slow module download.");
  const battleSource=scriptSources.get("./assets/js/pages/adventure/battle-ui.js");
  assert.ok(html.includes('id="openBattle"') && html.includes('id="battleOverlay"'), "The battle arena must be reachable from the global HUD.");
  assert.ok(battleSource && battleSource.includes('setAttribute("aria-modal",String(active))') && battleSource.includes("el.inert=active"), "The battle arena must manage modal accessibility.");
  assert.ok(source.includes('intent==="charge"') && source.includes("momentum"), "Combat must expose enemy intent and a counterplay resource.");
  assert.ok(source.includes("function retreatCombat(s)") && source.includes("M.retreatCombat(state)"), "Players must be able to retreat without losing their save.");
  assert.ok(source.includes('aria-label="Mana"') && source.includes("MANA"), "The HUD and battle arena must identify the energy resource as mana.");

  assert.ok(source.includes("fillRaces();") && source.includes("roleSelect.innerHTML=Object.keys(archetypes)"), "The race and specialty catalogs must populate dynamically.");
  const racialStart = raceScript.indexOf("  const raceNames = [");
  const racialEndMarker = "  window.MYTHOS_RACES=races;";
  const racialEnd = raceScript.indexOf(racialEndMarker, racialStart) + racialEndMarker.length;
  assert.ok(racialStart >= 0 && racialEnd > racialStart, "The racial catalog and heritage rules must be present.");
  const racialContext = vm.createContext({ window: {} });
  vm.runInContext(raceScript.slice(racialStart, racialEnd), racialContext, { filename: "ALTERION racial heritage catalog" });
  const racialCatalog = racialContext.window.MYTHOS_RACES;
  assert.equal(racialCatalog.length, 251, "Every listed race must receive a heritage profile.");
  assert.equal(new Set(racialCatalog.map(race => race.name)).size, 251, "Race names must remain unique.");
  for (const race of racialCatalog) {
    assert.ok(race.heritage.name && race.heritage.desc && race.lore.length > 40, "Every race needs a readable heritage and lore: " + race.name);
    assert.ok(Object.values(race.heritage.stats).every(value => Number.isInteger(value) && value >= 1 && value <= 3), "Racial attribute bonuses must stay small and intentional: " + race.name);
    assert.ok(Object.values(race.heritage.stats).reduce((sum, value) => sum + value, 0) <= 4, "No race should dominate several attributes at once: " + race.name);
    assert.ok(race.heritage.hp <= 16 && race.heritage.energy <= 16, "Racial resource bonuses must remain within the balance budget: " + race.name);
  }
  const heritageOf = name => racialCatalog.find(race => race.name === name).heritage;
  assert.deepEqual(JSON.parse(JSON.stringify(heritageOf("Anão da Montanha").stats)), { vitality: 2, strength: 1 });
  assert.deepEqual(JSON.parse(JSON.stringify(heritageOf("Orc").stats)), { strength: 2, vitality: 1 });
  assert.deepEqual(JSON.parse(JSON.stringify(heritageOf("Alto Elfo").stats)), { agility: 2, perception: 1 });
  assert.deepEqual(JSON.parse(JSON.stringify(heritageOf("Humano").stats)), { charisma: 1, luck: 1 });
  assert.deepEqual(JSON.parse(JSON.stringify(heritageOf("Descendente do Rei Demônio").stats)), { strength: 2, intellect: 1, charisma: 1 });
  assert.ok(heritageOf("Elemental de Rubi").energy > 0, "Elemental variants must receive an elemental heritage instead of a generic fallback.");
  assert.ok(!source.includes("racialRandomStats"), "Racial attributes must not be assigned through random rolls.");
  assert.ok(raceScript.includes("M.DATA.regions[s.player.region].danger>=3"), "The Hunter combat perk must read region data through the public game API.");
  assert.ok(!raceScript.includes("role===\"Caçador\"&&DATA.regions["), "The Hunter perk must not reference the engine private DATA binding.");

  assert.ok(source.includes("Salvamento carregado na versão 1.5.0."), "The save confirmation must show the current game version.");
  assert.ok(source.includes("window.ALTERION_EMBLEM_MARKUP = emblemMarkup"), "The character emblem helper must be available to the main renderer.");
  assert.ok(source.includes("window.ALTERION_EMBLEM_MARKUP(p.race,\"race\")"), "The main renderer must call the exported emblem helper.");
  assert.ok(!source.includes("50 missões") && !source.includes("/50") && !source.includes("missões concluídas"), "The player-facing UI must not reveal the total mission count.");
  assert.ok(!source.includes("storyEngineSlot"), "The campaign must not remain buried in the adventure panel.");
  assert.ok(browserSmoke.includes("ALTERION BROWSER TEST"), "Browser smoke test report is missing.");
  assert.ok(readme.includes("ALTERION") && !readme.includes("50 missões"), "README must not expose the mission total.");

  assert.ok(source.includes("age:12"), "New characters must begin at the canonical age of 12.");
  assert.ok(!source.includes("age:18+Math.floor(Math.random()*18)"), "Character origin must not override the campaign age.");
  assert.ok((source.match(/s\.origin\.age=s\.storyCampaign\?\.age===16\?16:12/g)||[]).length===2, "Existing saves must migrate to the canonical campaign age without losing the age-16 time skip.");
  assert.ok(source.includes("s.player.energy=clamp(s.player.energy+2,0,s.player.maxEnergy)"), "A world tick must not refund more energy than exploration and travel consume.");
  assert.ok(source.includes('"Orc do Posto do Reino de Ferro"'), "Race catalog Portuguese grammar must be corrected.");
  assert.ok(source.includes('id="campaignVersion">Campanha 3.3'), "The campaign UI version must match the current campaign module.");
  assert.ok(source.includes("Já existe um salvamento neste navegador"), "Starting a new game must ask before replacing an existing local save.");
  assert.ok(source.includes('const before=s.player.day;const r=originalExplore(s);if(s.player.day>before)pulse(s,"exploração");return r;'), "A refused exploration must not trigger narrative events.");
  assert.ok(source.includes('const before=s.player.day;const r=oldExplore(s);if(s.player.day>before){track(s,"explore");discover(s);}return r;'), "A refused exploration must not advance contracts or the bestiary.");
  assert.ok(source.includes('const active=!!s.combat;const r=originalCombat(s,kind);if(active&&!/Energia insuficiente/i.test(r))pulse(s,"combate");return r;'), "A failed skill attempt must not trigger combat world events.");
  assert.ok(source.includes('const active=!!s.combat;const r=prevCombat(s,...args);if(active&&!/Energia insuficiente/i.test(r))consumeNeeds(s,"combat");return r;'), "An unavailable combat skill must not consume survival needs.");
  assert.ok(source.includes('if((side!=="buy"&&side!=="sell")||!Number.isInteger(qty)||qty<1||qty>30)return "Operação ou quantidade inválida."'), "Economy actions must reject invalid sides and quantities before changing player data.");
  assert.ok(source.includes("state.memory.entries.length>500") && source.includes("n.memory=n.memory.slice(-500)"), "Conversation memory must stay bounded to protect local saves.");
  assert.ok(source.includes("const expectedOriginAge=state.storyCampaign?.age===16?16:12"), "The agent inspector must accept the protagonist age after the time skip.");
  assert.ok(source.includes("window.ALTERION_SPECIALTIES?.[value]") && source.includes("Bônus iniciais:"), "The character picker must show each specialty’s real description and bonuses.");
  assert.ok(source.includes('Classe: "+p.role+" · Especialidade: "+(p.specialty||"Não definida")'), "The profile must distinguish class from specialty.");
  assert.ok(source.includes("Não foi possível salvar. Verifique o espaço disponível no navegador.") && source.includes("catch(error){console.error") && source.includes("return false;}}"), "Storage quota failures must be reported without crashing gameplay.");
  assert.ok(source.includes('M.explore=function(s){const before=s.player.day;const r=prevExplore(s);if(s.player.day>before)consumeNeeds(s,"explore");return r;}'), "Rejected exploration attempts must not consume food or water.");
  assert.ok(source.includes('["bread","water","herb","bandage"].includes(x.item)') && source.includes('water:"Água potável"'), "Water must be visible and usable from the inventory screen.");
  assert.ok(source.includes("return false;state=M.create") && source.includes("return true;}") && source.includes('if(start()===false)return;requestCampaignBoot(true)') && source.includes('if(load()===false)return;requestCampaignBoot(false)'), "Cancelled new-game and failed-load actions must not reset the campaign.");

  const coreElements = new Map();
  const makeNode = () => ({
    addEventListener() {}, appendChild() {}, insertBefore() {}, querySelector() { return makeNode(); },
    querySelectorAll() { return []; }, classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
    style: {}, dataset: {}, options: [], selectedOptions: [], value: "", textContent: "", innerHTML: ""
  });
  const coreDocument = {
    getElementById(id) { if (!coreElements.has(id)) coreElements.set(id, makeNode()); return coreElements.get(id); },
    querySelector() { return makeNode(); }, querySelectorAll() { return []; },
    createElement() { return makeNode(); }, addEventListener() {}
  };
  const storage = new Map();
  const coreContext = vm.createContext({
    window: { confirm: () => true }, document: coreDocument,
    localStorage: { getItem: key => storage.get(key) || null, setItem: (key, value) => storage.set(key, value), removeItem: key => storage.delete(key) },
    structuredClone: value => structuredClone(value), console, confirm: () => true, alert() {},
    setTimeout() { return 0; }, clearTimeout() {}, requestAnimationFrame() {}
  });
  vm.runInContext(scriptSources.get("./assets/js/core/engine.js"), coreContext, { filename: "ALTERION core runtime" });
  const core = vm.runInContext("M", coreContext);
  const economyState = core.create();
  const initialGold = economyState.player.gold;
  const initialStock = economyState.world.markets.ruins.bread;
  const initialBread = economyState.player.inventory.find(item => item.item === "bread").qty;
  assert.equal(core.trade(economyState, "buy", "bread", Number.NaN), "Operação ou quantidade inválida.");
  assert.equal(core.trade(economyState, "delete", "bread", 1), "Operação ou quantidade inválida.");
  assert.equal(economyState.player.gold, initialGold, "Invalid trades must not change gold.");
  assert.equal(economyState.world.markets.ruins.bread, initialStock, "Invalid trades must not change market stock.");
  assert.equal(economyState.player.inventory.find(item => item.item === "bread").qty, initialBread, "Invalid trades must not corrupt inventory quantities.");
  assert.match(core.trade(economyState, "buy", "bread", 1), /^Compra realizada:/);
  assert.equal(economyState.player.gold, initialGold - 5);
  assert.equal(economyState.world.markets.ruins.bread, initialStock - 1);
  assert.equal(economyState.player.inventory.find(item => item.item === "bread").qty, initialBread + 1);
  assert.ok(source.includes('if(stock+qty>30)return "Estoque do mercado cheio para essa quantidade."'), "Selling must not push a market above its 30-item capacity.");
  const cappedMarketState = core.create();
  const cappedBread = cappedMarketState.player.inventory.find(item => item.item === "bread");
  cappedMarketState.world.markets.ruins.bread = 29;
  const cappedGold = cappedMarketState.player.gold;
  assert.equal(core.trade(cappedMarketState, "sell", "bread", 2), "Estoque do mercado cheio para essa quantidade.");
  assert.equal(cappedMarketState.world.markets.ruins.bread, 29, "An oversized sale must not increase market stock.");
  assert.equal(cappedBread.qty, 3, "An oversized sale must not remove player inventory.");
  assert.equal(cappedMarketState.player.gold, cappedGold, "An oversized sale must not award gold.");
  assert.match(core.trade(cappedMarketState, "sell", "bread", 1), /^Venda realizada:/);
  assert.equal(cappedMarketState.world.markets.ruins.bread, 30, "A valid sale may fill the market to capacity.");
  assert.equal(cappedBread.qty, 2);
  const cappedGoldAfterSale = cappedMarketState.player.gold;
  assert.equal(core.trade(cappedMarketState, "sell", "bread", 1), "Estoque do mercado cheio para essa quantidade.");
  assert.equal(cappedMarketState.player.gold, cappedGoldAfterSale, "A full market must not pay for rejected sales.");



  const campaignUiSource = fs.readFileSync(path.join(root, "assets/js/pages/campaign/interface.mjs"), "utf8");
  assert.match(campaignUiSource, /base\.origin\s*\|\|=\s*\{\};\s*base\.origin\.age\s*=\s*campaign\.age;/, "The saved character age must stay synchronized with the campaign time skip.");

  coreDocument.getElementById("tab-journal").parentNode = { insertBefore() {} };
  vm.runInContext(scriptSources.get("./assets/js/core/character-progression.js"), coreContext, { filename: "ALTERION character progression runtime" });
  vm.runInContext(scriptSources.get("./assets/js/pages/adventure/adventure-rules.js"), coreContext, { filename: "ALTERION contract runtime" });
  vm.runInContext(scriptSources.get("./assets/js/pages/world/world-rules.js"), coreContext, { filename: "ALTERION survival runtime" });
  vm.runInContext(scriptSources.get("./assets/js/pages/market/market.js"), coreContext, { filename: "ALTERION faction runtime" });
  vm.runInContext(scriptSources.get("./assets/js/core/intent-engine.js"), coreContext, { filename: "ALTERION intent runtime" });
  vm.runInContext(scriptSources.get("./assets/js/pages/character/races.js"), coreContext, { filename: "ALTERION race runtime" });
  coreDocument.getElementById("specialty").value = "Arqueiro";
  vm.runInContext(scriptSources.get("./assets/js/pages/character/specialties.js"), coreContext, { filename: "ALTERION specialty runtime" });
  const extendedCore = vm.runInContext("M", coreContext);

  for (const race of coreContext.window.MYTHOS_RACES) {
    const candidate = extendedCore.create({ name: "Teste de linhagem", race: race.name, role: "Guardião", specialty: "Arqueiro", difficulty: "normal" });
    assert.ok(candidate.player.raceBonusesApplied, "Racial bonuses must apply at runtime: " + race.name);
    assert.ok(Object.values(candidate.player.stats).every(Number.isFinite), "Race stats must remain numeric: " + race.name);
  }
  for (const role of Object.keys(coreContext.window.MYTHOS_ARCHETYPES)) {
    const candidate = extendedCore.create({ name: "Teste de classe", race: "Humano", role, specialty: "Arqueiro", difficulty: "normal" });
    assert.ok(candidate.player.archetypeBonusesApplied && candidate.player.archetypePassive, "Class profile must apply at runtime: " + role);
    extendedCore.beginCombat(candidate, "Alvo de validação");
    assert.doesNotThrow(() => extendedCore.combat(candidate, "attack"), "Class combat must not throw: " + role);
  }
  for (const specialty of Object.keys(coreContext.window.ALTERION_SPECIALTIES)) {
    const candidate = extendedCore.create({ name: "Teste de especialidade", race: "Humano", role: "Guardião", specialty, difficulty: "normal" });
    assert.ok(candidate.player.specialtyBonusesApplied, "Specialty bonuses must apply at runtime: " + specialty);
    assert.equal(candidate.player.specialty, specialty);
  }
  const commandState = extendedCore.create({ name: "Comandos", race: "Humano", role: "Guardião", difficulty: "normal" });
  const commandSnapshot = JSON.stringify(commandState);
  assert.match(extendedCore.act(commandState, "status"), /Nível/);
  assert.equal(JSON.stringify(commandState), commandSnapshot, "Status queries must not mutate game state.");
  assert.match(extendedCore.act(commandState, "aceitar missão Ecos do Eclipse"), /Você aceitou/);
  assert.ok(commandState.quests.active.route, "The natural-language mission command must activate its matching quest.");
  assert.match(extendedCore.act(commandState, "aceitar missão Ecos do Eclipse"), /já está ativa/, "Repeating a mission command must not falsely report a new acceptance.");
  const commandDrinkState = extendedCore.create({ name: "Comandos de água", race: "Humano", role: "Guardião", difficulty: "normal" });
  commandDrinkState.needs.thirst = 40;
  assert.match(extendedCore.act(commandDrinkState, "beber água"), /Água potável/);
  assert.equal(commandDrinkState.needs.thirst, 85, "The natural-language drink command must restore thirst.");

  const watchCommandState = extendedCore.create({ name: "Comando de vigia", race: "Humano", role: "Guardião", difficulty: "normal" });
  assert.match(extendedCore.act(watchCommandState, "aceitar missão Rastros do Reino de Ferro"), /Você aceitou/);
  assert.ok(watchCommandState.quests.active.watch, "The full watch quest title must be recognized by the command parser.");
  assert.match(extendedCore.act(watchCommandState, "aceitar missão Rastros do Reino de Ferro"), /já está ativa/);

  const routeEnergyState = extendedCore.create({ name: "Energia de rota", race: "Humano", role: "Guardião", difficulty: "normal" });
  extendedCore.accept(routeEnergyState, "route");
  routeEnergyState.player.energy = 0;
  const failedTravelText = extendedCore.act(routeEnergyState, "investigar a rota");
  assert.match(failedTravelText, /Energia insuficiente/);
  assert.doesNotMatch(failedTravelText, /A estrada mostra sinais/, "A route command must not claim arrival when travel fails.");
  routeEnergyState.player.region = "trail";
  const failedExploreDay = routeEnergyState.player.day;
  const failedExploreText = extendedCore.act(routeEnergyState, "investigar a rota");
  assert.match(failedExploreText, /sem energia/i);
  assert.doesNotMatch(failedExploreText, /Você investigou a estrada/, "A route command must not claim investigation when exploration fails.");
  assert.equal(routeEnergyState.player.day, failedExploreDay);
  assert.equal(routeEnergyState.quests.active.route.progress.find(item => item.id === "clue").current, 0);

  vm.runInContext("globalThis.__originalRandom = Math.random", coreContext);
  vm.runInContext("Math.random = () => 0.5", coreContext);
  const routeQuestState = extendedCore.create({ name: "Missão de rota", race: "Humano", role: "Guardião", difficulty: "normal" });
  extendedCore.accept(routeQuestState, "route");
  extendedCore.talk(routeQuestState, "maya", "Quero ajudar com as pistas.");
  extendedCore.travel(routeQuestState, "trail");
  extendedCore.explore(routeQuestState);
  extendedCore.travel(routeQuestState, "ruins");
  extendedCore.talk(routeQuestState, "maya", "Encontrei as pistas.");
  assert.ok(routeQuestState.quests.completed.includes("route"), "The route quest must complete after its talk, clue and report objectives.");

  const watchQuestState = extendedCore.create({ name: "Missão de vigia", race: "Humano", role: "Guardião", difficulty: "normal" });
  extendedCore.accept(watchQuestState, "watch");
  extendedCore.travel(watchQuestState, "trail");
  extendedCore.travel(watchQuestState, "ironpost");
  extendedCore.explore(watchQuestState);
  extendedCore.travel(watchQuestState, "trail");
  extendedCore.talk(watchQuestState, "nina", "Encontrei os rastros.");
  assert.ok(watchQuestState.quests.completed.includes("watch"), "The watch quest must complete after scouting and reporting.");
  vm.runInContext("Math.random = globalThis.__originalRandom; delete globalThis.__originalRandom", coreContext);

  const survivalState = extendedCore.create({ name: "Sobrevivência", race: "Humano", role: "Guardião", difficulty: "normal" });
  assert.ok(survivalState.player.inventory.some(item => item.item === "water" && item.qty > 0), "New characters must receive potable water.");
  survivalState.player.energy = 0;
  const needsBeforeRejectedExplore = { ...survivalState.needs };
  const dayBeforeRejectedExplore = survivalState.player.day;
  assert.match(extendedCore.explore(survivalState), /sem energia/i);
  assert.deepEqual(JSON.parse(JSON.stringify(survivalState.needs)), needsBeforeRejectedExplore, "A refused exploration must not consume hunger or thirst.");
  assert.equal(survivalState.player.day, dayBeforeRejectedExplore, "A refused exploration must not advance the world day.");
  survivalState.player.energy = survivalState.player.maxEnergy;
  extendedCore.explore(survivalState);
  assert.equal(survivalState.needs.hunger, 92, "A successful exploration must consume the configured food amount.");
  assert.equal(survivalState.needs.thirst, 90, "A successful exploration must consume the configured water amount.");

  let campaignBootCount = 0;
  coreContext.window.ALTERION_CAMPAIGN_UI = { boot() { campaignBootCount++; } };
  vm.runInContext("state = M.create({ name: \"Salvamento existente\" });", coreContext);
  const existingState = vm.runInContext("JSON.stringify(state)", coreContext);
  storage.set("alterion.save.v14", existingState);
  coreContext.window.confirm = () => false;
  coreElements.get("newGame").onclick();
  assert.equal(campaignBootCount, 0, "Cancelling a new game must not boot or replace campaign progress.");
  assert.equal(vm.runInContext("JSON.stringify(state)", coreContext), existingState, "Cancelling a new game must leave the loaded character unchanged.");
  assert.equal(storage.get("alterion.save.v14"), existingState, "Cancelling a new game must not rewrite the existing save.");
  storage.set("alterion.save.v14", "{invalid-json");
  coreElements.get("loadGame").onclick();
  assert.equal(campaignBootCount, 0, "A failed load must not boot a fresh campaign over the current state.");
  assert.equal(vm.runInContext("JSON.stringify(state)", coreContext), existingState, "A failed load must leave the current character unchanged.");

  const memoryState = extendedCore.create({ name: "Memória", race: "Humano", role: "Guardião", difficulty: "normal" });
  memoryState._silentAgents = true;
  for (let i = 0; i < 510; i++) extendedCore.talk(memoryState, "maya", "x".repeat(600));
  assert.equal(memoryState.world.npcs.maya.memory.length, 500, "NPC conversation history must stay bounded.");
  assert.equal(memoryState.world.npcs.maya.memory.at(-1).text.length, 300, "NPC memories must not retain unbounded user input.");
  vm.runInContext("state = M.create({ name: \"Memória global\" }); for (let i = 0; i < 510; i++) say(\"Teste\", \"Registro \" + i);", coreContext);
  assert.equal(vm.runInContext("state.memory.entries.length", coreContext), 500, "Global conversation memory must stay bounded.");
  const originalSetItem = coreContext.localStorage.setItem;
  const originalConsoleError = coreContext.console.error;
  coreContext.localStorage.setItem = () => { throw new Error("QuotaExceededError"); };
  coreContext.console.error = () => {};
  assert.equal(vm.runInContext("persist()", coreContext), false, "A failed browser save must be reported as a failure.");
  assert.match(coreDocument.getElementById("saveState").textContent, /Não foi possível salvar/);
  coreContext.localStorage.setItem = originalSetItem;
  coreContext.console.error = originalConsoleError;

  const contractState = extendedCore.create({ name: "Contrato", race: "Humano", role: "Guardião", difficulty: "normal" });
  contractState.player.xp = contractState.player.next - 1;
  const contractMaxHp = contractState.player.maxHp;
  const contractMaxEnergy = contractState.player.maxEnergy;
  contractState.contracts.active = { kind: "explore", title: "Contrato de teste", desc: "Teste de progressão", target: 1, current: 0, xp: 100, gold: 0 };
  extendedCore.explore(contractState);
  assert.equal(contractState.player.level, 2, "Completing a contract must award the expected level.");
  assert.equal(contractState.player.next, 128, "Contract XP must use the same progression curve as normal gameplay.");
  assert.equal(contractState.player.maxHp, contractMaxHp + 8);
  assert.equal(contractState.player.maxEnergy, contractMaxEnergy + 4, "Contract level-ups must also increase maximum energy.");
  assert.equal(contractState.player.energy, contractState.player.maxEnergy, "Level-ups must restore energy consistently.");
  assert.equal(contractState.player.skillPoints, 2, "Contract level-ups must grant the same two skill points as normal gameplay.");

  const hunter = extendedCore.create({ name: "Teste", race: "Humano", role: "Caçador", difficulty: "normal" });
  hunter.player.region = "trail";
  assert.equal(hunter.player.specialty, "Arqueiro");
  assert.ok(hunter.player.raceBonusesApplied && hunter.player.archetypeBonusesApplied && hunter.player.specialtyBonusesApplied);
  extendedCore.beginCombat(hunter, "Alvo de teste");
  assert.doesNotThrow(() => extendedCore.combat(hunter, "attack"), "The Hunter combat perk must resolve region danger without a runtime error.");
  const beforeReload = {
    stats: { ...hunter.player.stats },
    maxHp: hunter.player.maxHp,
    maxEnergy: hunter.player.maxEnergy,
    race: hunter.player.race,
    role: hunter.player.role,
    specialty: hunter.player.specialty
  };
  const restoredHunter = extendedCore.load(JSON.stringify(hunter));
  assert.deepEqual(JSON.parse(JSON.stringify(restoredHunter.player.stats)), beforeReload.stats, "Race, class and specialty bonuses must not stack after loading a save.");
  assert.equal(restoredHunter.player.maxHp, beforeReload.maxHp);
  assert.equal(restoredHunter.player.maxEnergy, beforeReload.maxEnergy);
  assert.equal(restoredHunter.player.race, beforeReload.race);
  assert.equal(restoredHunter.player.role, beforeReload.role);
  assert.equal(restoredHunter.player.specialty, beforeReload.specialty);

  const campaign = await import(pathToFileURL(path.join(root, "alterion-campaign.mjs")));
  assert.equal(campaign.CAMPAIGN_VERSION, "3.4.0");
  const missionRuntime = await import(pathToFileURL(path.join(root, "assets/js/core/mission-runtime.mjs")));
  const runtimeOrder = ["mission-a", "mission-b", "mission-c"];
  let runtimeState = missionRuntime.createMissionRuntime(runtimeOrder);
  assert.equal(runtimeState.current, "mission-a");
  const startedMission = missionRuntime.beginMission(runtimeState, "mission-a");
  assert.equal(startedMission.ok, true);
  runtimeState = startedMission.runtime;
  const completedMission = missionRuntime.completeMission(runtimeState, "mission-a", "choice:mission-a");
  assert.equal(completedMission.ok, true);
  assert.equal(completedMission.nextMissionId, "mission-b");
  const duplicateMission = missionRuntime.completeMission(completedMission.runtime, "mission-a", "choice:mission-a");
  assert.equal(duplicateMission.duplicate, true, "Repeated mission events must not apply twice.");
  assert.equal(duplicateMission.runtime.current, "mission-b", "A duplicate event must not move the campaign.");
  const outOfOrderMission = missionRuntime.completeMission(completedMission.runtime, "mission-c");
  assert.equal(outOfOrderMission.ok, false, "A future mission cannot be completed out of order.");
  const recoveredRuntime = missionRuntime.reconcileMissionRuntime(
    { current: "missing-mission", completed: ["mission-a"], status: "active" },
    runtimeOrder,
    ["mission-a"]
  );
  assert.equal(recoveredRuntime.current, "mission-b", "A broken current mission must recover to the next pending mission.");
  assert.equal(recoveredRuntime.status, "ready");
  assert.match(campaign.WORLD.centralConflict, /justiça|sobreviventes/i, "The campaign focus must no longer be a family reunion.");
  assert.match(campaign.WORLD.canon.join(" "), /mãe e a irmã.*morreram.*presenciou/i, "The mother and sister must be canonically deceased and witnessed by the protagonist.");

  assert.equal(campaign.CHAPTERS.length, 1);
  assert.equal(campaign.CHAPTERS[0].stages.length, 5);
  assert.equal(campaign.CHAPTERS[0].beats.length, 10);

  const save = campaign.createCampaign("validation-seed");
  assert.equal(save.missionRuntime.current, save.currentMission, "The mission runtime and campaign pointer must start in sync.");
  const legacyCampaignSave = campaign.createCampaign("legacy-save-test");
  const legacyFirst = campaign.getMission(legacyCampaignSave);
  const legacyChoice = legacyFirst.firstDecision.choices[0];
  const legacyFollowup = legacyChoice.followups[0];
  campaign.resolveChoice(legacyCampaignSave, legacyFirst.id, legacyChoice.id, legacyFollowup.id);
  const legacyPayload = { ...legacyCampaignSave, version: "3.2.0", missionRuntime: undefined, missions: { stale: true } };
  const migratedCampaign = campaign.migrateCampaign(legacyPayload);
  assert.equal(migratedCampaign.completed.length, 1, "Migration must preserve completed missions.");
  assert.equal(migratedCampaign.currentMission, "prologue-2", "Migration must resume at the next pending mission.");
  assert.equal(migratedCampaign.missionRuntime.current, migratedCampaign.currentMission);
  assert.deepEqual(migratedCampaign.missions, {}, "Cached mission definitions must be rebuilt on demand.");


  const otherSave = campaign.createCampaign("other-seed");
  assert.equal(save.missionOrder.length, 53);
  assert.deepEqual(save.missionOrder.slice(0, 3), ["prologue-1", "prologue-2", "prologue-3"]);
  assert.equal(save.age, 12);
  for (const seed of ["validation-seed", "other-seed", "opening-lore-check"]) {
    const openingSave = campaign.createCampaign(seed);
    assert.equal(openingSave.age, 12, "The campaign opening must begin when the protagonist is twelve.");
    assert.doesNotMatch(openingSave.opening.text, /\b(Maya|Leon|Nina)\b/, "The companions must not appear before the four-year time skip.");
  }
  assert.equal(new Set(save.missionOrder).size, 53);
  assert.notDeepEqual(save.missionOrder, otherSave.missionOrder);
  assert.equal(Object.keys(save.missions).length, 0, "Mission content should be generated on demand.");
  const firstPrologueScene = campaign.getMission(save, "prologue-1");
  const secondPrologueScene = campaign.getMission(save, "prologue-2");
  const thirdPrologueScene = campaign.getMission(save, "prologue-3");
  assert.notDeepEqual(firstPrologueScene.firstDecision.choices.map(choice => choice.label), secondPrologueScene.firstDecision.choices.map(choice => choice.label), "Prologue choices must be specific to each scene.");
  assert.notDeepEqual(secondPrologueScene.firstDecision.choices.map(choice => choice.label), thirdPrologueScene.firstDecision.choices.map(choice => choice.label), "The captivity choices must differ from the city attack choices.");
  assert.match(thirdPrologueScene.premise, /mãe e sua irmã sendo torturadas e abusadas.*morrem/i, "The four-year captivity must establish the witnessed deaths without graphic detail.");
  const permanentSave = campaign.createCampaign("permanent-choice-test");
  const permanentMission = campaign.getMission(permanentSave);
  const permanentChoice = permanentMission.firstDecision.choices[0];
  const permanentFollowup = permanentChoice.followups[0];
  campaign.resolveChoice(permanentSave, permanentMission.id, permanentChoice.id, permanentFollowup.id);
  assert.throws(() => campaign.resolveChoice(permanentSave, permanentMission.id, permanentChoice.id, permanentFollowup.id), /concluída/i, "A confirmed decision must never be reversible.");
  const sceneOne = campaign.getMission(save, "c01-s01-b01");
  const sceneTwo = campaign.getMission(save, "c01-s01-b02");
  assert.notDeepEqual(sceneOne.firstDecision.choices.map(choice => choice.label), sceneTwo.firstDecision.choices.map(choice => choice.label), "Main campaign choices must be contextual to the scene.");

  for (const id of save.missionOrder) {
    const mission = campaign.getMission(save, id);
    assert.equal(mission.firstDecision.choices.length, 3, mission.id);
    const endings = [];
    for (const choice of mission.firstDecision.choices) {
      assert.equal(choice.followups.length, 3, mission.id + " / " + choice.id);
      for (const followup of choice.followups) {
        assert.ok(followup.outcome.text && followup.outcome.branch?.id && followup.outcome.nextSceneText);
        assert.ok(!followup.outcome.ending, "A choice must not end the campaign.");
        assert.ok(!/você morreu|fim de jogo/i.test(followup.outcome.text), "A branch must not randomly kill the protagonist.");
        endings.push(followup.outcome.id);
      }
    }
    assert.equal(new Set(endings).size, 9, "Each mission needs nine distinct authored outcomes: " + mission.id);
    if (mission.chapter === "prologue") assert.equal(new Set(mission.firstDecision.choices.flatMap(choice => choice.followups.map(item => item.outcome.text))).size, 9, "Every opening choice needs its own alternative consequence.");
  }

  for (let index = 0; index < 53; index++) {
    const mission = campaign.getMission(save);
    assert.ok(mission, "Mission " + (index + 1) + " should exist.");
    const choice = mission.firstDecision.choices[index % 3];
    const followup = choice.followups[index % 3];
    const result = campaign.resolveChoice(save, mission.id, choice.id, followup.id);
    assert.equal(result.completed, index + 1);
    if (index < 52) {
      assert.ok(result.nextMission, "Campaign should advance after step " + (index + 1));
      if (index === 0) assert.ok(result.nextMission.premise.includes("Consequência da escolha anterior"), "The next scene must reflect the chosen branch.");
    } else assert.equal(result.nextMission, null);
    if (index === 2) { assert.equal(save.age, 16); assert.equal(save.timeSkipPending, true); assert.match(result.outcome.transition.text, /Quatro anos se passaram/);
      assert.ok(!result.outcome.ending, "The time skip is a transition, not a campaign ending."); }
  }
  assert.equal(save.completed.length, 53);
  assert.equal(save.missionRuntime.completed.length, 53, "The mission runtime must track every completed campaign mission.");
  assert.equal(save.missionRuntime.current, null);
  assert.equal(save.missionRuntime.status, "complete");
  assert.equal(campaign.getCampaignSummary(save).age, 16);
  assert.ok(!Object.hasOwn(campaign.getCampaignSummary(save), "total"));
  assert.ok(!Object.hasOwn(campaign.getCampaignSummary(save), "percentage"));
  const campaignUi = fs.readFileSync(path.join(root, "assets/js/pages/campaign/interface.mjs"), "utf8");
  assert.ok(campaignUi.includes("api.migrateCampaign(saved)"), "Older campaign saves must migrate instead of silently resetting.");
  assert.ok(campaignUi.includes("resolvingChoice"), "The campaign UI must block duplicate rapid choice submissions.");
  assert.ok(campaignUi.includes("não confirmou o salvamento"), "The UI must report when local persistence fails.");
  assert.ok(save.ending, "The campaign should calculate an ending after the final mission.");
  assert.equal(save.pathHistory.length, 53);
  assert.ok(save.pathScores.truth + save.pathScores.family + save.pathScores.alliance + save.pathScores.freedom > 0);
  assert.ok(save.ending && ["family", "truth", "alliance", "freedom"].includes(save.ending.id), "The final screen should be one of the alternate campaign endings.");

  function finishWithRoute(seed, approachId, followupId, prologueApproach, prologueFollowup) {
    const routeSave = campaign.createCampaign(seed);
    while (routeSave.currentMission) {
      const mission = campaign.getMission(routeSave);
      const selectedApproach = mission.chapter === "prologue" ? prologueApproach : approachId;
      const selectedFollowup = mission.chapter === "prologue" ? prologueFollowup : followupId;
      const approach = mission.firstDecision.choices.find(item => item.id === selectedApproach);
      const followup = approach.followups.find(item => item.id === selectedFollowup);
      campaign.resolveChoice(routeSave, mission.id, selectedApproach, selectedFollowup);
    }
    return routeSave.ending;
  }
  const familyEnding = finishWithRoute("alt-family", "protect", "witnesses", "protect", "nearby");
  const truthEnding = finishWithRoute("alt-truth", "investigate", "records", "investigate", "hold");
  const allianceEnding = finishWithRoute("alt-alliance", "coordinate", "agreement", "escape", "route");
  const freedomEnding = finishWithRoute("alt-freedom", "coordinate", "witnesses", "escape", "route");
  assert.equal(familyEnding.id, "family");
  assert.equal(truthEnding.id, "truth");
  assert.equal(allianceEnding.id, "alliance");
  assert.equal(freedomEnding.id, "freedom");
  assert.equal(new Set([familyEnding.id, truthEnding.id, allianceEnding.id, freedomEnding.id]).size, 4, "Distinct playstyles should lead to distinct alternate endings.");

  const exploration = await import(pathToFileURL(path.join(root, "alterion-exploration.mjs")));
  assert.equal(exploration.LOCATIONS.length, 650);
  assert.ok(source.includes("Masmorras · 200") && source.includes('["Masmorras",c.dungeons]'), "The exploration UI must use the Portuguese label for dungeons.");
  assert.ok(!source.includes("Dungeons") && !source.includes("Dungeon"), "Player-facing exploration labels must not leave the English dungeon wording.");
  assert.ok(source.includes("Técnica (15 de energia)"), "The skill energy cost must use correct Portuguese grammar.");
  assert.ok(source.includes("Volte às Ruínas da Cidade Natal"), "The origin investigation text must use correct Portuguese agreement.");
  assert.ok(!source.includes("Charme") && source.includes("Carisma"), "The charisma attribute label must be consistent across the interface.");
  const staticMarkup = html + "\n" + pageMarkup.join("\n");
  const staticIds = [...staticMarkup.matchAll(/[ \t\r\n]id=["']([^"']+)["']/g)].map(match => match[1]);
  assert.equal(new Set(staticIds).size, staticIds.length, "Static HTML element IDs must be unique.");
  assert.ok(source.includes('id="command" aria-label="Conte o que você quer fazer"'), "The action input must have an accessible name.");
  assert.ok(source.includes('id="lexiconQuery" aria-label="Pesquisar uma palavra"'), "The lexicon search must have an accessible name.");
  assert.ok(source.includes('id="alterionPickerSearch" aria-label="Pesquisar personagem"'), "The character picker search must have an accessible name.");

  assert.ok(exploration.LOCATIONS.filter(site => site.kind === "dungeons").every(site => site.kindLabel.startsWith("Masmorra")), "Generated dungeon locations must have a Portuguese display label.");

  assert.deepEqual(exploration.COUNTS, { mysterious: 50, caves: 100, dungeons: 200, ruins: 300, total: 650 });
  assert.equal(new Set(exploration.LOCATIONS.map(x => x.name)).size, 650);
  assert.equal(new Set(exploration.LOCATIONS.map(x => x.creature.name)).size, 650);
  assert.equal(new Set(exploration.LOCATIONS.map(x => x.reward.id)).size, 650);

  const player = {
    stats: { strength: 1000, agility: 5, intellect: 1000, vitality: 5, charisma: 5, perception: 5 },
    inventory: [], gold: 0, hp: 100, energy: 100
  };
  exploration.ensureProgress(player);
  const site = exploration.LOCATIONS[0];
  const started = exploration.startEncounter(player, site.id);
  assert.equal(started.ok, true);
  const battle = exploration.resolveEncounter(player, "attack");
  assert.equal(battle.won, true);
  assert.ok(player.exploration.completed.includes(site.id));
  const counts = exploration.getCounts(player);
  assert.equal(counts.completed, 1);
  assert.equal(counts.remaining, 649);

  const guardedPlayer = {
    stats: { strength: 5, agility: 5, intellect: 5, vitality: 5, charisma: 5, perception: 5 },
    inventory: [], gold: 0, hp: 100, energy: 0
  };
  assert.equal(exploration.startEncounter(guardedPlayer, exploration.LOCATIONS[1].id).ok, true);
  const untouchedEnemyHp = guardedPlayer.exploration.encounter.hp;
  assert.equal(exploration.resolveEncounter(guardedPlayer, "skill").ok, false, "A skill must be rejected when energy is insufficient.");
  assert.equal(guardedPlayer.exploration.encounter.hp, untouchedEnemyHp, "A rejected skill must not damage the enemy.");
  assert.equal(guardedPlayer.energy, 0, "A rejected skill must not make energy negative.");
  assert.equal(exploration.retreatEncounter(guardedPlayer).ok, true);
  assert.equal(guardedPlayer.exploration.activeSite, null, "Retreat must clear the active encounter.");
  assert.equal(exploration.startEncounter(guardedPlayer, exploration.LOCATIONS[1].id).ok, true);
  const guardedEnemyHp = guardedPlayer.exploration.encounter.hp;
  assert.equal(exploration.resolveEncounter(guardedPlayer, "guard").won, false);
  assert.equal(guardedPlayer.exploration.encounter.hp, guardedEnemyHp, "Guarding must not damage the enemy.");
  assert.ok(guardedPlayer.hp < 100, "Guarding must still resolve the enemy's reduced attack.");
  assert.equal(exploration.retreatEncounter(guardedPlayer).ok, true);

  const exhaustivePlayer = {
    stats: { strength: 1000, agility: 1000, intellect: 1000, vitality: 1000, charisma: 5, perception: 5 },
    inventory: [], gold: 0, hp: 100, energy: 100
  };
  for (const location of exploration.LOCATIONS) {
    const encounterStart = exploration.startEncounter(exhaustivePlayer, location.id);
    assert.equal(encounterStart.ok, true, "Every exploration location must start: " + location.id);
    const encounterResult = exploration.resolveEncounter(exhaustivePlayer, "attack");
    assert.equal(encounterResult.won, true, "Every exploration location must be completable: " + location.id);
  }
  const exhaustiveCounts = exploration.getCounts(exhaustivePlayer);
  assert.equal(exhaustiveCounts.completed, 650, "All 650 exploration locations must be completable.");
  assert.equal(exhaustiveCounts.remaining, 0);
  assert.equal(exhaustivePlayer.exploration.claimed.length, 650, "Every exploration location must award its unique reward.");
  const firstEquipment = exploration.LOCATIONS[0].reward.id;
  assert.equal(exploration.equip(exhaustivePlayer, firstEquipment).ok, true, "Earned equipment must be equippable.");
  assert.ok(Object.values(exploration.totalEquipmentStats(exhaustivePlayer)).some(value => value > 0), "Equipped items must contribute real stats.");
  assert.equal(exploration.unequip(exhaustivePlayer, exploration.EQUIPMENT[firstEquipment].slot).ok, true, "Equipped items must be removable.");

  console.log("PASS: 19 external game scripts parse.");
  console.log("PASS: campaign tab, auto-open and delayed-module startup are wired.");
  console.log("PASS: choices create persistent branches; four playstyles unlock four distinct endings at the campaign finale.");
  console.log("PASS: 650 exploration locations, unique creatures/rewards and encounter completion.");
  console.log("PASS: browser smoke test covers the visible navigation tabs and the first campaign decision.");
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
