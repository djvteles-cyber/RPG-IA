/* Original script id: alterion-character-picker */
(() => {
  const creation=document.getElementById("creation");
  if(!creation||document.getElementById("alterionPicker"))return;
  const backdrop=document.createElement("div");
  backdrop.className="alterion-picker-backdrop";
  backdrop.id="alterionPicker";
  backdrop.hidden=true;
  backdrop.innerHTML='<section class="alterion-picker-dialog" role="dialog" aria-modal="true" aria-labelledby="alterionPickerTitle"><header class="alterion-picker-head"><div class="alterion-picker-headline"><div><div class="alterion-picker-kicker">ALTERION · Forje sua identidade</div><h2 id="alterionPickerTitle">Escolha seu caminho</h2><p id="alterionPickerDescription">Cada escolha muda sua jornada.</p></div><button type="button" class="alterion-picker-close" aria-label="Fechar seleção">×</button></div></header><div class="alterion-picker-tools"><input class="alterion-picker-search" id="alterionPickerSearch" aria-label="Pesquisar personagem" type="search" autocomplete="off" placeholder="Pesquisar..."><div class="alterion-picker-count"><span id="alterionPickerCount">0 opções</span><span>Toque em uma opção para selecionar</span></div></div><div class="alterion-picker-options" id="alterionPickerOptions"></div></section>';
  document.body.appendChild(backdrop);
  const search=backdrop.querySelector("#alterionPickerSearch");
  const list=backdrop.querySelector("#alterionPickerOptions");
  const count=backdrop.querySelector("#alterionPickerCount");
  const title=backdrop.querySelector("#alterionPickerTitle");
  const description=backdrop.querySelector("#alterionPickerDescription");
  const close=()=>{backdrop.hidden=true;document.body.style.overflow="";active=null;};
  let active=null,items=[];
  const escapeHTML=value=>String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const normalize=value=>String(value??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
  const glyphs={race:"✦",role:"⚔",specialty:"✧",difficulty:"◈"};
  const labels={race:"Raça",role:"Classe",specialty:"Especialidade",difficulty:"Dificuldade"};
  function describe(select,value){
    if(select.id==="race"){
      const race=window.MYTHOS_RACES?.find(x=>x.name===value);
      return race?[race.heritage?.desc,race.lore].filter(Boolean).join(" "):"Uma linhagem única de Alterion.";
    }
    if(select.id==="role"){
      const role=window.MYTHOS_ARCHETYPES?.[value];
      return role?[role.desc,role.passive].filter(Boolean).join(" "):"Um estilo próprio para enfrentar os desafios do mundo.";
    }
    if(select.id==="difficulty"){
      const level=window.MYTHOS_DIFFICULTIES?.[value];
      return level?.desc||"Define o nível de desafio da sua jornada.";
    }
    if(select.id==="specialty"){
      const specialty=window.ALTERION_SPECIALTIES?.[value];
      if(specialty){
        const statNames={strength:"Força",agility:"Agilidade",intellect:"Intelecto",vitality:"Vitalidade",charisma:"Carisma",perception:"Percepção",luck:"Sorte"};
        const bonuses=Object.entries(specialty.stats||{}).map(([key,amount])=>"+"+amount+" "+(statNames[key]||key));
        if(specialty.hp)bonuses.push("+"+specialty.hp+" Vida");
        if(specialty.energy)bonuses.push("+"+specialty.energy+" Energia");
        return [specialty.passive,bonuses.length?"Bônus iniciais: "+bonuses.join(", "):""].filter(Boolean).join(" ");
      }
      const text=document.getElementById("specialtyInfo")?.innerText||"";
      return text.replace(/\s+/g," ").slice(0,190)||"Uma especialização para definir seu estilo de jogo.";
    }
    return "Escolha para personalizar seu personagem.";
  }
  function readItems(){
    if(active?.id==="race"&&window.MYTHOS_RACES?.length){
      return window.MYTHOS_RACES.map(r=>({value:r.name,label:r.name,desc:describe(active,r.name)}));
    }
    return [...active.options].filter(o=>o.value).map(o=>({value:o.value,label:o.textContent.trim(),desc:describe(active,o.value)}));
  }
  function render(){
    const q=normalize(search.value);
    const filtered=items.filter(x=>normalize(x.label+" "+x.desc).includes(q));
    count.textContent=filtered.length+" de "+items.length+" opções";
    list.innerHTML=filtered.length?filtered.map((item,i)=>'<button type="button" class="alterion-picker-option" data-picker-value="'+escapeHTML(item.value)+'" aria-pressed="'+(active.value===item.value)+'"><span class="alterion-picker-sigil">'+glyphs[active.id]+'</span><span class="alterion-picker-option-copy"><strong>'+escapeHTML(item.label)+'</strong><span>'+escapeHTML(item.desc)+'</span></span></button>').join(""):'<div class="alterion-picker-empty">Não encontrei essa opção. Tente outro termo.</div>';
  }
  function open(select){
    active=select;
    if(select.id==="race"){
      const raceSearch=document.getElementById("raceSearch");
      if(raceSearch&&raceSearch.value){raceSearch.value="";raceSearch.dispatchEvent(new Event("input",{bubbles:true}));}
    }
    items=readItems();
    title.textContent=select.id==="race"?"Escolha sua raça":select.id==="role"?"Escolha sua classe":select.id==="specialty"?"Escolha sua especialidade":"Escolha a dificuldade";
    description.textContent=select.id==="race"?"Conheça os povos e as linhagens de Alterion.":select.id==="role"?"Escolha como quer encarar os desafios da jornada.":select.id==="specialty"?"Escolha uma especialidade para complementar sua classe.":"Ajuste o nível de desafio da sua jornada.";
    search.value="";
    search.placeholder="Pesquisar "+labels[select.id].toLowerCase()+"...";
    backdrop.hidden=false;
    document.body.style.overflow="hidden";
    render();
    setTimeout(()=>search.focus(),30);
  }
  function enhance(select){
    if(!select||select.dataset.alterionPicker==="1")return;
    select.dataset.alterionPicker="1";
    select.classList.add("alterion-native-select");
    const trigger=document.createElement("button");
    trigger.type="button";
    trigger.className="alterion-picker-trigger";
    trigger.innerHTML='<span class="picker-trigger-main"><small>'+labels[select.id]+'</small><strong></strong></span><span class="picker-chevron">⌄</span>';
    const value=trigger.querySelector("strong");
    const sync=()=>{value.textContent=select.selectedOptions[0]?.textContent?.trim()||"Selecionar";};
    select.addEventListener("change",sync);
    trigger.addEventListener("click",()=>open(select));
    select.insertAdjacentElement("afterend",trigger);
    sync();
  }
  ["race","role","difficulty","specialty"].forEach(id=>enhance(document.getElementById(id)));
  const observer=new MutationObserver(()=>enhance(document.getElementById("specialty")));
  observer.observe(creation,{childList:true,subtree:true});
  list.addEventListener("click",event=>{
    const option=event.target.closest("[data-picker-value]");
    if(!option||!active)return;
    const value=option.dataset.pickerValue;
    if(active.id==="race"){
      const raceSearch=document.getElementById("raceSearch");
      if(raceSearch&&raceSearch.value){raceSearch.value="";raceSearch.dispatchEvent(new Event("input",{bubbles:true}));}
    }
    active.value=value;
    active.dispatchEvent(new Event("change",{bubbles:true}));
    active.dispatchEvent(new Event("input",{bubbles:true}));
    close();
  });
  search.addEventListener("input",render);
  backdrop.querySelector(".alterion-picker-close").addEventListener("click",close);
  backdrop.addEventListener("click",event=>{if(event.target===backdrop)close();});
  document.addEventListener("keydown",event=>{if(!backdrop.hidden&&event.key==="Escape")close();});
})();
