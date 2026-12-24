(() => {
  const originalCreate=M.create, originalMigrate=M.migrate, originalLoad=M.load, originalTalk=M.talk;
  const originalExplore=M.explore, originalTravel=M.travel, originalRest=M.rest;
  const originalCombat=M.combat, originalAct=M.act;
  const pick=a=>a[Math.floor(Math.random()*a.length)];
  const originTemplates=[
    {status:"uma família de artesãos",child:"terceiro filho",past:"Aprendeu cedo a reparar ferramentas e negociar materiais. A família esperava que continuasse o ofício, mas a curiosidade pelo mundo venceu."},
    {status:"uma família de agricultores",child:"filha mais velha",past:"Cresceu cuidando da propriedade e organizando tarefas. Aprendeu a reconhecer mudanças no clima e a valorizar cada recurso."},
    {status:"uma casa nobre em decadência",child:"segundo descendente",past:"Recebeu educação formal, mas também conheceu as dívidas e disputas internas que corroeram o prestígio da família."},
    {status:"uma família de viajantes",child:"filho do meio",past:"Passou a infância entre caravanas, idiomas e costumes diferentes. Raramente teve um lar fixo, mas aprendeu a se adaptar."},
    {status:"uma família ligada à guarda",child:"quarto filho",past:"Cresceu ouvindo relatos de patrulhas e dever. Aprendeu disciplina, cautela e a desconfiar de promessas fáceis."},
    {status:"uma família de estudiosos",child:"filha caçula",past:"Teve acesso a livros e debates, mas precisou provar que conhecimento também pode sobreviver fora de uma biblioteca."}
  ];
  const pulseEvents=[
    "Uma mudança no clima altera os planos de viagem. Você pode se preparar ou seguir mesmo assim.",
    "Um rumor sobre recursos escassos chega aos viajantes. Mercadores parecem mais cautelosos.",
    "Uma patrulha pede informações sobre movimentações recentes. Sua reputação pode influenciar a conversa.",
    "Um viajante deixa cair um pequeno pacote e segue sem perceber. Você pode devolvê-lo ou investigar sua origem.",
    "Uma disputa comercial interrompe o movimento local. Observar, negociar ou ignorar são opções possíveis.",
    "Sinais de animais próximos indicam uma rota mais segura, mas menos rápida.",
    "Um grupo de moradores organiza ajuda comunitária. Participar pode fortalecer vínculos.",
    "Uma notícia contraditória circula pela região. Verificar os fatos pode evitar uma decisão ruim."
  ];
  M.create=function(opts){const s=originalCreate(opts);const realmType=pick(["um reino costeiro","um reino montanhoso","um reino de planícies","um reino de fronteira","um reino de florestas"]);const template=pick(originTemplates);s.origin={age:12,family:template.status+" de "+realmType,sibling:template.child,background:template.past,realmType};s.social={};s.narrative={actionCount:0,lastEventDay:0,events:[]};s.player.stats.charisma=5+Math.floor(Math.random()*3);return s;};
  M.migrate=function(s){s=cleanLegacyNarrator(originalMigrate(s));s.origin||={age:12,family:"uma família de habitantes de um reino distante",sibling:"filho",background:"Antes do Eclipse Vermelho, você vivia com sua família e seguia a rotina do seu reino. A tragédia mudou tudo.",realmType:"um reino distante"};s.origin.age=s.storyCampaign?.age===16?16:12;s.social||={};s.narrative||={actionCount:0,lastEventDay:0,events:[]};s.player.stats.charisma??=5;return s;};
  M.load=function(raw){const s=cleanLegacyNarrator(originalLoad(raw));s.origin||={age:12,family:"uma família de habitantes de um reino distante",sibling:"filho",background:"Antes do Eclipse Vermelho, você vivia com sua família. Sua infância foi interrompida pela tragédia que dá início à campanha.",realmType:"um reino distante"};s.origin.age=s.storyCampaign?.age===16?16:12;s.social||={};s.narrative||={actionCount:0,lastEventDay:0,events:[]};s.player.stats.charisma??=5;return s;};
  function pulse(s,reason){
    if(!s||s._silentAgents)return;
    s.narrative||={actionCount:0,lastEventDay:0,events:[]};
    s.narrative.actionCount++;
    if(s.narrative.actionCount%3!==0)return;
    const event=pick(pulseEvents);
    const record={day:s.player.day,reason,text:event,choices:["Investigar","Conversar","Ajudar","Ignorar"]};
    s.narrative.events.unshift(record);s.narrative.events=s.narrative.events.slice(0,12);
    s.world.events.unshift({day:s.player.day,text:"Acontecimento: "+event});s.world.events=s.world.events.slice(0,10);
    s.journal.unshift({day:s.player.day,text:"Mundo: "+event});s.journal=s.journal.slice(0,100);
  }
  M.talk=function(s,npc,text){const result=originalTalk(s,npc,text);if(result==="Essa pessoa não está aqui.")return result;const n=s.world.npcs[npc];if(n){const relation=s.social[npc]||(s.social[npc]={trust:0,affinity:0,firstImpression:0,history:[]});const charm=s.player.stats.charisma||5;const score=Math.max(1,Math.round(charm/3)+(relation.trust>0?1:0));relation.trust+=score;relation.affinity=Math.min(100,relation.affinity+Math.max(1,Math.round(score/2)));relation.firstImpression=relation.firstImpression||score;relation.history.push({day:s.player.day,text:String(text||"conversa").slice(0,100)});relation.history=relation.history.slice(-12);pulse(s,"conversa");return result+" Sua presença e seu Carisma influenciam a confiança: +"+score+" de confiança.";}return result;};
  M.explore=function(s){const before=s.player.day;const r=originalExplore(s);if(s.player.day>before)pulse(s,"exploração");return r;};
  M.travel=function(s,to){const before=s.player.region,r=originalTravel(s,to);if(s.player.region!==before)pulse(s,"viagem");return r;};
  M.rest=function(s){const r=originalRest(s);pulse(s,"descanso");return r;};
  M.combat=function(s,kind){const active=!!s.combat;const r=originalCombat(s,kind);if(active&&!/Energia insuficiente/i.test(r))pulse(s,"combate");return r;};
  M.act=function(s,command){const r=originalAct(s,command);pulse(s,"ação livre");return r;};
  const oldStart=start;
  start=function(){const result=oldStart();if(result===false)return false;if(state){const o=state.origin;const intro="Você tem "+o.age+" anos e nasceu em "+o.realmType+", em "+o.family+". Na família, ocupa a posição de "+o.sibling+". "+o.background+" Seu caminho escolhido é "+state.player.role+". A partir daqui, suas decisões definirão o que esse passado significará.";state.journal.unshift({day:state.player.day,text:"Origem: "+intro});state.journal=state.journal.slice(0,100);render();persist();}return result;} ;
  const nav=document.querySelector(".nav");
  const navButton=document.createElement("button");navButton.dataset.tab="agents";navButton.textContent="♧ Agentes";nav.appendChild(navButton);
  const journalSection=document.getElementById("tab-journal");
  const agentSection=document.createElement("section");agentSection.className="tabs";agentSection.id="tab-agents";
  agentSection.innerHTML='<div class="panel"><div class="eyebrow">Simulação autônoma local</div><h2>Simulação de aventureiros</h2><p class="muted">Cinco aventureiros simulados testam estilos diferentes em cópias separadas do seu salvamento. Eles não mudam seu personagem. No fim, a análise mostra o que funcionou e o que precisa de atenção.</p><button class="primary" id="runAgents">Executar rodada de testes</button><div id="agentStatus" class="tiny muted" style="margin-top:10px">Nenhuma rodada executada.</div></div><div class="panel"><h3>Relatório dos agentes</h3><div id="agentCards" class="agent-report"></div><div id="agentOutput" class="agent-output"></div></div><div class="panel"><h3>Origem e relações</h3><div id="originDetails"></div><div id="socialDetails"></div></div>';
  journalSection.parentNode.insertBefore(agentSection,journalSection.nextSibling);
  navButton.addEventListener("click",()=>{document.querySelectorAll(".tabs").forEach(x=>x.classList.remove("active"));document.querySelectorAll("[data-tab]").forEach(x=>x.classList.remove("active"));agentSection.classList.add("active");navButton.classList.add("active");renderAgentDetails();});
  const oldRender=render;
  render=function(){oldRender();const attr=document.getElementById("attributes");if(attr)attr.innerHTML=attr.innerHTML.replace(">charisma<",">Carisma<").replace(">luck<",">Sorte<");renderAgentDetails();};
  function renderAgentDetails(){
    if(!state)return;
    const o=state.origin;
    const origin=document.getElementById("originDetails");
    if(origin)origin.innerHTML=o?'<div class="origin-card"><b>Origem gerada</b><br>Idade: '+o.age+'<br>Família: '+esc(o.family)+'<br>Posição: '+esc(o.sibling)+'<br>Origem: '+esc(o.realmType)+'<br>Passado: '+esc(o.background)+'<br>Arquétipo: '+esc(state.player.role)+'</div>':'<p class="muted">Origem ainda não gerada.</p>';
    const social=document.getElementById("socialDetails");
    if(social){const entries=Object.entries(state.social||{});social.innerHTML='<h3>Relações</h3>'+(entries.length?entries.map(([id,r])=>'<div class="entry"><b>'+esc(state.world.npcs[id]?.name||id)+'</b><p>Confiança: '+r.trust+' · Afinidade: '+r.affinity+' · Primeira impressão: '+r.firstImpression+'</p><div class="meter"><i style="width:'+Math.min(100,r.affinity)+'%"></i></div></div>').join(""):'<p class="muted">Converse com personagens para desenvolver relações. Carisma influencia a primeira impressão e a confiança.</p>');}
  }
  function runAgents(){
    if(!state)return;
    const playerSnapshot=JSON.stringify(state);
    const specs=[
      {id:"explorador",label:"Explorador",goal:"Exploração e descoberta",steps:["explore","travel","explore","rest","explore","travel","explore","explore"]},
      {id:"aventureiro",label:"Aventureiro",goal:"Combate e sobrevivência",steps:["combat","combat","rest","explore","combat","rest","combat","explore"]},
      {id:"social",label:"Social",goal:"Diálogo, Carisma e confiança",steps:["talk","talk","travel","talk","rest","talk","talk","explore"]},
      {id:"mercador",label:"Comerciante",goal:"Economia e inventário",steps:["trade","explore","trade","travel","trade","rest","trade","explore"]},
      {id:"sobrevivente",label:"Sobrevivente",goal:"Fome, sede, energia e recursos",steps:["explore","eat","drink","rest","explore","drink","rest","explore"]}
    ];
    const reports=[];
    for(const spec of specs){
      const sim=M.load(JSON.stringify(state));sim._silentAgents=true;
      const notes=[];let successes=0,failures=0;
      for(const step of spec.steps){
        let result="";
        try{
          if(step==="explore")result=M.explore(sim);
          else if(step==="travel"){const dest=M.DATA.regions[sim.player.region].links[0];result=dest?M.travel(sim,dest):"Sem rota";}
          else if(step==="rest")result=M.rest(sim);
          else if(step==="combat"){if(!sim.combat)M.beginCombat(sim,"Oponente de teste");result=M.combat(sim,"attack");}
          else if(step==="talk"){const here=Object.entries(sim.world.npcs).find(([id,n])=>n.region===sim.player.region);if(here)result=M.talk(sim,here[0],"Teste social do agente");else result="Não há personagens por perto.";}
          else if(step==="eat"){const own=sim.player.inventory.find(x=>x.item==="bread"&&x.qty>0);result=own?M.useItem(sim,"bread"):"Sem pão no inventário.";}
          else if(step==="drink"){const own=sim.player.inventory.find(x=>x.item==="water"&&x.qty>0);result=own?M.useItem(sim,"water"):"Sem água no inventário.";}
          else if(step==="trade"){const item=Object.keys(sim.world.markets[sim.player.region]||{})[0];result=item?M.trade(sim,"buy",item,1):"Sem mercado nesta região.";}
          if(result&&(/insuficiente|não há|não está|indisponível|precisa|inválido|sem rota|nenhum personagem/i.test(result)))failures++;else successes++;
          notes.push(step+": "+(result||"executado"));
        }catch(err){failures++;notes.push(step+": ERRO "+String(err.message||err));}
      }
      reports.push({label:spec.label,goal:spec.goal,successes,failures,notes,final:{hp:sim.player.hp,energy:sim.player.energy,gold:sim.player.gold,level:sim.player.level,region:sim.player.region,inventory:sim.player.inventory.length}});
    }
    const checks=[];
    const check=(name,ok,detail)=>checks.push({name,ok,detail});
    check("Isolamento dos agentes",JSON.stringify(state)===playerSnapshot,"As cinco simulações não alteraram o salvamento principal.");
    check("Estado do personagem",Number.isFinite(state.player.hp)&&state.player.hp<=state.player.maxHp,"Vida e limites numéricos");
    check("Inventário",Array.isArray(state.player.inventory)&&state.player.inventory.every(x=>x.qty>0),"Itens com quantidade positiva");
    check("Mapa",!!M.DATA.regions[state.player.region],"Região atual válida");
    const expectedOriginAge=state.storyCampaign?.age===16?16:12;
    check("Origem",!!state.origin&&state.origin.age===expectedOriginAge&&!!state.origin.background,"A idade acompanha o prólogo e o salto temporal da campanha.");
    check("Carisma",Number.isFinite(state.player.stats.charisma),"Atributo Carisma numérico");
    check("Emblemas de identidade",document.querySelectorAll("#heroEmblems .identity-emblem").length===2,"Emblemas da raça e da classe visíveis no perfil");
    check("Arquétipo e passiva",!!window.MYTHOS_ARCHETYPES?.[state.player.role]&&!!state.player.archetypePassive,"Classe registrada e passiva carregada no personagem");
    check("Relações",!!state.social&&typeof state.social==="object","Registro social disponível");
    check("Fome e sede",!!state.needs&&Number.isFinite(state.needs.hunger)&&Number.isFinite(state.needs.thirst),"Necessidades de sobrevivência numéricas");
    check("Ciclo do dia",!!state.world.timeOfDay&&["Madrugada","Manhã","Tarde","Noite"].includes(state.world.timeOfDay),"Período do dia válido");
    check("Mundo",!!state.narrative&&Array.isArray(state.narrative.events),"Eventos reativos disponíveis");
    const total=reports.reduce((a,x)=>a+x.successes+x.failures,0),passed=checks.filter(x=>x.ok).length;
    window.MYTHOS_AGENT_REPORT={createdAt:new Date().toISOString(),agents:reports,inspector:{checks,passed,total:checks.length},actionsTested:total};
    document.getElementById("agentStatus").textContent="Rodada concluída: "+reports.length+" agentes · "+total+" ações simuladas · Inspetor: "+passed+"/"+checks.length+" verificações.";
    document.getElementById("agentCards").innerHTML=reports.map(r=>'<div class="agent-card"><b>'+r.label+'</b><p class="tiny muted">'+r.goal+'</p><strong>'+r.successes+' ações concluídas</strong><p class="tiny">'+r.failures+' avisos e limites</p><p class="tiny muted">Nível '+r.final.level+' · Vida '+r.final.hp+' · Energia '+r.final.energy+'</p></div>').join("")+'<div class="agent-card"><b>Inspetor independente</b><p>'+passed+'/'+checks.length+' verificações aprovadas</p><p class="tiny muted">Avalia integridade básica do estado.</p></div>';
    document.getElementById("agentOutput").innerHTML=reports.map(r=>'<div class="log"><b>'+r.label+' — '+r.goal+'</b><br>'+r.notes.map(esc).join("<br>")+'</div>').join("")+'<h3>Verificações do Inspetor</h3>'+checks.map(c=>'<div class="log">'+(c.ok?"✓ ":"⚠ ")+esc(c.name)+': '+esc(c.detail)+'</div>').join("");
    persist();
  }
  document.getElementById("runAgents").addEventListener("click",runAgents);
  renderAgentDetails();
})();
