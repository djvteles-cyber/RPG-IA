(() => {
  const oldTrade=M.trade, oldTravel=M.travel, oldCombat=M.combat;
  const $f=id=>document.getElementById(id);
  const ranks=[
    {min:0,name:"Desconhecido",perk:"Sem benefício especial."},
    {min:10,name:"Conhecido",perk:"Acesso aos primeiros benefícios."},
    {min:25,name:"Aliado",perk:"Benefícios melhores."},
    {min:50,name:"Confiável",perk:"Benefícios avançados."},
    {min:80,name:"Figura influente",perk:"Acesso a todos os benefícios da facção."}
  ];
  const rankFor=value=>ranks.filter(r=>value>=r.min).at(-1);
  const guildDiscount=value=>value>=80?.15:value>=50?.10:value>=25?.06:value>=10?.03:0;
  const watchBonus=value=>value>=80?8:value>=50?5:value>=25?3:value>=10?1:0;
  const crownBonus=value=>value>=80?.15:value>=50?.10:value>=25?.06:value>=10?.03:0;
  const rep=(s,id)=>Math.max(0,Number(s?.player?.rep?.[id]||0));
  M.trade=function(s,side,item,qty=1){
    const before=s.player.gold;
    const result=oldTrade(s,side,item,qty);
    if(result.startsWith("Compra realizada:")){
      const paid=before-s.player.gold;
      const refund=Math.floor(paid*guildDiscount(rep(s,"guild")));
      s.player.gold+=refund;
      if(refund) return result+" Desconto da Liga: "+refund+" moedas.";
    }else if(result.startsWith("Venda realizada:")){
      const earned=s.player.gold-before;
      const bonus=Math.floor(earned*guildDiscount(rep(s,"guild")));
      s.player.gold+=bonus;
      if(bonus)return result+" Bônus da Liga: "+bonus+" moedas.";
    }
    return result;
  };
  M.travel=function(s,to){
    const before=s.player.region;
    const result=oldTravel(s,to);
    if(s.player.region!==before){
      const bonus=watchBonus(rep(s,"watch"));
      s.player.energy=Math.min(s.player.maxEnergy,s.player.energy+bonus);
      if(bonus){s.journal.unshift({day:s.player.day,text:"Privilégio dos Vigias: +"+bonus+" energia na viagem."});s.journal=s.journal.slice(0,80);}
    }
    return result;
  };
  M.combat=function(s,...args){
    const goldBefore=s.player.gold;
    const result=oldCombat(s,...args);
    if(!s.combat&&s.player.gold>goldBefore){
      const bonus=Math.floor((s.player.gold-goldBefore)*crownBonus(rep(s,"crown")));
      s.player.gold+=bonus;
      if(bonus){s.journal.unshift({day:s.player.day,text:"Recompensa da Aliança: +"+bonus+" moedas pela vitória."});s.journal=s.journal.slice(0,80);}
    }
    return result;
  };
  const nav=document.querySelector(".nav");
  const btn=document.createElement("button");
  btn.dataset.tab="faction-ranks";btn.textContent="⚑ Facções";
  nav.appendChild(btn);
  const panel=document.createElement("section");
  panel.className="tabs";panel.id="tab-faction-ranks";
  panel.innerHTML='<div class="panel"><div class="eyebrow">Reputação e influência</div><h2>Reputação nas facções</h2><p class="muted">Suas atitudes e seus serviços melhoram sua reputação. Quanto maior sua posição, mais benefícios você desbloqueia.</p><div id="factionRankBoard"></div></div>';
  const journal=$f("tab-journal");journal.parentNode.insertBefore(panel,journal.nextSibling);
  function renderRanks(){
    if(!state)return;
    const definitions=[
      {id:"crown",name:"Aliança dos Dez Reinos",benefit:value=>"Bônus de "+Math.round(crownBonus(value)*100)+"% no ouro obtido em vitórias."},
      {id:"guild",name:"Liga dos Mercadores",benefit:value=>"Desconto de "+Math.round(guildDiscount(value)*100)+"% nas compras e bônus equivalente nas vendas."},
      {id:"watch",name:"Ordem dos Vigias",benefit:value=>"Recupera "+watchBonus(value)+" de energia ao concluir uma viagem."}
    ];
    $f("factionRankBoard").innerHTML=definitions.map(f=>{
      const value=rep(state,f.id),rank=rankFor(value);
      const next=ranks.find(r=>r.min>value);
      const progress=next?Math.min(100,(value-rank.min)/(next.min-rank.min)*100):100;
      return '<div class="entry"><div class="row"><b>'+esc(f.name)+'</b><span class="tag">'+esc(rank.name)+'</span></div><p>Reputação: '+value+'</p><p>'+esc(f.benefit(value))+'</p><div class="meter"><i style="width:'+progress+'%"></i></div><p class="tiny muted">'+(next?(next.min-value)+' pontos para '+esc(next.name):'Patente máxima alcançada')+'</p></div>';
    }).join("");
  }
  btn.addEventListener("click",()=>{
    document.querySelectorAll(".tabs").forEach(x=>x.classList.remove("active"));
    document.querySelectorAll("[data-tab]").forEach(x=>x.classList.remove("active"));
    panel.classList.add("active");btn.classList.add("active");renderRanks();
  });
  const previousRender=render;
  render=function(){previousRender();renderRanks();};
  renderRanks();
})();
