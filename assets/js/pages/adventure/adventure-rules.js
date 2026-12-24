(() => {
  const oldCreate=M.create, oldMigrate=M.migrate, oldLoad=M.load;
  const oldExplore=M.explore, oldTravel=M.travel, oldTalk=M.talk, oldRest=M.rest, oldCombat=M.combat;
  const $x=id=>document.getElementById(id);
  const pickX=a=>a[Math.floor(Math.random()*a.length)];
  const contractPool=[
    {kind:"explore",title:"Mapear trilhas esquecidas",desc:"Explore o mundo e registre caminhos seguros.",target:3,xp:45,gold:18},
    {kind:"travel",title:"Mensageiro das estradas",desc:"Viaje entre regiões e compartilhe o que descobriu.",target:2,xp:55,gold:22},
    {kind:"talk",title:"Ouvir os habitantes",desc:"Converse com moradores e descubra suas necessidades.",target:3,xp:40,gold:20},
    {kind:"rest",title:"Prepare-se para a próxima viagem",desc:"Descanse quando precisar recuperar as forças.",target:2,xp:35,gold:15},
    {kind:"combat",title:"Ameaças nas rotas",desc:"Enfrente perigos e proteja os viajantes.",target:2,xp:65,gold:28}
  ];
  const bestiary=[
    {id:"lobo-cinzento",name:"Lobo-cinzento",region:"ruins",hint:"Rastreia viajantes isolados e evita grupos grandes.",weakness:"Evita se aproximar quando percebe que o grupo está preparado."},
    {id:"aranha-musgo",name:"Aranha-do-musgo",region:"trail",hint:"Costuma deixar teias em passagens úmidas e escuras.",weakness:"Prefere ficar longe de áreas muito abertas e ventosas."},
    {id:"saqueador",name:"Saqueador da fronteira",region:"ironpost",hint:"Procura viajantes desprevenidos e cargas sem escolta.",weakness:"Costuma recuar quando está em desvantagem."},
    {id:"corvo-prateado",name:"Corvo-prateado",region:"trail",hint:"Ave rara que costuma aparecer perto de ruínas.",weakness:"É arisco e costuma fugir quando alguém se aproxima."},
    {id:"guardiao-ruinas",name:"Guardião das ruínas",region:"ironpost",hint:"Fica perto de estruturas antigas e reage quando algo muda ao redor.",weakness:"Repete os mesmos movimentos com frequência."}
  ];
  const achievements=[
    {id:"first_steps",name:"Primeiros passos",desc:"Realize sua primeira exploração.",test:s=>s.progress.explore>=1},
    {id:"traveler",name:"Pé na estrada",desc:"Visite duas regiões diferentes.",test:s=>s.progress.regions>=2},
    {id:"friendly",name:"Boa conversa",desc:"Conquiste confiança de um habitante.",test:s=>Object.values(s.social||{}).some(r=>r.trust>=3)},
    {id:"scholar",name:"Naturalista",desc:"Descubra três entradas do bestiário.",test:s=>s.codex.discovered.length>=3},
    {id:"contractor",name:"Pessoa de palavra",desc:"Conclua três contratos dinâmicos.",test:s=>s.contracts.completed.length>=3},
    {id:"veteran",name:"Experiente",desc:"Alcance o nível 5.",test:s=>s.player.level>=5}
  ];
  function initSystems(s){
    s.progress||={explore:0,travel:0,talk:0,rest:0,combat:0,regions:1};
    s.progress.visited||=[s.player.region];
    s.contracts||={active:null,completed:[]};
    s.codex||={discovered:[],entries:[]};
    s.achievements||={unlocked:[]};
    return s;
  }
  M.create=function(opts){return initSystems(oldCreate(opts));};
  M.migrate=function(s){return initSystems(oldMigrate(s));};
  M.load=function(raw){return initSystems(oldLoad(raw));};
  function award(s,c){
    s.player.xp+=c.xp;s.player.gold+=c.gold;
    while(s.player.xp>=s.player.next){s.player.xp-=s.player.next;s.player.level++;s.player.next=Math.floor(s.player.next*1.28);s.player.maxHp+=8;s.player.hp=s.player.maxHp;s.player.maxEnergy+=4;s.player.energy=s.player.maxEnergy;s.player.skillPoints=(s.player.skillPoints||0)+2;}
    s.contracts.completed.unshift({title:c.title,day:s.player.day});s.contracts.completed=s.contracts.completed.slice(0,20);
    s.contracts.active=null;
    s.journal.unshift({day:s.player.day,text:"Contrato concluído: "+c.title+". Recompensa: "+c.xp+" XP e "+c.gold+" ouro."});s.journal=s.journal.slice(0,80);
  }
  function track(s,kind){
    if(!s||s._silentAgents)return;
    initSystems(s);s.progress[kind]=(s.progress[kind]||0)+1;
    const c=s.contracts.active;
    if(c&&c.kind===kind){c.current++;if(c.current>=c.target)award(s,c);}
    checkAchievements(s);
  }
  function discover(s){
    if(!s||s._silentAgents)return;
    initSystems(s);
    const candidates=bestiary.filter(b=>b.region===s.player.region&&!s.codex.discovered.includes(b.id));
    if(candidates.length&&Math.random()<.65){
      const b=pickX(candidates);s.codex.discovered.push(b.id);s.codex.entries.unshift(b.id);
      s.world.events.unshift({day:s.player.day,text:"Descoberta no bestiário: "+b.name+"."});s.world.events=s.world.events.slice(0,8);
      s.journal.unshift({day:s.player.day,text:"Bestiário: você registrou "+b.name+". "+b.hint});s.journal=s.journal.slice(0,80);
    }
  }
  function checkAchievements(s){
    for(const a of achievements)if(!s.achievements.unlocked.includes(a.id)&&a.test(s)){
      s.achievements.unlocked.push(a.id);s.journal.unshift({day:s.player.day,text:"Conquista desbloqueada: "+a.name+" — "+a.desc});s.journal=s.journal.slice(0,80);
      s.player.gold+=10;
    }
  }
  M.explore=function(s){const before=s.player.day;const r=oldExplore(s);if(s.player.day>before){track(s,"explore");discover(s);}return r;};
  M.travel=function(s,to){const before=s.player.region,r=oldTravel(s,to);if(s.player.region!==before){track(s,"travel");if(!s.progress.visited.includes(s.player.region)){s.progress.visited.push(s.player.region);s.progress.regions=s.progress.visited.length;}discover(s);}return r;};
  M.talk=function(s,npc,...args){const r=oldTalk(s,npc,...args);if(!/não está aqui/i.test(r))track(s,"talk");return r;};
  M.rest=function(s){const r=oldRest(s);track(s,"rest");return r;};
  M.combat=function(s,...args){const before=s.combat?.hp??null;const r=oldCombat(s,...args);if(before!==null&&(!s.combat||s.combat.hp<before))track(s,"combat");return r;};
  const nav=document.querySelector(".nav");
  const button=document.createElement("button");button.dataset.tab="systems";button.textContent="✧ Sistemas";nav.appendChild(button);
  const section=document.createElement("section");section.className="tabs";section.id="tab-systems";
  section.innerHTML='<div class="panel"><div class="eyebrow">Conteúdo vivo</div><h2>Contratos dinâmicos</h2><div id="contractBoard"></div></div><div class="panel"><div class="eyebrow">Criaturas conhecidas</div><h2>Bestiário</h2><div id="bestiaryBoard"></div></div><div class="panel"><div class="eyebrow">Marcos da jornada</div><h2>Conquistas</h2><div id="achievementBoard"></div></div>';
  const journal=document.getElementById("tab-journal");journal.parentNode.insertBefore(section,journal.nextSibling);
  button.addEventListener("click",()=>{document.querySelectorAll(".tabs").forEach(x=>x.classList.remove("active"));document.querySelectorAll("[data-tab]").forEach(x=>x.classList.remove("active"));section.classList.add("active");button.classList.add("active");renderSystems();});
  function renderSystems(){
    if(!state)return;initSystems(state);
    const active=state.contracts.active;
    $x("contractBoard").innerHTML=(active?'<div class="entry"><b>'+esc(active.title)+'</b><p>'+esc(active.desc)+'</p><p>Progresso: '+active.current+'/'+active.target+'</p><div class="meter"><i style="width:'+Math.min(100,active.current/active.target*100)+'%"></i></div></div>':'<p class="muted">Nenhum contrato ativo.</p>')+
      (active?'':'<button id="newContract" class="primary">Buscar contrato</button>')+
      '<h3>Contratos concluídos</h3>'+(state.contracts.completed.length?state.contracts.completed.map(c=>'<div class="log">'+esc(c.title)+' · Dia '+c.day+'</div>').join(""):'<p class="muted">Ainda não há contratos concluídos.</p>');
    const found=bestiary.filter(b=>state.codex.discovered.includes(b.id));
    $x("bestiaryBoard").innerHTML=found.length?found.map(b=>'<div class="entry"><b>'+esc(b.name)+'</b><p>'+esc(b.hint)+'</p><p><b>Observação:</b> '+esc(b.weakness)+'</p><span class="tag">'+esc(M.DATA.regions[b.region].name)+'</span></div>').join(""):'<p class="muted">Explore diferentes regiões para registrar criaturas, animais e ameaças.</p>';
    $x("achievementBoard").innerHTML=achievements.map(a=>{const done=state.achievements.unlocked.includes(a.id);return '<div class="entry"><div class="row"><b>'+esc(a.name)+'</b><span class="tag">'+(done?'Desbloqueada':'Bloqueada')+'</span></div><p>'+esc(a.desc)+'</p></div>';}).join("");
    const gen=$x("newContract");if(gen)gen.onclick=()=>{const c=pickX(contractPool);state.contracts.active={...c,current:0};state.journal.unshift({day:state.player.day,text:"Novo contrato disponível: "+c.title+". "+c.desc});renderSystems();persist();};
  }
  const oldRenderSystems=render;
  render=function(){oldRenderSystems();renderSystems();};
  renderSystems();
})();
