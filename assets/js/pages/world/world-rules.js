(() => {
  const prevCreate=M.create, prevMigrate=M.migrate, prevLoad=M.load;
  const prevExplore=M.explore, prevTravel=M.travel, prevRest=M.rest, prevTalk=M.talk;
  const prevUse=M.useItem, prevCombat=M.combat;
  const $s=id=>document.getElementById(id);
  const clampS=(v,min,max)=>Math.max(min,Math.min(max,v));
  const safeDefaults=s=>{
    s.needs||={hunger:100,thirst:100};
    s.needs.hunger=clampS(Number(s.needs.hunger??100),0,100);
    s.needs.thirst=clampS(Number(s.needs.thirst??100),0,100);
    s.camp||={lastDay:0,camps:0};
    s.world.timeOfDay||="Manhã";
    if(!s.world.weather)s.world.weather="Claro";
    return s;
  };
  const addWaterData=()=>{
    M.DATA.items.water={name:"Água potável",price:4,type:"consumable",effect:{energy:0}};
  };
  addWaterData();
  function migrateSurvival(s){
    safeDefaults(s);
    s.meta||={};
    s.meta.migrations=Array.isArray(s.meta.migrations)?s.meta.migrations:[];
    if(!s.meta.migrations.includes("survival-v1")){
      if(!s.player.inventory.some(x=>x.item==="water"))s.player.inventory.push({item:"water",qty:2});
      s.meta.migrations.push("survival-v1");
    }
    for(const market of Object.values(s.world.markets||{}))market.water??=8;
    return s;
  }
  M.create=function(opts){
    const s=safeDefaults(prevCreate(opts));
    s.player.inventory.push({item:"water",qty:2});
    s.meta.migrations=Array.isArray(s.meta.migrations)?s.meta.migrations:[];
    s.meta.migrations.push("survival-v1");
    for(const market of Object.values(s.world.markets||{}))market.water??=8;
    return s;
  };
  M.migrate=function(s){return migrateSurvival(prevMigrate(s));};
  M.load=function(raw){return migrateSurvival(prevLoad(raw));};
  function consumeNeeds(s,kind){
    if(!s||s._silentAgents)return;
    safeDefaults(s);
    const costs={explore:[8,10],travel:[10,12],rest:[5,7],combat:[3,4],talk:[1,1]};
    const [food,water]=costs[kind]||[1,1];
    s.needs.hunger=clampS(s.needs.hunger-food,0,100);
    s.needs.thirst=clampS(s.needs.thirst-water,0,100);
    if(s.needs.hunger===0||s.needs.thirst===0){
      s.player.hp=clampS(s.player.hp-2,1,s.player.maxHp);
      if(!s._silentAgents){s.journal.unshift({day:s.player.day,text:"Sobrevivência: a falta de "+(s.needs.hunger===0&&s.needs.thirst===0?"comida e água":s.needs.hunger===0?"comida":"água")+" está enfraquecendo você."});s.journal=s.journal.slice(0,80);}
    }
    if(s.needs.hunger<25||s.needs.thirst<25)s.player.energy=clampS(s.player.energy-2,0,s.player.maxEnergy);
  }
  M.talk=function(s,...args){const r=prevTalk(s,...args);if(!/Essa pessoa não está aqui/.test(r))consumeNeeds(s,"talk");return r;};
  M.explore=function(s){const before=s.player.day;const r=prevExplore(s);if(s.player.day>before)consumeNeeds(s,"explore");return r;};
  M.travel=function(s,to){const before=s.player.region,r=prevTravel(s,to);if(s.player.region!==before){consumeNeeds(s,"travel");if(["Chuva","Ventos fortes"].includes(s.world.weather))s.player.energy=clampS(s.player.energy-3,0,s.player.maxEnergy);}return r;};
  M.rest=function(s){const r=prevRest(s);consumeNeeds(s,"rest");return r;};
  M.combat=function(s,...args){const active=!!s.combat;const r=prevCombat(s,...args);if(active&&!/Energia insuficiente/i.test(r))consumeNeeds(s,"combat");return r;};
  M.useItem=function(s,item){
    const r=prevUse(s,item);
    if(!/Item não utilizável/.test(r)){
      safeDefaults(s);
      if(item==="bread")s.needs.hunger=clampS(s.needs.hunger+35,0,100);
      if(item==="water")s.needs.thirst=clampS(s.needs.thirst+45,0,100);
      if(item==="herb"||item==="bandage")s.needs.hunger=clampS(s.needs.hunger+2,0,100);
    }
    return r;
  };
  function camp(s){
    safeDefaults(s);
    if(s.camp.lastDay===s.player.day)return "Você já montou acampamento hoje.";
    const find=id=>s.player.inventory.find(x=>x.item===id&&x.qty>0);
    const wood=find("wood"),bread=find("bread"),water=find("water");
    if(!wood||!bread||!water)return "Para acampar, você precisa de 1 madeira, 1 pão e 1 água potável.";
    for(const x of [wood,bread,water])x.qty--;
    s.player.inventory=s.player.inventory.filter(x=>x.qty>0);
    s.needs.hunger=clampS(s.needs.hunger+25,0,100);
    s.needs.thirst=clampS(s.needs.thirst+30,0,100);
    s.player.energy=clampS(s.player.energy+25,0,s.player.maxEnergy);
    s.player.hp=clampS(s.player.hp+8,0,s.player.maxHp);
    s.camp.lastDay=s.player.day;s.camp.camps++;
    s.journal.unshift({day:s.player.day,text:"Você montou um acampamento, preparou suprimentos e recuperou parte das forças."});
    return "Acampamento pronto. Você recuperou um pouco de vida, energia e disposição.";
  }
  const nav=document.querySelector(".nav");
  const btn=document.createElement("button");btn.dataset.tab="survival";btn.textContent="♨ Sobrevivência";nav.appendChild(btn);
  const panel=document.createElement("section");panel.className="tabs";panel.id="tab-survival";
  panel.innerHTML='<div class="panel"><div class="eyebrow">Necessidades do aventureiro</div><h2>Fome e sede</h2><p class="muted">Explorar, viajar e lutar consomem suprimentos. Comida e água ajudam a manter sua energia.</p><div id="needsBoard"></div></div><div class="panel"><div class="eyebrow">Preparação</div><h2>Montar acampamento</h2><p class="muted">Consome 1 madeira, 1 pão e 1 água. Recupera parte da vida, energia, fome e sede. Só pode ser montado uma vez por dia.</p><button id="campNow" class="primary">Montar acampamento</button><div id="campStatus" class="tiny muted" style="margin-top:10px"></div></div><div class="panel"><h3>Condições do ambiente</h3><div id="environmentBoard"></div></div>';
  const journal=document.getElementById("tab-journal");journal.parentNode.insertBefore(panel,journal.nextSibling);
  btn.addEventListener("click",()=>{document.querySelectorAll(".tabs").forEach(x=>x.classList.remove("active"));document.querySelectorAll("[data-tab]").forEach(x=>x.classList.remove("active"));panel.classList.add("active");btn.classList.add("active");renderSurvival();});
  function meter(label,value){
    const color=value<25?"#e47c83":value<50?"#d9b66b":"#63cda0";
    const amount=Math.max(0,Math.min(100,Number(value)||0));
    return '<div class="entry"><div class="row"><b>'+label+'</b><strong>'+amount+'/100</strong></div><div class="meter" role="progressbar" aria-label="'+label+'" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+amount+'" aria-valuetext="'+amount+' de 100"><i aria-hidden="true" style="width:'+amount+'%;background:'+color+'"></i></div></div>';
  }
  function renderSurvival(){
    if(!state)return;safeDefaults(state);
    $s("needsBoard").innerHTML=meter("Fome",state.needs.hunger)+meter("Sede",state.needs.thirst)+
      '<div class="row"><span class="tiny muted">Suprimentos na mochila</span><span class="tag">Pães: '+(state.player.inventory.find(x=>x.item==="bread")?.qty||0)+' · Águas: '+(state.player.inventory.find(x=>x.item==="water")?.qty||0)+'</span></div>'+
      '<p class="tiny muted">Use pão e água na mochila para aliviar a fome e a sede.</p>';
    const phase=["Madrugada","Manhã","Tarde","Noite"][state.world.tick%4];
    state.world.timeOfDay=phase;
    $s("environmentBoard").innerHTML='<div class="entry"><b>Período:</b> '+phase+'</div><div class="entry"><b>Clima:</b> '+esc(state.world.weather)+'</div><div class="entry"><b>Região:</b> '+esc(M.DATA.regions[state.player.region].name)+'</div><div class="entry"><b>Risco local:</b> '+M.DATA.regions[state.player.region].danger+'/5</div>';
    $s("campStatus").textContent=state.camp.lastDay===state.player.day?"Acampamento já utilizado neste dia.":"Acampamento disponível hoje.";
    $s("campNow").disabled=state.camp.lastDay===state.player.day;
  }
  $s("campNow").addEventListener("click",()=>{const result=camp(state);say("Sobrevivência",result);render();renderSurvival();persist();});
  const previousRender=render;
  render=function(){previousRender();renderSurvival();};
  renderSurvival();
})();
