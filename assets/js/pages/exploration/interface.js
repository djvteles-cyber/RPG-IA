/* Original script id: alterion-exploration-system */
(()=>{ import("../../../../alterion-exploration.mjs").then(({LOCATIONS,EQUIPMENT,SLOTS,COUNTS,ensureProgress,totalEquipmentStats,equip,unequip,explore,startEncounter,resolveEncounter,retreatEncounter,getCounts})=>{
 const $=id=>document.getElementById(id);
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 const nav=document.querySelector(".nav");
 if(!nav||document.getElementById("tab-exploration"))return;
 const navButton=nav.querySelector('[data-tab="exploration"]')||document.createElement("button");
 if(!navButton.parentNode){navButton.dataset.tab="exploration";navButton.textContent="✧ Exploração";nav.append(navButton);}
 const section=document.createElement("section");section.className="tabs";section.id="tab-exploration";
 section.innerHTML=`
 <div class="panel">
  <div class="eyebrow">Além da campanha principal</div><h2>Exploração de Alterion</h2>
  <p class="muted">A exploração é opcional: há 650 locais para descobrir, cada um com seus próprios desafios e recompensas.</p>
  <div class="stats" id="exploreCounts"></div>
  <div class="formgrid"><div><label for="exploreType">Tipo de local</label><select id="exploreType"><option value="all">Todos os locais</option><option value="mysterious">Locais misteriosos · 50</option><option value="caves">Cavernas · 100</option><option value="dungeons">Masmorras · 200</option><option value="ruins">Ruínas antigas · 300</option></select></div><div><label for="exploreSearch">Buscar por local, criatura ou reino</label><input id="exploreSearch" placeholder="Digite para pesquisar..."></div></div>
  <div id="activeEncounterPanel"></div><div id="exploreList"></div><div class="row"><span id="explorePageInfo" class="tiny muted"></span><button id="exploreMore">Mostrar mais locais</button></div>
 </div>`;
 document.querySelector(".main").append(section);
 const inventory=document.getElementById("tab-inventory");
 if(inventory){
   const gearPanel=document.createElement("div");gearPanel.className="panel";gearPanel.innerHTML='<div class="eyebrow">Equipamentos em uso</div><h2>O que está equipado</h2><div id="inventoryGear"></div>';
   inventory.prepend(gearPanel);
 }
 const status=document.getElementById("tab-character");
 if(status){
   const sumPanel=document.createElement("div");sumPanel.className="panel";sumPanel.innerHTML='<div class="eyebrow">Atributos com equipamentos</div><h2>Atributos com equipamentos</h2><div id="attributeTotals"></div>';
   status.append(sumPanel);
 }
 let page=1, pageSize=30, filter="all", query="";
 function current(){return window.ALTERION_GAME_BRIDGE?.getState?.()||null;}
 function statsMarkup(p){
   const bonus=totalEquipmentStats(p),base=p.stats||{};
   const keys=Array.from(new Set([...Object.keys(base),...Object.keys(bonus)])).sort();
   const names={strength:"Força",agility:"Agilidade",intellect:"Intelecto",vitality:"Vitalidade",charisma:"Carisma",perception:"Percepção",luck:"Sorte",attack:"Ataque",defense:"Defesa"};
   return '<div class="entry"><b>Resumo dos atributos</b><p class="muted tiny">Veja como os equipamentos mudam seus atributos, ataque e defesa.</p></div>'+keys.map(k=>'<div class="entry"><div class="row"><b>'+(names[k]||esc(k))+'</b><b class="goldtext">'+((base[k]||0)+(bonus[k]||0))+'</b></div><p>Base: '+(base[k]||0)+' · Equipamentos: +'+(bonus[k]||0)+' · Total: <b>' + ((base[k]||0)+(bonus[k]||0))+'</b></p></div>').join("");
 }
 function gearMarkup(p){
   ensureProgress(p);
   return SLOTS.map(([slot,label])=>{
     const id=p.gear[slot],item=id?EQUIPMENT[id]:null;
     return '<div class="entry"><div class="row"><b>'+label+'</b><span class="tag">'+(item?item.rarity:"Vazio")+'</span></div><p>'+(item?esc(item.name)+' · '+Object.entries(item.stats).map(([k,v])=>k+' +'+v).join(' · '):'<span class="muted">Nenhum equipamento neste espaço.</span>')+'</p>'+(item?'<button data-unequip-slot="'+slot+'">Desequipar</button>':'')+'</div>';
   }).join("");
 }
 function inventoryMarkup(p){
   const gearIds=new Set(Object.values(p.gear||{}).filter(Boolean));
   const items=(p.inventory||[]).filter(x=>x.qty>0);
   return items.map(x=>{
     const def=EQUIPMENT[x.item];
     if(def){
       const equipped=gearIds.has(x.item);
       return '<div class="entry"><div class="row"><b>'+esc(def.name)+'</b><span class="tag">'+esc(def.rarity)+'</span></div><p>'+esc(def.slotLabel)+' · '+Object.entries(def.stats).map(([k,v])=>k+' +'+v).join(' · ')+'</p><button data-equip-gear="'+x.item+'" '+(equipped?'disabled':'')+'>'+(equipped?'Equipado':'Equipar')+'</button></div>';
     }
     const defBase=window.ALTERION_GAME_BRIDGE?.getState?.()&&window.MYTHOS_GAME_DATA?.items?.[x.item];
     const name=defBase?.name||({bread:"Pão de viagem",water:"Água potável",herb:"Ervas medicinais",bandage:"Atadura",iron:"Minério de ferro",wood:"Madeira tratada",leather:"Couro curtido",sword:"Espada de guarda"}[x.item]||x.item);
     return '<div class="entry row"><div><b>'+esc(name)+'</b><p>Quantidade: '+x.qty+'</p></div>'+(["bread","water","herb","bandage"].includes(x.item)?'<button data-use="'+x.item+'">Usar</button>':x.item==="sword"?'<button data-equip="'+x.item+'">Equipar</button>':'')+'</div>';
   }).join("")||'<p class="muted">Sua mochila está vazia.</p>';
 }
 function renderLocations(){
   const p=current();if(!p)return;
   const progress=ensureProgress(p),done=new Set(progress.completed);
   const filtered=LOCATIONS.filter(x=>(filter==="all"||x.kind===filter)&&(!query||(x.name+" "+x.creature.name+" "+x.region).toLowerCase().includes(query)));
   const visible=filtered.slice(0,page*pageSize);
   const activeId=progress.activeSite;
   const encounter=progress.encounter;
   const activeSite=activeId?LOCATIONS.find(x=>x.id===activeId):null;
   $("activeEncounterPanel").innerHTML=activeSite&&encounter?'<div class="entry"><div class="eyebrow">Exploração em andamento</div><h3>'+esc(activeSite.name)+' · '+esc(activeSite.creature.name)+'</h3><p>Energia da criatura: '+encounter.hp+'/'+encounter.maxHp+' · Sua vida: '+p.hp+'/'+p.maxHp+'</p><div class="row"><button data-encounter-action="attack">Atacar</button><button data-encounter-action="skill">Técnica (15 de energia)</button><button data-encounter-action="guard">Defender</button><button data-encounter-retreat="1">Recuar</button></div></div>':'';
   $("exploreList").innerHTML=visible.map(x=>{
     const complete=done.has(x.id),isActive=activeId===x.id,blocked=!!activeId&&!isActive;
     return '<article class="entry"><div class="row"><b>'+esc(x.name)+'</b><span class="tag">'+esc(x.kindLabel)+' · Perigo '+x.danger+'/10</span></div><p>'+esc(x.region)+' · Criatura: <b>'+esc(x.creature.name)+'</b> ('+esc(x.creature.kind)+')</p><p>'+esc(x.description)+' Desafio: '+esc(x.challenge)+'.</p><p>Habilidade: '+esc(x.creature.ability)+' · Ponto fraco: '+esc(x.creature.weakness)+' · Comportamento: '+esc(x.creature.temperament)+'.</p><p>Recompensa: <b>'+esc(x.reward.name)+'</b> · '+esc(x.reward.rarity)+' · '+esc(x.reward.slotLabel)+'</p><button data-explore-site="'+x.id+'" '+(complete||blocked||isActive?'disabled':'')+'>'+(complete?'Local já explorado':isActive?'Confronto em andamento':blocked?'Conclua a exploração atual':'Começar a exploração')+'</button></article>';
   }).join("")||'<p class="muted">Nenhum local corresponde à pesquisa.</p>';
   $("explorePageInfo").textContent="Exibindo "+visible.length+" de "+filtered.length+" locais";
   $("exploreMore").classList.toggle("hidden",visible.length>=filtered.length);
   const c=getCounts(p);
   $("exploreCounts").innerHTML=[["Locais misteriosos",c.mysterious],["Cavernas",c.caves],["Masmorras",c.dungeons],["Ruínas antigas",c.ruins],["Concluídos",c.completed]].map(([k,v])=>'<div class="stat"><span class="tiny muted">'+k+'</span><b>'+v+'</b></div>').join("");
 }
 function refresh(){
   const s=window.ALTERION_GAME_BRIDGE?.getState?.();if(!s?.player)return;
   const p=s.player;ensureProgress(p);
   if($("inventoryGear"))$("inventoryGear").innerHTML=gearMarkup(p);
   if($("items"))$("items").innerHTML=inventoryMarkup(p);
   if($("attributeTotals"))$("attributeTotals").innerHTML=statsMarkup(p);
   renderLocations();
 }
 function switchTab(){
   document.querySelectorAll(".tabs").forEach(x=>x.classList.remove("active"));
   document.querySelectorAll("[data-tab]").forEach(x=>x.classList.remove("active"));
   $("tab-exploration").classList.add("active");navButton.classList.add("active");
 }
 navButton.addEventListener("click",switchTab);
 $("exploreType").addEventListener("change",e=>{filter=e.target.value;page=1;renderLocations();});
 $("exploreSearch").addEventListener("input",e=>{query=e.target.value.trim().toLowerCase();page=1;renderLocations();});
 $("exploreMore").addEventListener("click",()=>{page++;renderLocations();});
 document.addEventListener("click",e=>{
   const b=e.target.closest("button");if(!b)return;
   const s=current();if(!s?.player)return;
   if(b.dataset.exploreSite){
     const result=startEncounter(s.player,b.dataset.exploreSite);
     window.ALTERION_GAME_BRIDGE.say("Exploração",result.message);window.ALTERION_GAME_BRIDGE.persist();refresh();
   }else if(b.dataset.encounterAction){
     const result=resolveEncounter(s.player,b.dataset.encounterAction);
     window.ALTERION_GAME_BRIDGE.say("Exploração",result.message);window.ALTERION_GAME_BRIDGE.render();window.ALTERION_GAME_BRIDGE.persist();refresh();
   }else if(b.dataset.encounterRetreat){
     const result=retreatEncounter(s.player);
     window.ALTERION_GAME_BRIDGE.say("Exploração",result.message);window.ALTERION_GAME_BRIDGE.persist();refresh();
   }else if(b.dataset.equipGear){
     const result=equip(s.player,b.dataset.equipGear);
     window.ALTERION_GAME_BRIDGE.say("Equipamento",result.message);window.ALTERION_GAME_BRIDGE.persist();refresh();
   }else if(b.dataset.unequipSlot){
     const result=unequip(s.player,b.dataset.unequipSlot);
     window.ALTERION_GAME_BRIDGE.say("Equipamento",result.message);window.ALTERION_GAME_BRIDGE.persist();refresh();
   }
 });
 window.ALTERION_EQUIPMENT_BONUS=player=>totalEquipmentStats(player);
 const originalRender=window.render;
 if(typeof originalRender==="function")window.render=function(){originalRender();refresh();};
 const originalStart=window.start,originalLoad=window.load;
 if(typeof originalStart==="function")window.start=function(){const result=originalStart();if(result!==false)refresh();return result;};
 if(typeof originalLoad==="function")window.load=function(){const result=originalLoad();if(result!==false)refresh();return result;};
 const originalCombat=window.MYTHOS_COMBAT_BRIDGE;
 
 window.ALTERION_EXPLORATION={version:"1.0.0",counts:COUNTS,locations:LOCATIONS,equipment:EQUIPMENT,refresh};
}); })();
