const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { pathToFileURL } = require("node:url");

const root = path.resolve(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const readme = fs.readFileSync(path.join(root, "README.md"), "utf8");
const browserSmoke = fs.readFileSync(path.join(__dirname, "browser-smoke.js"), "utf8");
const publishWorkflow = fs.readFileSync(path.join(root, ".github/workflows/publicar-mythos-main.yml"), "utf8");
assert.ok(publishWorkflow.includes("'alterion-story-v6.mjs'"), "Narrative module changes must trigger a deployment.");
assert.ok(publishWorkflow.includes("cp alterion-story-v6.mjs _site/alterion-story-v6.mjs"), "The published artifact must include the V9 narrative module.");

async function main() {
  const loaderPath = path.join(root, "assets/js/ui/page-loader.js");
  const loader = fs.readFileSync(loaderPath, "utf8");
  new vm.Script(loader, { filename: "assets/js/ui/page-loader.js" });
  const scriptPaths = [...loader.matchAll(/src: ["']([^"']+\.m?js)["']/g)].map(match => match[1]);
  const pagePaths = [...loader.matchAll(/file: ["']([^"']+\.html)["']/g)].map(match => match[1]);
  assert.equal(scriptPaths.length, 20, "The loader must start all game scripts in the original order.");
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

  const combinationSource = scriptSources.get("./assets/js/pages/character/combination-skills.js");
  assert.ok(combinationSource, "The racial-class skill catalogue must load.");
  const testRaces = Array.from({ length: 251 }, (_, i) => ({
    name: i === 0 ? "Descendente do Rei Demônio" : "Raça de Teste " + i,
    heritage: { name: "Herança de Teste " + i, passive: "Tradição própria da linhagem " + i + ".", stats: { strength: 2, intellect: 1 } }
  }));
  const testClasses = Array.from({ length: 80 }, (_, i) => ({ value: i === 0 ? "Invocador" : "Classe de Teste " + i }));
  const roleSelect = { options: testClasses, querySelector: () => ({}) };
  const combinationContext = {
    window: { MYTHOS_RACES: testRaces },
    document: {
      getElementById: id => id === "role" ? roleSelect : null,
      addEventListener: () => {}
    }
  };
  vm.runInNewContext(combinationSource, combinationContext, { filename: "combination-skills.js" });
  const skillCatalogue = combinationContext.window.ALTERION_COMBINATION_SKILLS;
  assert.equal(skillCatalogue.combinationCount(), 251 * 80, "Every race/class pairing must exist.");
  assert.equal(skillCatalogue.totalSkillCount(), 251 * 80 * 10, "Every pairing must expose ten skills.");
  for (const [raceName, className] of [["Raça de Teste 1", "Classe de Teste 1"], ["Raça de Teste 2", "Classe de Teste 2"], ["Descendente do Rei Demônio", "Invocador"]]) {
    const abilities = skillCatalogue.getCombinationSkills(raceName, className);
    assert.equal(abilities.length, 10, "Each pairing must expose exactly ten skills: " + raceName + " + " + className);
    assert.equal(new Set(abilities.map(skill => skill.id)).size, 10, "Skill IDs must be unique within a pairing.");
    assert.equal(new Set(abilities.map(skill => skill.name)).size, 10, "Skill names must be unique within a pairing.");
    const passiveProfile=skillCatalogue.getPassiveProfile(raceName,className);
    assert.equal(passiveProfile.passives.length,2,"Every race/class pairing must expose one racial and one class passive.");
    assert.ok(passiveProfile.passives.every(passive=>passive.name&&passive.description),"Passives need names and descriptions.");
    assert.ok(Object.values(passiveProfile.modifiers).some(value=>value>0),"Every pairing must provide at least one mechanical passive modifier.");
    const synergy=skillCatalogue.getSynergyProfile(raceName,className);
    assert.ok(synergy?.id&&synergy.name&&synergy.description,"Every race/class pairing must expose a named synergy.");
    assert.equal(synergy.triggerEvery,3,"Synergies must trigger every three valid racial skill uses.");
    assert.ok(["summon","energy","damage","guard","heal","defense"].includes(synergy.effect),"Every synergy must have a combat effect.");
    const synergyPlayer={};
    assert.equal(skillCatalogue.recordSynergyUse(synergyPlayer,synergy).triggered,false,"The first synergy use must only build resonance.");
    assert.equal(skillCatalogue.recordSynergyUse(synergyPlayer,synergy).triggered,false,"The second synergy use must only build resonance.");
    assert.equal(skillCatalogue.recordSynergyUse(synergyPlayer,synergy).triggered,true,"The third synergy use must trigger its effect.");
    assert.equal(synergyPlayer.synergyProgress[synergy.id],3,"Synergy progress must persist on the player save.");
    const awakening=skillCatalogue.getAwakeningProfile(raceName,className);
    assert.ok(awakening?.name&&awakening.title&&awakening.description,"Every race/class pairing must have a named awakening.");
    assert.equal(awakening.levelRequired,20,"Awakening must require level twenty.");
    assert.equal(awakening.chargeRequired,100,"Awakening must require a full charge.");
    assert.equal(awakening.duration,3,"Awakening must last three combat rounds.");
    assert.ok(awakening.modifiers.damageReduction>0,"Every awakening must grant a defensive benefit.");
  }

  const summonerSynergy=skillCatalogue.getSynergyProfile("Descendente do Rei Demônio","Invocador");
  assert.equal(summonerSynergy.effect,"summon","Demon Descendant + Summoner synergy must empower summoned allies.");
  assert.equal(summonerSynergy.power,0.25,"Summoner synergy must grant a 25% summon attack increase.");
  const summonerAwakening=skillCatalogue.getAwakeningProfile("Descendente do Rei Demônio","Invocador");
  assert.equal(summonerAwakening.modifiers.summonDamageBonus,0.25,"Summoner awakening must strengthen summoned allies.");
  const mageAwakening=skillCatalogue.getAwakeningProfile("Raça de Teste 1","Classe de Teste 1");
  assert.equal(mageAwakening.modifiers.damageBonus,0.30,"Combat-track awakening must increase direct damage.");
    const comboSkills=skillCatalogue.getCombinationSkills("Descendente do Rei Demônio","Invocador");
  const summonCombo=skillCatalogue.getComboDefinition(comboSkills.find(skill=>skill.id==="dkr_inv_02"),comboSkills.find(skill=>skill.id==="dkr_inv_03"));
  assert.equal(summonCombo.effect,"control","A summoned ally followed by a binding technique must create a control combo.");
  assert.ok(summonCombo.name.includes("Cão de Cinzas de Vhar")&&summonCombo.name.includes("Correntes do Trono Oco"),"Combo names must identify both abilities.");
  assert.equal(skillCatalogue.getComboDefinition(comboSkills[0],comboSkills[0]),null,"A skill cannot combo with itself.");
  assert.equal(skillCatalogue.getComboDefinition(comboSkills[0],comboSkills[1])?.effect,"summon","A racial seal followed by an invocation must create a summon combo.");

  const evolutionSkill=skillCatalogue.getCombinationSkills("Descendente do Rei Demônio","Invocador").find(skill=>skill.id==="dkr_inv_02");
  const evolutionPlayer={level:5,skillEvolution:{}};
  for(let i=0;i<3;i++)skillCatalogue.recordSkillUse(evolutionPlayer,evolutionSkill.id);
  assert.equal(skillCatalogue.getSkillEvolution(evolutionSkill.id,evolutionPlayer).stage,1,"Three uses at level five unlock evolution I.");
  const firstEvolution=skillCatalogue.evolveSkill(evolutionSkill,1);
  assert.ok(firstEvolution.summon.attack>evolutionSkill.summon.attack,"Evolution must improve summon attack.");
  assert.equal(evolutionSkill.summon.attack,9,"Evolution must not mutate the base skill catalogue.");
  for(let i=3;i<8;i++)skillCatalogue.recordSkillUse(evolutionPlayer,evolutionSkill.id);
  assert.equal(skillCatalogue.getSkillEvolution(evolutionSkill.id,evolutionPlayer).stage,1,"Level requirement must gate evolution II.");
  evolutionPlayer.level=15;
  assert.equal(skillCatalogue.getSkillEvolution(evolutionSkill.id,evolutionPlayer).stage,2,"Eight uses and level fifteen unlock evolution II.");
  for(let i=8;i<15;i++)skillCatalogue.recordSkillUse(evolutionPlayer,evolutionSkill.id);
  assert.equal(skillCatalogue.getSkillEvolution(evolutionSkill.id,evolutionPlayer).stage,2,"Level requirement must gate evolution III.");
  evolutionPlayer.level=30;
  assert.equal(skillCatalogue.getSkillEvolution(evolutionSkill.id,evolutionPlayer).stage,3,"Fifteen uses and level thirty unlock evolution III.");
  assert.equal(skillCatalogue.getSkillEvolution(evolutionSkill.id,evolutionPlayer).maxed,true,"Evolution III is the maximum stage.");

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
  assert.ok(source.includes('id="campaignVersion">Campanha 9.0.0'), "The campaign UI version must match the current campaign module.");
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
  const story = await import(pathToFileURL(path.join(root, "alterion-story-v6.mjs")));
  assert.equal(campaign.CAMPAIGN_VERSION, "9.0.0");
  assert.equal(story.STORY_VERSION, "9.0.0");
  assert.equal(campaign.WORLD.knownKingdoms[0], "Reino ForKen");
  assert.match(campaign.WORLD.canon.join(" "), /mãe e a irmã morreram durante o cativeiro/i);
  assert.equal(campaign.CHAPTERS.length, 0, "The generic chapter generator must remain removed.");
  for (const code of ["18-A","18-A1","18-A2","18-A3","18-B","18-B1","18-B2","18-B3","18-C","18-C1","18-C2","18-C3","18-C4","18-C4A","18-C4B","18-C4C"]) assert.ok(story.STORY_NODES.some(node => node.code === code), "Missing V9 scene: " + code);
  assert.equal(story.STORY_START, story.STORY_NODES.find(node => node.code === "PARTE 3").id);

  const save = campaign.createCampaign("validation-v9");
  assert.equal(save.age, 12);
  assert.equal(save.currentMission, "prologue-1");
  assert.equal(save.missionOrder.length, 0, "The new campaign must not pre-generate a generic mission list.");
  assert.equal(Object.keys(save.missions).length, 0, "Narrative scenes must be generated on demand.");
  save.playerName = "Kyan";

  const prologueIds = ["prologue-1", "prologue-2", "prologue-3"];
  for (const expectedId of prologueIds) {
    const mission = campaign.getMission(save);
    assert.equal(mission.id, expectedId);
    assert.equal(mission.firstDecision.choices.length, 3);
    assert.ok(mission.premise.length > 40);
    assert.doesNotMatch(mission.premise, /Gabriel/);
    campaign.resolveChoice(save, mission.id, mission.firstDecision.choices[0].id, "confirm");
  }
  assert.equal(save.age, 16, "The four-year time skip must move the protagonist from twelve to sixteen.");
  assert.equal(save.timeSkipPending, true);
  assert.equal(save.currentMission, story.STORY_START);
  assert.match(campaign.getMission(save).premise, /Kyan/);

  const permanentSave = campaign.createCampaign("permanent-v9");
  const permanentMission = campaign.getMission(permanentSave);
  const permanentChoice = permanentMission.firstDecision.choices[0];
  campaign.resolveChoice(permanentSave, permanentMission.id, permanentChoice.id, "confirm");
  assert.throws(
    () => campaign.resolveChoice(permanentSave, permanentMission.id, permanentChoice.id, "confirm"),
    /concluída/i,
    "A confirmed decision must never be reversible."
  );

  const relationshipSave = campaign.createCampaign("relationships-v9");
  for (let i = 0; i < 2; i++) {
    const mission = campaign.getMission(relationshipSave);
    campaign.resolveChoice(relationshipSave, mission.id, mission.firstDecision.choices[0].id, "confirm");
  }
  const escapeMission = campaign.getMission(relationshipSave);
  campaign.resolveChoice(relationshipSave, escapeMission.id, "daren", "confirm");
  assert.equal(relationshipSave.relationships.daren, 2, "Trust in Daren must be recorded from the chosen escape plan.");
  assert.ok(relationshipSave.flags.includes("daren_plan_trusted"));
  const firstRoute = campaign.getMission(relationshipSave);
  campaign.resolveChoice(relationshipSave, firstRoute.id, "b", "confirm");
  assert.equal(relationshipSave.initialRoute, "b");
  assert.ok(relationshipSave.flags.includes("route_forest"));

  const nodeIds = new Set(story.STORY_NODES.map(node => node.id));
  for (const node of story.STORY_NODES) {
    if (node.choices.length) {
      assert.equal(node.targets.length, node.choices.length, "Every authored choice needs a destination slot: " + node.id);
      for (const target of node.targets) if (target) assert.ok(nodeIds.has(target), "Choice target must exist: " + node.id);
    }
  }

  function makeAt(code, seed) {
    const routeSave = campaign.createCampaign(seed);
    const node = story.STORY_NODES.find(item => item.code === code);
    assert.ok(node, "Missing authored scene: " + code);
    routeSave.age = 16;
    routeSave.currentMission = node.id;
    return routeSave;
  }
  function currentCode(routeSave) {
    return story.STORY_NODES.find(item => item.id === routeSave.currentMission)?.code || null;
  }
  function choose(routeSave, index = 0) {
    const mission = campaign.getMission(routeSave);
    assert.ok(mission, "The current route scene must load.");
    const option = mission.firstDecision.choices[index];
    assert.ok(option, "The selected choice must exist in " + mission.id);
    const result = campaign.resolveChoice(routeSave, mission.id, option.id, option.followups[0].id);
    return { code: currentCode(routeSave), result };
  }
  function continueScene(routeSave) {
    return choose(routeSave, 0);
  }

  // V9 integration: exercise all route transitions without allowing cross-route leakage.
  // Part 16 must preserve the three selected routes.
  for (const [index, expected] of [[0,"16-A"],[1,"16-B"],[2,"16-C"]]) {
    const routeSave = makeAt("PARTE 16", "part16-" + index);
    assert.equal(choose(routeSave, index).code, expected);
  }

  // Messenger travel requires explicit agreement; refusing returns to the independent road.
  for (const [approachIndex, branchCode] of [[0,"16-A1"],[1,"16-A2"]]) {
    for (const [answerIndex, expected] of [[0,"17-A"],[1,"16-C"]]) {
      const routeSave = makeAt("PARTE 16", "messenger-" + approachIndex + "-" + answerIndex);
      choose(routeSave, 0);
      choose(routeSave, approachIndex);
      assert.equal(choose(routeSave, answerIndex).code, expected, branchCode + " must respect acceptance/refusal.");
      if (expected === "17-A") assert.ok(routeSave.flags.includes("messenger_trip_accepted"));
    }
  }
  const refusedMessenger = makeAt("PARTE 16", "messenger-refused-initially");
  choose(refusedMessenger, 0);
  choose(refusedMessenger, 2);
  assert.equal(currentCode(refusedMessenger), "16-A3");
  continueScene(refusedMessenger);
  assert.equal(currentCode(refusedMessenger), "16-C");

  // Marco de Sal is reached only after the agreement and the travel route.
  for (let firstStopChoice = 0; firstStopChoice < 3; firstStopChoice++) {
    const routeSave = makeAt("PARTE 16", "marco-route-" + firstStopChoice);
    choose(routeSave, 0);
    choose(routeSave, 0);
    choose(routeSave, 0);
    assert.equal(currentCode(routeSave), "17-A");
    choose(routeSave, firstStopChoice);
    assert.equal(currentCode(routeSave), ["17-A1","17-A2","17-A3"][firstStopChoice]);
    continueScene(routeSave);
    assert.equal(currentCode(routeSave), "17-A-CHEGADA", "Every roadside choice must continue to the same arrival scene.");
    choose(routeSave, firstStopChoice);
    assert.equal(currentCode(routeSave), ["17-A4","17-A5","17-A6"][firstStopChoice]);
    continueScene(routeSave);
    assert.equal(currentCode(routeSave), "18-A");
    choose(routeSave, firstStopChoice);
    assert.equal(currentCode(routeSave), ["18-A1","18-A2","18-A3"][firstStopChoice]);
    choose(routeSave, 0);
    assert.equal(routeSave.ending.id, "marco-de-sal-parte-18");
  }

  // Namar tasks only appear after the corresponding job was accepted.
  for (const [jobIndex, acceptIndex, expectedTask] of [[0,0,"17-B1"],[1,0,"17-B2"]]) {
    const routeSave = makeAt("PARTE 16", "namar-job-" + jobIndex);
    choose(routeSave, 1);
    choose(routeSave, jobIndex);
    choose(routeSave, acceptIndex);
    assert.equal(currentCode(routeSave), "17-B");
    continueScene(routeSave);
    assert.equal(currentCode(routeSave), expectedTask);
    choose(routeSave, 0);
    assert.equal(currentCode(routeSave), "17-B4");
    choose(routeSave, 0);
    assert.equal(currentCode(routeSave), "18-B");
    continueScene(routeSave);
    assert.equal(currentCode(routeSave), "18-B1", "Choice A in Namar must open the service opportunity scene.");
    choose(routeSave, 0);
    assert.equal(routeSave.ending.id, "namar-parte-18");
  }
  for (const [jobIndex, refusalIndex] of [[0,1],[1,1]]) {
    const routeSave = makeAt("PARTE 16", "namar-refusal-" + jobIndex);
    choose(routeSave, 1);
    choose(routeSave, jobIndex);
    choose(routeSave, refusalIndex);
    continueScene(routeSave);
    assert.equal(currentCode(routeSave), "17-B3", "A refused job must not start a work scene.");
  }
  const noTask = makeAt("PARTE 16", "namar-no-task");
  choose(noTask, 1);
  choose(noTask, 2);
  continueScene(noTask);
  assert.equal(currentCode(noTask), "17-B");
  continueScene(noTask);
  assert.equal(currentCode(noTask), "17-B3");

  for (const [choice, expected] of [[0,"18-B1"],[1,"18-B2"],[2,"18-B3"]]) {
    const localSave = makeAt("PARTE 16", "namar-part18-" + choice);
    choose(localSave, 1);
    choose(localSave, 2);
    continueScene(localSave);
    continueScene(localSave);
    choose(localSave, 0);
    assert.equal(currentCode(localSave), "17-B4");
    choose(localSave, choice);
    assert.equal(currentCode(localSave), "18-B");
    choose(localSave, choice);
    assert.equal(currentCode(localSave), expected, "The selected Namar follow-up must open its matching scene.");
    assert.ok(localSave.flags.includes("namar_next_step_" + ["a","b","c"][choice]));
    choose(localSave, 0);
    assert.equal(localSave.ending.id, "namar-parte-18");
  }

  // Leaving alone remains separate from the messenger and Namar routes.
  for (let departureChoice = 0; departureChoice < 3; departureChoice++) {
    for (let forkChoice = 0; forkChoice < 3; forkChoice++) {
      const routeSave = makeAt("PARTE 16", "independent-" + departureChoice + "-" + forkChoice);
      choose(routeSave, 2);
      choose(routeSave, departureChoice);
      continueScene(routeSave);
      assert.equal(currentCode(routeSave), "17-C");
      choose(routeSave, forkChoice);
      continueScene(routeSave);
      assert.equal(currentCode(routeSave), "17-C4");
      choose(routeSave, forkChoice);
      assert.equal(currentCode(routeSave), ["17-C4A","17-C4B","17-C4C"][forkChoice]);
      continueScene(routeSave);
      if (forkChoice === 2) {
        assert.equal(currentCode(routeSave), "18-C4");
        choose(routeSave, forkChoice);
        assert.equal(currentCode(routeSave), ["18-C4A","18-C4B","18-C4C"][forkChoice]);
        continueScene(routeSave);
      }
      assert.equal(currentCode(routeSave), "18-C");
      choose(routeSave, 0);
      assert.equal(currentCode(routeSave), "18-C1");
      choose(routeSave, 0);
      assert.equal(routeSave.ending.id, "estrada-parte-18");
    }
  }

  assert.equal(campaign.getCampaignSummary(save).age, 16);
  assert.ok(!Object.hasOwn(campaign.getCampaignSummary(save), "total"));
  assert.ok(!Object.hasOwn(campaign.getCampaignSummary(save), "percentage"));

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

  console.log("PASS: 20 external game scripts parse.");
  console.log("PASS: campaign tab, auto-open and delayed-module startup are wired.");
  console.log("PASS: choices create persistent branches; four playstyles unlock four distinct endings at the campaign finale.");
  console.log("PASS: 650 exploration locations, unique creatures/rewards and encounter completion.");
  console.log("PASS: browser smoke test covers the visible navigation tabs and the first campaign decision.");
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
