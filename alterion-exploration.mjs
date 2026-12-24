/**
 * ALTERION — Exploração opcional e equipamento
 * 650 locais catalogados: 50 misteriosos, 100 cavernas, 200 masmorras e 300 ruínas.
 * Cada local tem criatura, recompensa e equipamento próprios, com geração determinística.
 */
export const EXPLORATION_VERSION = "1.0.0";
export const COUNTS = { mysterious: 50, caves: 100, dungeons: 200, ruins: 300, total: 650 };
export const SLOTS = [
  ["weapon","Arma"],["offhand","Mão secundária"],["helmet","Capacete"],
  ["chest","Peitoral"],["gloves","Luvas"],["legs","Calças"],
  ["boots","Botas"],["amulet","Amuleto"],["ring1","Anel I"],["ring2","Anel II"]
];
const regions = ["Ruínas da Cidade Natal","Estrada dos Sobreviventes","Posto do Reino de Ferro","Território das Salinas","Costa das Ruínas","Arquivo dos Dez Reinos","Terras do Norte","Torre Rubra","Domínio Celestial","Reino Infernal"];
const a = ["Velado","Antigo","Silencioso","Partido","Esquecido","Prismático","Submerso","Suspenso","Adormecido","Errante","Lunar","Solar","Rúnico","Espectral","Cristalino","Dourado","Obsidiano","Nebuloso","Sepultado","Vivo","Ecoante","Invertido","Sagrado","Abissal","Erradicado"];
const n = ["Observatório","Jardim","Santuário","Labirinto","Refúgio","Arquivo","Pórtico","Bastião","Altar","Mosteiro","Farol","Anfiteatro","Sepulcro","Salão","Templo","Entreposto","Círculo","Aqueduto","Palácio","Viveiro","Campanário","Portal","Mirante","Cofre","Pavilhão"];
const creatureA = ["Brumoso","Ferroviário","Rubro","Azul","Pálido","Rachado","Luminar","Sombrio","Vesperal","Rúnico","Salino","Ígneo","Glacial","Vazio","Dourado","Verdejante","Astral","Abissal","Errante","Silvestre","Cristalino","Tempestuoso","Mecânico","Ancestral","Prateado","Ecoante"];
const creatureN = ["Vigia","Rastejante","Guardião","Sentinela","Predador","Oráculo","Colosso","Tecelão","Devorador","Espectro","Basilisco","Quimera","Golem","Corcel","Corvo","Draco","Aranha","Cervo","Lobo","Serpe","Mímico","Elemental","Fênix","Hidra","Tritão"];
const itemA = ["da Aurora","do Crepúsculo","das Marés","do Eclipse Vermelho","da Bruma","das Raízes","da Estrada","das Cinzas","do Firmamento","do Abismo","dos Sobreviventes","dos Ecos","da Tempestade","da Geada","da Forja","do Sal","das Estrelas","dos Dez Reinos","do Eclipse Vermelho","do Horizonte"];
const itemN = ["Limiar","Juramento","Vigília","Renascimento","Silêncio","Errância","Alvorada","Equilíbrio","Último Eco","Caminho","Reflexo","Vínculo","Segredo","Farol","Legado","Enigma","Sussurro","Destino","Fragmento","Pacto"];
const rarity = ["Incomum","Raro","Épico","Lendário","Relíquia"];
const slotStats = {
 weapon:["strength","agility"],offhand:["vitality","perception"],helmet:["intellect","perception"],
 chest:["vitality","strength"],gloves:["agility","strength"],legs:["vitality","agility"],
 boots:["agility","perception"],amulet:["intellect","charisma"],ring1:["charisma","intellect"],ring2:["perception","vitality"]
};
const slotNames = Object.fromEntries(SLOTS);
const pad = x => String(x).padStart(3,"0");
const pick = (arr,seed) => arr[((seed % arr.length)+arr.length)%arr.length];
const build = (kind,count,offset) => Array.from({length:count},(_,i)=>{
  const id = offset+i+1, seed=id*37+offset*11;
  const title = kind==="mysterious" ? "Local Misterioso" : kind==="caves" ? "Caverna" : kind==="dungeons" ? "Masmorra" : "Ruína";
  const name = title+" "+pick(a,seed)+" "+pick(n,seed*3)+" "+pad(i+1);
  const creature = pick(creatureA,seed*5)+" "+pick(creatureN,seed*7)+" "+pad(id);
  const slot = SLOTS[seed%SLOTS.length][0];
  const tier = Math.min(5,1+Math.floor(i/(count/5)));
  const stats = {};
  const pair=slotStats[slot];
  stats[pair[0]]=tier*2+(seed%4);
  stats[pair[1]]=tier+(seed%3);
  if(slot==="weapon")stats.attack=tier*2+(seed%4);
  else stats.defense=(["helmet","offhand","chest","gloves","legs","boots"].includes(slot)?tier*2+(seed%3):tier+(seed%2));
  if(seed%4===0)stats[pick(["charisma","vitality","intellect","perception","agility","strength"],seed*9)]=1+tier;
  const lootName = pick(itemN,seed*13)+" "+pick(itemA,seed*17)+" · "+pad(id);
  return {
    id:"site_"+pad(id), index:i+1, kind, kindLabel:title, name,
    region:pick(regions,seed*19), danger:Math.min(10,1+(seed%10)),
    creature:{name:creature,kind:pick(["Bestial","Arcano","Elemental","Espiritual","Mecânico","Dracônico","Feérico","Abissal"],seed*23),temperament:pick(["territorial","vigilante","ilusório","errante","protetor","imprevisível"],seed*29),ability:pick(["pulso de cristal","passo entre sombras","canto desorientador","barreira rúnica","sopro de névoa","salto dimensional","aura gravitacional","eco paralisante"],seed*43),weakness:pick(["luz constante","som harmônico","símbolos antigos","correntes de água","vento puro","minerais condutores","calor moderado","silêncio absoluto"],seed*47)},
    description:name+" guarda marcas de "+pick(["ecos de uma era esquecida","fenômenos de luz e gravidade","inscrições que mudam com a presença","uma arquitetura impossível","um antigo pacto local","fragmentos do Eclipse Vermelho"],seed*31)+" e pistas sobre a criatura que protege o lugar.",
    challenge:"Seu objetivo é "+pick(["decifrar o mecanismo central","encontrar a passagem oculta","resolver o enigma das inscrições","enfrentar o guardião do local","reunir três selos espalhados","restaurar o mecanismo antigo"],seed*41)+" em "+name+".",
    reward:{id:"gear_"+pad(id),name:lootName,rarity:pick(rarity,tier*7+seed),slot,slotLabel:slotNames[slot],stats,value:35+tier*55,description:"Equipamento encontrado em "+name+"."},
    discovered:false
  };
});
export const LOCATIONS = [
  ...build("mysterious",50,0),...build("caves",100,50),
  ...build("dungeons",200,150),...build("ruins",300,350)
];
export const LOCATION_BY_ID = Object.fromEntries(LOCATIONS.map(x=>[x.id,x]));
export const EQUIPMENT = Object.fromEntries(LOCATIONS.map(x=>[x.reward.id,{...x.reward,type:"equipment"}]));
export function ensureProgress(player){
  player.exploration ||= { found:[], completed:[], claimed:[], activeSite:null, encounter:null };
  player.gear ||= Object.fromEntries(SLOTS.map(([id])=>[id,null]));
  player.inventory ||= [];
  player.baseStats ||= null;
  return player.exploration;
}
export function totalEquipmentStats(player){
  const totals={strength:0,agility:0,intellect:0,vitality:0,charisma:0,perception:0,luck:0,attack:0,defense:0};
  for(const id of Object.values(player.gear||{})){
    const item=EQUIPMENT[id]; if(!item)continue;
    for(const [key,value] of Object.entries(item.stats))totals[key]=(totals[key]||0)+value;
  }
  return totals;
}
export function equip(player,itemId){
  const item=EQUIPMENT[itemId];
  if(!item)return {ok:false,message:"Não encontrei esse equipamento."};
  const owned=player.inventory.find(x=>x.item===itemId&&x.qty>0);
  if(!owned)return {ok:false,message:"Esse equipamento não está na sua mochila."};
  ensureProgress(player);
  const slot=item.slot==="ring1"||item.slot==="ring2"?item.slot:item.slot;
  player.gear[slot]=itemId;
  return {ok:true,message:item.name+" equipado em "+item.slotLabel+"."};
}
export function unequip(player,slot){
  ensureProgress(player);
  if(!Object.hasOwn(player.gear,slot)||!player.gear[slot])return {ok:false,message:"Não há equipamento neste espaço."};
  const item=player.gear[slot]; player.gear[slot]=null;
  return {ok:true,message:(EQUIPMENT[item]?.name||"Equipamento")+" removido."};
}
export function explore(player,siteId){
  const site=LOCATION_BY_ID[siteId]; if(!site)return {ok:false,message:"Não encontrei esse local."};
  const progress=ensureProgress(player);
  if(progress.completed.includes(siteId))return {ok:false,message:"Você já explorou esse lugar."};
  progress.found.push(siteId); progress.completed.push(siteId); progress.claimed.push(site.reward.id);
  const existing=player.inventory.find(x=>x.item===site.reward.id);
  if(existing)existing.qty++; else player.inventory.push({item:site.reward.id,qty:1});
  player.gold=(player.gold||0)+Math.round(site.reward.value*.15);
  return {ok:true,site,reward:site.reward,message:"Local explorado: "+site.name+". Recompensa: "+site.reward.name+"."};
}

export function startEncounter(player,siteId){
  const site=LOCATION_BY_ID[siteId]; if(!site)return {ok:false,message:"Local não encontrado."};
  const progress=ensureProgress(player);
  if(progress.completed.includes(siteId))return {ok:false,message:"Você já concluiu este local."};
  if(progress.activeSite)return {ok:false,message:"Termine ou encerre a exploração atual antes de começar outra."};
  progress.activeSite=siteId;
  const hp=24+site.danger*13;
  progress.encounter={hp,maxHp:hp,attack:3+site.danger*2};
  if(!progress.found.includes(siteId))progress.found.push(siteId);
  return {ok:true,site,message:"Você encontrou "+site.creature.name+". Supere o desafio para conquistar a recompensa."};
}
export function resolveEncounter(player,action="attack"){
  const progress=ensureProgress(player),site=LOCATION_BY_ID[progress.activeSite],enemy=progress.encounter;
  if(!site||!enemy)return {ok:false,message:"Não há nenhuma criatura para enfrentar agora."};
  const bonus=totalEquipmentStats(player),strength=(player.stats?.strength||0)+(bonus.strength||0),intellect=(player.stats?.intellect||0)+(bonus.intellect||0);
  let damage=0,incoming=enemy.attack;
  if(action==="skill"){
    if((player.energy||0)<15)return {ok:false,message:"Você não tem energia suficiente para usar essa técnica."};
    player.energy-=15;damage=12+intellect*2+(bonus.attack||0);
  }else if(action==="guard"){
    incoming=Math.max(1,Math.ceil(incoming*.3));
  }else{
    damage=5+strength*1.4+(bonus.attack||0);
  }
  enemy.hp-=damage;
  if(enemy.hp<=0){
    const reward=site.reward;
    const own=player.inventory.find(x=>x.item===reward.id);
    if(own)own.qty++;else player.inventory.push({item:reward.id,qty:1});
    player.gold=(player.gold||0)+Math.round(reward.value*.15);
    progress.completed.push(site.id);progress.claimed.push(reward.id);
    progress.activeSite=null;progress.encounter=null;
    return {ok:true,won:true,site,reward,message:"Você venceu o confronto em "+site.name+". Você conquistou "+reward.name+"."};
  }
  incoming=Math.max(1,Math.ceil(incoming/(1+(bonus.defense||0)*.05)));
  player.hp=Math.max(1,(player.hp||1)-incoming);
  return {ok:true,won:false,site,enemyHp:enemy.hp,maxHp:enemy.maxHp,message:"Você causou "+Math.max(0,Math.floor(damage))+" de dano. "+site.creature.name+" ainda tem "+enemy.hp+"/"+enemy.maxHp+" de energia. Você recebeu "+incoming+" de dano."};
}
export function retreatEncounter(player){
  const progress=ensureProgress(player);
  if(!progress.activeSite)return {ok:false,message:"Você não está em uma exploração ativa."};
  progress.activeSite=null;progress.encounter=null;
  return {ok:true,message:"Você recuou. Pode voltar a esse lugar quando estiver pronto."};
}

export function getCounts(player){
  const done=new Set(player?.exploration?.completed||[]);
  return { ...COUNTS, completed:done.size, remaining:COUNTS.total-done.size,
    byKind:Object.fromEntries(["mysterious","caves","dungeons","ruins"].map(k=>[k,{total:LOCATIONS.filter(x=>x.kind===k).length,completed:LOCATIONS.filter(x=>x.kind===k&&done.has(x.id)).length}])) };
}
