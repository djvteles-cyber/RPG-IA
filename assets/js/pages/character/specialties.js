/* Original script id: mythos-specialty-expansion */
(() => {
  const specialties = {
    "Arqueiro": {stats:{agility:2,perception:2},hp:0,energy:4,passive:"Mira precisa: melhora ataques e ações que exigem percepção."},
    "Espadachim": {stats:{strength:2,agility:1},hp:4,energy:0,passive:"Lâmina treinada: aumenta o impacto dos ataques físicos."},
    "Lanceiro": {stats:{strength:2,perception:1},hp:4,energy:0,passive:"Alcance controlado: vantagem ao manter distância no combate."},
    "Duelista": {stats:{agility:2,perception:1},hp:0,energy:4,passive:"Reflexos de duelo: favorece precisão e agilidade."},
    "Guardião": {stats:{vitality:2,strength:1},hp:12,energy:0,passive:"Postura defensiva: reforça resistência e proteção."},
    "Mago": {stats:{intellect:2,perception:1},hp:0,energy:16,passive:"Canalização: amplia a reserva de energia arcana."},
    "Curandeiro": {stats:{vitality:2,intellect:1},hp:8,energy:8,passive:"Conhecimento restaurador: favorece cura e sobrevivência."},
    "Invocador": {stats:{intellect:2,charisma:1},hp:0,energy:12,passive:"Laço espiritual: fortalece técnicas de invocação."},
    "Assassino": {stats:{agility:2,luck:1},hp:0,energy:4,passive:"Passos silenciosos: favorece agilidade e sorte."},
    "Explorador": {stats:{perception:2,luck:1},hp:4,energy:4,passive:"Olhar atento: melhora a descoberta de pistas e recursos."},
    "Alquimista": {stats:{intellect:2,perception:1},hp:0,energy:8,passive:"Preparação metódica: conhecimento para poções e materiais."},
    "Domador": {stats:{charisma:2,vitality:1},hp:8,energy:0,passive:"Vínculo natural: facilita relações com criaturas e companheiros."}
  };
  const names=Object.keys(specialties);
  const roleLabel=document.querySelector('label[for="role"]');
  const roleField=roleLabel?.parentElement;
  const difficultyLabel=document.querySelector('label[for="difficulty"]');
  const difficultyField=difficultyLabel?.parentElement;
  if(roleField&&difficultyField&&!document.getElementById("specialty")){
    const field=document.createElement("div");
    field.innerHTML='<label for="specialty">Especialidade</label><select id="specialty"></select><div id="specialtyInfo" class="selection-info">Escolha uma especialidade para definir seu estilo.</div>';
    difficultyField.parentElement.insertBefore(field,difficultyField);
  }
  const selector=document.getElementById("specialty");
  if(selector){
    selector.innerHTML=names.map(x=>'<option value="'+x+'">'+x+'</option>').join("");
    const preview=document.getElementById("specialtyInfo");
    const labels={strength:"Força",agility:"Agilidade",intellect:"Intelecto",vitality:"Vitalidade",charisma:"Carisma",perception:"Percepção",luck:"Sorte"};
    const update=()=>{const item=specialties[selector.value]||specialties.Arqueiro;preview.innerHTML='<b>'+selector.value+'</b><br>'+item.passive+'<br><span class="muted">Bônus: '+Object.entries(item.stats).map(([k,v])=>'+'+v+' '+labels[k]).join(", ")+(item.hp?', +'+item.hp+' Vida máxima':'')+(item.energy?', +'+item.energy+' Energia':'')+'</span>';};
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
    window.start=function(){const select=document.getElementById("specialty");if(select)document.getElementById("creation").dataset.specialty=select.value;originalStart();};
  }
  const originalRender=window.render;
  if(typeof originalRender==="function"){
    window.render=function(){originalRender();if(typeof state==="undefined"||!state)return;const p=state.player;const meta=document.getElementById("heroMeta");if(meta)meta.textContent=p.race+" · Especialidade: "+p.role+" · "+p.level+"º nível";const attrs=document.getElementById("attributes");if(attrs){let card=document.getElementById("characterSpecialty");if(!card){card=document.createElement("div");card.id="characterSpecialty";card.className="origin-card";attrs.prepend(card);}card.innerHTML="<b>Especialidade · "+p.specialty+"</b><br>"+(p.specialtyPassive||specialties[p.specialty]?.passive||"Sem descrição.");}};
  }
  const ALTERION_SPECIALTIES=specialties;
  window.ALTERION_SPECIALTIES=ALTERION_SPECIALTIES;
  window.MYTHOS_SPECIALTIES=specialties;
})();
