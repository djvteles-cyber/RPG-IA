/* ALTERION: arena tática por turnos, acessível de qualquer aba. */
(() => {
  "use strict";
  const overlay=document.getElementById("battleOverlay"),openButton=document.getElementById("openBattle"),closeButton=document.getElementById("battleClose");
  if(!overlay||!openButton||window.ALTERION_BATTLE_UI)return;
  const $b=id=>document.getElementById(id);
  const backgrounds=[document.querySelector(".top"),document.querySelector("#game .hero"),document.querySelector("#game .layout"),document.querySelector(".footer")].filter(Boolean);
  const intentLabels={strike:"Golpe direto: prepare-se para defender.",charge:"Investida pesada: defenda ou interrompa com uma técnica.",brace:"Postura defensiva: o próximo ataque causará menos dano.",recover:"Recuperação: o adversário tentará recuperar vida."};
  const count=item=>state?.player?.inventory?.find(x=>x.item===item)?.qty||0;
  function modal(active){
    overlay.classList.toggle("hidden",!active);
    overlay.setAttribute("aria-hidden",String(!active));
    overlay.setAttribute("aria-modal",String(active));
    backgrounds.forEach(el=>{el.inert=active;active?el.setAttribute("aria-hidden","true"):el.removeAttribute("aria-hidden");});
    document.body.classList.toggle("battle-visible",active);
    if(active)closeButton.focus();else openButton.focus();
  }
  function open(){if(!state)return;render();modal(true);}
  function close(){modal(false);}
  function start(){
    if(!state)return;
    const message=M.beginCombat(state);
    if(!state.combat){$b("battleNotice").textContent=message;open();return;}
    say("Combate",message);persist();open();
  }
  function progress(fillId,value,max){
    const fill=$b(fillId),bar=fill?.parentElement;
    if(!fill||!bar)return;
    const limit=Math.max(1,Number(max)||1),current=Math.max(0,Math.min(Number(value)||0,limit));
    fill.style.width=(current/limit*100)+"%";
    bar.setAttribute("aria-valuemin","0");bar.setAttribute("aria-valuemax",String(limit));
    bar.setAttribute("aria-valuenow",String(current));bar.setAttribute("aria-valuetext",current+" de "+limit);
  }
  function renderPassives(p){
    const mount=$b("battlePassiveSkills");if(!mount)return;
    const profile=window.ALTERION_COMBINATION_SKILLS?.getPassiveProfile?.(p.race,p.role);
    const synergy=window.ALTERION_COMBINATION_SKILLS?.getSynergyProfile?.(p.race,p.role),uses=Number(state?.player?.synergyProgress?.[synergy?.id]||0),progress=synergy?uses%synergy.triggerEvery:0;
    mount.innerHTML=(profile?.passives?.map(passive=>'<article><b>'+esc(passive.name)+'</b><small>'+esc(passive.description)+'</small></article>').join("")||'<p class="tiny muted">Passivas indisponíveis.</p>')+(synergy?'<article class="combination-skill-entry"><b>Sinergia · '+esc(synergy.name)+'</b><small>'+esc(synergy.description)+'</small><small>'+progress+'/'+synergy.triggerEvery+' habilidades para ativar · '+uses+' ativações</small></article>':'');
  }
  function renderAwakening(c,p){
    const mount=$b("battleAwakening");if(!mount)return;
    const profile=window.ALTERION_COMBINATION_SKILLS?.getAwakeningProfile?.(p.race,p.role);
    if(!profile){mount.innerHTML='<p class="tiny muted">Despertar indisponível para esta combinação.</p>';return;}
    const charge=Math.max(0,Math.min(100,Number(c?.awakeningCharge||0))),active=Number(c?.awakeningTurns||0)>0,used=!!c?.awakeningUsed,level=Number(p.level||1);
    const disabled=!c||level<profile.levelRequired||charge<profile.chargeRequired||used||active;
    const status=active?"Ativo · "+c.awakeningTurns+" rodada(s) restantes":used?"Já utilizado neste combate":level<profile.levelRequired?"Desbloqueia no nível "+profile.levelRequired:charge>=100?"Pronto para ativar":"Carga de despertar";
    mount.innerHTML='<article class="combination-skill-entry"><b>'+esc(profile.title)+'</b><small>'+esc(profile.description)+'</small><progress max="100" value="'+charge+'" style="width:100%"></progress><small>'+charge+'/100 · '+esc(status)+'</small><button type="button" data-battle-awaken '+(disabled?'disabled':'')+'>'+(active?"Despertar ativo":used?"Despertar utilizado":"Ativar despertar")+'</button></article>';
  }
  function renderRacialSkills(c,p){
    const mount=$b("battleRacialSkills");if(!mount)return;
    const profile=window.ALTERION_COMBINATION_SKILLS?.getCombinationProfile?.(p.race,p.role);
    if(!profile){mount.innerHTML='<p class="tiny muted">Nenhuma habilidade disponível para esta combinação.</p>';return;}
    const cooldowns=c?.skillCooldowns||{};
    mount.innerHTML=profile.abilities.map(skill=>{
      const api=window.ALTERION_COMBINATION_SKILLS,passive=api?.getPassiveProfile?.(p.race,p.role)?.modifiers||{},evolution=api?.getSkillEvolution?.(skill.id,p)||{stage:0,name:"Forma inicial",uses:0},evolved=api?.evolveSkill?.(skill,evolution.stage)||skill,effectiveCost=Math.max(0,Number(evolved.cost||0)-Number(passive.energyCostReduction||0)),level=Number(p.level||1),locked=level<skill.unlockLevel,cd=Number(cooldowns[skill.id]||0),lowEnergy=Number(p.energy||0)<effectiveCost;
      const disabled=locked||cd>0||lowEnergy||!c;
      const status=locked?'Nível '+skill.unlockLevel:cd>0?'Recarga: '+cd+' rodada(s)':lowEnergy?'Energia insuficiente':evolution.name;
      return '<button type="button" data-battle-skill="'+esc(skill.id)+'" '+(disabled?'disabled':'')+'><b>'+esc(skill.name)+'</b><small>'+esc(status)+' · '+evolution.uses+' usos · '+effectiveCost+' energia</small></button>';
    }).join("");
    const lastCombo=c?.lastCombo&&Number(c.lastCombo.round)>=Number(c.round)-1?c.lastCombo:null;
    const pending=c?.comboState&&Number(c.comboState.expiresRound)>=Number(c.round)?profile.abilities.find(skill=>skill.id===c.comboState.skillId):null;
    if(lastCombo)mount.innerHTML+='<div class="combination-skill-entry" role="status" aria-live="polite"><b>'+esc(lastCombo.name)+'</b><small>COMBO ATIVADO · '+esc(lastCombo.description)+'</small></div>';
    else if(pending)mount.innerHTML+='<div class="combination-skill-entry" role="status" aria-live="polite"><b>Sequência preparada</b><small>'+esc(pending.name)+' · use uma habilidade compatível na próxima rodada para ativar um combo.</small></div>';
  }
  function render(){
    if(!state)return;
    const c=state.combat,p=state.player;
    $b("battleIntro").classList.toggle("hidden",!!c);
    $b("battleActive").classList.toggle("hidden",!c);
    $b("battleTitle").textContent=c?"Confronto · "+c.enemy:"Arena de combate";
    $b("battleSubhead").textContent=c?"Leia a intenção. Controle sua mana. Encontre a abertura.":"Entre na arena quando estiver preparado.";
    $b("battleShortcutStatus").textContent=c?"Em combate":"Arena disponível";
    const result=state.lastBattle;
    $b("battleLastResult").classList.toggle("hidden",!!c||!result);
    $b("battleLastResult").textContent=result?result.message:"";
    if(!c)return;
    $b("battleRound").textContent="RODADA "+c.round;
    $b("battleMomentum").textContent="RITMO · "+c.momentum+"/3";
    $b("battleEnemyName").textContent=c.enemy;
    $b("battleEnemyDescription").textContent=c.description||"Observe os movimentos do adversário.";
    $b("battleEnemyHp").textContent=c.hp+"/"+c.maxHp+" VIDA";
    progress("battleEnemyBar",c.hp,c.maxHp);
    $b("battleEnemySigil").textContent=(c.enemy||"?").trim().slice(0,1).toUpperCase();
    $b("battlePlayerName").textContent=p.name;
    $b("battlePlayerHp").textContent=p.hp+"/"+p.maxHp+" VIDA";
    $b("battlePlayerMana").textContent=p.energy+"/"+p.maxEnergy+" MANA";
    progress("battlePlayerHpBar",p.hp,p.maxHp);
    progress("battlePlayerManaBar",p.energy,p.maxEnergy);
    $b("battlePlayerSigil").textContent=(p.name||"A").trim().slice(0,1).toUpperCase();
    $b("battleIntent").querySelector("span").textContent=intentLabels[c.intent]||"Observe o adversário.";
    renderPassives(p);
    renderAwakening(c,p);
    renderRacialSkills(c,p);
    $b("battleFeed").innerHTML=(c.log||[]).slice(-6).map(line=>"<p>"+esc(line)+"</p>").join("");
    $b("battleNotice").textContent="Sua vez · escolha uma ação.";
    document.querySelectorAll("[data-battle-action]").forEach(button=>{
      const action=button.dataset.battleAction;
      button.disabled=(action==="technique"&&p.energy<20)||(action==="burst"&&(p.energy<25||c.momentum<2));
    });
    const item=$b("battleItem");
    [...item.options].forEach(option=>{
      const qty=count(option.value);option.disabled=qty<1;
      option.textContent=({herb:"Ervas medicinais",bandage:"Atadura",bread:"Pão de viagem"}[option.value]||option.value)+" · "+qty;
    });
    $b("battleUseItem").disabled=item.selectedOptions[0]?.disabled??true;
  }
  function act(action){
    if(!state?.combat)return;
    const message=M.combat(state,action);
    $b("battleNotice").textContent=message;
    say("Combate",message);render();persist();
  }
  openButton.addEventListener("click",open);
  $b("openBattleFromAdventure")?.addEventListener("click",open);
  $b("battleFindEnemy").addEventListener("click",start);
  closeButton.addEventListener("click",close);
  overlay.addEventListener("click",event=>{if(event.target===overlay)close();});
  document.querySelectorAll("[data-battle-action]").forEach(button=>button.addEventListener("click",()=>act(button.dataset.battleAction)));
  $b("battleUseItem").addEventListener("click",()=>act("item:"+$b("battleItem").value));
  $b("battleRacialSkills")?.addEventListener("click",event=>{const button=event.target.closest("[data-battle-skill]");if(button&&!button.disabled)act("racial:"+button.dataset.battleSkill);});
  $b("battleAwakening")?.addEventListener("click",event=>{const button=event.target.closest("[data-battle-awaken]");if(button&&!button.disabled)act("awaken");});
  $b("battleRetreat").addEventListener("click",()=>{const message=M.retreatCombat(state);say("Combate",message);render();persist();});
  document.addEventListener("keydown",event=>{
    if(overlay.classList.contains("hidden"))return;
    if(event.key==="Escape"){event.preventDefault();close();return;}
    if(event.key!=="Tab")return;
    const controls=[...overlay.querySelectorAll('button:not([disabled]),select:not([disabled])')].filter(el=>el.getClientRects().length);
    const first=controls[0],last=controls[controls.length-1];
    if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
    else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
  });
  window.ALTERION_BATTLE_UI={open,close,start,render};
})();