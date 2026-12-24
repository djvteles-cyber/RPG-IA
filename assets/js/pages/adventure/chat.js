(() => {
  const adventure=document.getElementById("tab-adventure");
  const columns=adventure.querySelector(".columns");
  const panel=document.createElement("div");
  panel.className="panel";
  panel.style.marginTop="12px";
  panel.innerHTML='<div class="eyebrow">Acontecimentos do mundo</div><h3>Um acontecimento exige sua decisão</h3><div id="narratorChoiceBoard"></div>';
  columns.parentNode.insertBefore(panel,columns);
  function renderNarratorChoice(){
    if(!state)return;
    const board=document.getElementById("narratorChoiceBoard");
    const events=state.narrative?.events||[];
    const event=events.find(x=>!x.resolved);
    if(!event){
      board.innerHTML='<p class="muted">Nenhum acontecimento aguardando decisão. Continue sua jornada para receber novos eventos.</p>';
      return;
    }
    board.innerHTML='<div class="log">'+esc(event.text)+'</div><div class="row" style="flex-wrap:wrap">'+
      event.choices.map((choice,i)=>'<button data-narrator-choice="'+i+'">'+esc(choice)+'</button>').join("")+
      '</div><p class="tiny muted">Cada decisão pode alterar recursos, relações ou reputação.</p>';
  }
  function resolveNarratorChoice(index){
    const event=(state.narrative?.events||[]).find(x=>!x.resolved);
    if(!event)return;
    let result="";
    if(index===0){
      if(state.player.energy<5)result="Energia insuficiente para investigar.";
      else{
        state.player.energy-=5;
        const resources=M.DATA.regions[state.player.region].resources;
        const item=resources[Math.floor(Math.random()*resources.length)];
        const own=state.player.inventory.find(x=>x.item===item);
        if(own)own.qty++;else state.player.inventory.push({item,qty:1});
        result="Você investigou a situação e encontrou: "+(M.DATA.items[item]?.name||item)+".";
      }
    }else if(index===1){
      const here=Object.entries(state.world.npcs).find(([id,n])=>n.region===state.player.region);
      result=here?M.talk(state,here[0],"Conversa iniciada por um acontecimento do narrador."):"Não há ninguém por perto para conversar.";
    }else if(index===2){
      const here=Object.entries(state.world.npcs).find(([id,n])=>n.region===state.player.region);
      const food=state.player.inventory.find(x=>x.item==="bread"&&x.qty>0);
      if(food){
        M.useItem(state,"bread");
        if(here){state.world.npcs[here[0]].trust+=2;state.social[here[0]]||={trust:0,affinity:0,firstImpression:0,history:[]};state.social[here[0]].trust+=2;state.social[here[0]].affinity=Math.min(100,state.social[here[0]].affinity+4);}
        result="Você compartilhou suprimentos e ajudou alguém da região.";
      }else if(state.player.gold>=5){
        state.player.gold-=5;
        if(here&&state.world.npcs[here[0]].faction)state.player.rep[state.world.npcs[here[0]].faction]=(state.player.rep[state.world.npcs[here[0]].faction]||0)+2;
        result="Você contribuiu com 5 moedas para ajudar a comunidade.";
      }else result="Você não tem pão nem 5 moedas para oferecer ajuda.";
    }else{
      result="Você decidiu não se envolver. O mundo seguirá seu curso.";
    }
    if(/insuficiente|não há ninguém|não tem pão/.test(result))return say("Narrador",result);
    event.resolved=true;event.outcome=result;
    state.journal.unshift({day:state.player.day,text:"Decisão do mundo — "+event.reason+": "+result});
    say("Narrador",result);render();persist();
  }
  panel.addEventListener("click",e=>{
    const b=e.target.closest("[data-narrator-choice]");
    if(!b||!state)return;
    resolveNarratorChoice(Number(b.dataset.narratorChoice));
  });
  const oldRender=render;
  render=function(){oldRender();renderNarratorChoice();};
  renderNarratorChoice();
})();
