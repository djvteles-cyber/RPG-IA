/* Original script id: mythos-specialty-expansion */
(() => {
  const specialties = {
    "Arqueiro": {stats:{agility:2,perception:2},hp:0,energy:4,passive:"Prefere observar o terreno e escolher o melhor momento para agir."},
    "Espadachim": {stats:{strength:2,agility:1},hp:4,energy:0,passive:"Confia no treino e na técnica para enfrentar desafios de frente."},
    "Lanceiro": {stats:{strength:2,perception:1},hp:4,energy:0,passive:"Valoriza alcance, equilíbrio e controle do espaço ao redor."},
    "Duelista": {stats:{agility:2,perception:1},hp:0,energy:4,passive:"Prefere confrontos individuais e valoriza precisão e agilidade."},
    "Guardião": {stats:{vitality:2,strength:1},hp:12,energy:0,passive:"Prioriza a proteção do grupo e a resistência nos momentos difíceis."},
    "Mago": {stats:{intellect:2,perception:1},hp:0,energy:16,passive:"Estuda diferentes formas de compreender e canalizar energia arcana."},
    "Curandeiro": {stats:{vitality:2,intellect:1},hp:8,energy:8,passive:"Dedica-se ao cuidado dos companheiros e a formas de recuperação."},
    "Invocador": {stats:{intellect:2,charisma:1},hp:0,energy:12,passive:"Busca vínculos com espíritos e outras forças que podem responder ao chamado."},
    "Assassino": {stats:{agility:2,luck:1},hp:0,energy:4,passive:"Prefere agir com discrição e evitar confrontos desnecessários."},
    "Explorador": {stats:{perception:2,luck:1},hp:4,energy:4,passive:"Observa o ambiente e costuma notar pistas e recursos pelo caminho."},
    "Alquimista": {stats:{intellect:2,perception:1},hp:0,energy:8,passive:"Pesquisa reagentes e prepara misturas para diferentes situações."},
    "Domador": {stats:{charisma:2,vitality:1},hp:8,energy:0,passive:"Desenvolve vínculos com criaturas e aprende a conviver com elas."}
  };
  const names=Object.keys(specialties);
  const roleLabel=document.querySelector('label[for="role"]');
  const roleField=roleLabel?.parentElement;
  const difficultyLabel=document.querySelector('label[for="difficulty"]');
  const difficultyField=difficultyLabel?.parentElement;
  if(roleField&&difficultyField&&!document.getElementById("specialty")){
    const field=document.createElement("div");
    field.innerHTML='<label for="specialty">Especialidade</label><select id="specialty"></select><div id="specialtyInfo" class="selection-info">Escolha uma especialidade para complementar sua classe.</div>';
    difficultyField.parentElement.insertBefore(field,difficultyField);
  }
  const selector=document.getElementById("specialty");
  if(selector){
    selector.innerHTML=names.map(x=>'<option value="'+x+'">'+x+'</option>').join("");
    const preview=document.getElementById("specialtyInfo");
    const labels={strength:"Força",agility:"Agilidade",intellect:"Intelecto",vitality:"Vitalidade",charisma:"Carisma",perception:"Percepção",luck:"Sorte"};
    const update=()=>{const item=specialties[selector.value]||specialties.Arqueiro;preview.innerHTML='<b>'+selector.value+'</b><br>Estilo: '+item.passive+'<br><span class="muted">Bônus iniciais: '+Object.entries(item.stats).map(([k,v])=>'+'+v+' '+labels[k]).join(", ")+(item.hp?', +'+item.hp+' Vida máxima':'')+(item.energy?', +'+item.energy+' Energia':'')+'</span>';};
    selector.addEventListener("change",update);update();
  }
  const priorCreate=M.create, priorMigrate=M.migrate, priorLoad=M.load;
  function applySpecialty(s,requested){
    const name=specialties[requested]?requested:(specialties[s.player.specialty]?s.player.specialty:"Arqueiro");
    s.player.specialty=name;
    const profile=specialties[name];
    if(!s.player.specialtyBonusesApplied){
      for(const [key,value] of Object.entries(profile.stats))s.player.stats[key]=(s.player.stats[key]||5)+value;
      s.player.maxHp=(s.player.maxHp||100)+profile.hp;
      s.player.hp=Math.min(s.player.maxHp,(s.player.hp||100)+profile.hp);
      s.player.maxEnergy=(s.player.maxEnergy||100)+profile.energy;
      s.player.energy=Math.min(s.player.maxEnergy,(s.player.energy||100)+profile.energy);
      s.player.specialtyBonusesApplied=true;
    }
    s.player.specialtyPassive=profile.passive;
    return s;
  }
  M.create=function(opts={}){return applySpecialty(priorCreate(opts),opts.specialty||selector?.value);};
  M.migrate=function(raw){return applySpecialty(priorMigrate(raw));};
  M.load=function(raw){return applySpecialty(priorLoad(raw));};
  const originalStart=window.start;
  if(typeof originalStart==="function"){
    window.start=function(){const select=document.getElementById("specialty");if(select)document.getElementById("creation").dataset.specialty=select.value;return originalStart();};
  }
  const originalRender=window.render;
  if(typeof originalRender==="function"){
    window.render=function(){originalRender();if(typeof state==="undefined"||!state)return;const p=state.player;const meta=document.getElementById("heroMeta");if(meta)meta.textContent=p.race+" · Classe: "+p.role+" · Especialidade: "+(p.specialty||"Não definida")+" · "+p.level+"º nível";const attrs=document.getElementById("attributes");if(attrs){let card=document.getElementById("characterSpecialty");if(!card){card=document.createElement("div");card.id="characterSpecialty";card.className="origin-card";attrs.prepend(card);}card.innerHTML="<b>Especialidade · "+p.specialty+"</b><br>Estilo: "+(p.specialtyPassive||specialties[p.specialty]?.passive||"Sem descrição.");}};
  }
  const ALTERION_SPECIALTIES=specialties;
  window.ALTERION_SPECIALTIES=ALTERION_SPECIALTIES;
  window.MYTHOS_SPECIALTIES=specialties;
})();
