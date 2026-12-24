(() => {
  // ALTERION interactive intent engine
  const previousAct=M.act;
  const normalize=value=>String(value||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^\p{L}\p{N}\s]/gu," ").replace(/\s+/g," ").trim();
  const typoFixes={"proucurar":"procurar","proucurando":"procurando","envestigar":"investigar","procurá":"procurar","procurarrr":"procurar","investiga":"investigar"};
  const includesAny=(text,words)=>words.some(word=>text.includes(word));
  function expandNaturalIntent(text,s){
    let t=text;
    const groups=[
      [/\b(vasculhar|dar uma olhada|olhar ao redor|examinar os arredores|observar a regiao|procurar pistas|investigar os arredores)\b/g," explorar "],
      [/\b(recuperar minhas forcas|tirar um descanso|fazer uma pausa|repor as energias|me recuperar)\b/g," descansar "],
      [/\b(rumar para|partir rumo a|seguir viagem para|me deslocar para|quero chegar em|quero chegar a)\b/g," viajar para "],
      [/\b(comer alguma coisa|estou com fome|matar a fome)\b/g," comer pao "],
      [/\b(matar a sede|estou com sede|beber alguma coisa)\b/g," beber agua "],
      [/\b(conversar|bater papo|trocar uma ideia|puxar conversa)\b/g," falar "],
      [/\b(ajudar|dar uma mao|prestar ajuda|socorrer|auxiliar)\b/g," ajudar "],
      [/\b(quanto custa|ver os precos|consultar os precos)\b/g," mercado "],
      [/\b(o que tenho|o que esta comigo|minhas coisas)\b/g," inventario "]
    ];
    for(const [pattern,replacement] of groups)t=t.replace(pattern,replacement);
    if(includesAny(t,["ajudar","socorrer","auxiliar"])&&!includesAny(t,["maya","nina","leon"])){
      const nearby=Object.entries(s.world?.npcs||{}).find(([,npc])=>npc.region===s.player.region);
      if(nearby)t+=" "+nearby[0];
    }
    return t.replace(/\s+/g," ").trim();
  }
  const regionAliases={
    ruins:["ruins","vale","ruínas da cidade natal","cidade","capital"],
    trail:["trail","estrada","estrada dos sobreviventes","trilha"],
    ironpost:["ironpost","posto","posto do reino de ferro","reino de ferro"]
  };
  const itemAliases={
    bread:["pao","paes","comida","pao de viagem"],
    herb:["erva","ervas","erva medicinal","ervas medicinais"],
    bandage:["atadura","curativo"],
    iron:["ferro","minerio","minerio de ferro"],
    wood:["madeira"],
    leather:["couro"],
    silver:["prata"],
    relic:["reliquia"],
    sword:["espada","lamina"],
    water:["agua","aguas","agua potavel"]
  };
  const npcAliases={
    maya:["maya","comerciante","mercadora"],
    leon:["leon","capitao","capitao leon","guarda"],
    nina:["nina","batedora"]
  };
  function matchAlias(text,map){
    for(const [id,aliases] of Object.entries(map))if(aliases.some(a=>text===a||text.includes(a)))return id;
    return null;
  }
  function npcReply(s,id,input){
    const npc=s.world.npcs[id],rel=s.social?.[id]||{trust:0,affinity:0};
    const npcMemories=Array.isArray(npc.memory)?npc.memory:[];
    const currentText=normalize(input);
    const rememberedEntry=[...npcMemories].reverse().find(entry=>entry&&entry.text&&normalize(entry.text)!==currentText&&String(entry.text).trim().length>8);
    const rememberedText=rememberedEntry?String(rememberedEntry.text).slice(0,150):"";
    const t=normalize(input);
    const opening=rel.trust>=8?"Você já conquistou a confiança":rel.trust>=3?"A conversa parece mais natural":"Ainda existe certa cautela";
    let answer="";
    if(includesAny(t,["missao","trabalho","ajuda","servico","precisa de","precisam de"])){
      answer=npc.name+": "+npc.goal+". "+(id==="maya"?"Ainda não sabemos para onde as criaturas foram. Encontrar seus rastros pode ajudar.":"Tenho algumas informações. Comece investigando a região e depois conversamos.");
    }else if(includesAny(t,["rumor","noticia","aconteceu","perigo","problema","boato"])){
      answer=npc.name+": "+(id==="maya"?"Viram criaturas seguindo um brilho vermelho perto das ruínas.":id==="nina"?"Há marcas recentes perto das ruínas. Alguém passou por aqui há pouco.":"Leon ouviu versões diferentes sobre as transferências feitas pelo Reino de Ferro.");
    }else if(includesAny(t,["quem e voce","seu nome","sobre voce","quem voce e"])){
      answer=npc.name+": Sou "+npc.role.toLowerCase()+". "+npc.goal+".";
    }else if(includesAny(t,["obrigado","obrigada","valeu","agradeco"])){
      answer=npc.name+": Gentileza não resolve tudo, mas é um bom começo.";
    }else if(includesAny(t,["tchau","adeus","ate logo","vou embora"])){
      answer=npc.name+": Até mais. Tome cuidado nas estradas.";
    }else if(includesAny(t,["sim","concordo","aceito","vou ajudar"])){
      answer=npc.name+": Então está combinado. Suas ações vão mostrar se podemos confiar um no outro.";
    }else if(includesAny(t,["nao","recuso","discordo"])){
      answer=npc.name+": Entendo. A decisão é sua, mas a situação não vai desaparecer.";
    }else{
      answer=npc.name+": "+(id==="maya"?"Se encontrar pistas sobre as pessoas capturadas, volte para conversar comigo.":id==="nina"?"Preste atenção ao caminho. Às vezes, um detalhe ajuda a entender o que aconteceu.":"A disciplina ajuda a manter a ordem, mas ouvir os moradores também faz diferença.");
    }
    const talkResult=M.talk(s,id,input);
    if(talkResult==="Essa pessoa não está aqui.")return talkResult;
    const memoryLine=rememberedText?" Lembro que você comentou: “"+rememberedText+"”." : "";
    return talkResult+" "+opening+". "+answer+memoryLine;
  }
  function getItem(text){
    for(const [id,aliases] of Object.entries(itemAliases))if(aliases.some(a=>text.includes(a)))return id;
    return null;
  }
  function getRegion(text){
    for(const [id,aliases] of Object.entries(regionAliases))if(aliases.some(a=>text.includes(a)))return id;
    return null;
  }
  function response(s,input){
    let t=normalize(input);
    for(const [wrong,right] of Object.entries(typoFixes))t=t.replace(new RegExp("\\b"+wrong+"\\b","g"),right);
    t=expandNaturalIntent(t,s);
    if(!t)return "Escreva uma ação para continuar.";
    if(includesAny(t,["guilda","liga dos mercadores","sede da liga","sede dos mercadores"])&&!includesAny(t,["consultar contratos","contratos da guilda","mural da guilda","escrivao da guilda","escrivão da guilda"])){
      if(s.player.region!=="ruins")return "A sede das Caravanas Livres fica nas Ruínas da Cidade Natal. Veja o mapa para encontrar o local.";
      return "Você entra na sede da Liga dos Mercadores. O salão está cheio de sobreviventes trocando suprimentos. Um mural reúne pedidos de ajuda. Você pode dizer \"consultar contratos da guilda\" ou \"falar com o escrivão\".";
    }
    if(includesAny(t,["consultar contratos da guilda","contratos da guilda","mural da guilda"]))return "Há um pedido urgente no mural: Maya precisa de ajuda para localizar sobreviventes levados durante o Eclipse. Converse com ela para saber mais sobre a missão Ecos do Eclipse.";
    if(includesAny(t,["falar com o escrivao","falar com o escrivão","escrivao da guilda","escrivão da guilda"]))return "O escrivão da Liga consulta o registro: \"Os rastros do Eclipse continuam levando aos territórios das criaturas. Maya está reunindo sobreviventes para procurar as pessoas capturadas.\" Você pode procurar Maya nas Ruínas da Cidade Natal.";
    if(["continuar","continue","proximo","proxima","e agora","seguir","prosseguir","avancar","avançar"].includes(t)){
      const active=Object.keys(s.quests?.active||{});
      if(active.includes("route")){
        if(s.player.region==="trail")return "A investigação já começou. Procure sinais das pessoas capturadas nos arredores. Você pode dizer \"investigar a rota\" ou \"explorar a estrada\".";
        if(s.player.region==="ruins")return "A missão de Maya está em andamento. Siga para a Estrada dos Sobreviventes. Você pode dizer \"viajar para a Estrada dos Sobreviventes\".";
        return "A missão Ecos do Eclipse está ativa. Consulte o mapa e siga em direção à Estrada dos Sobreviventes.";
      }
      if(active.includes("watch"))return "Sua missão continua. Consulte \"missões\" para ver o próximo objetivo.";
      if(s.player.region==="ruins"&&s.world?.npcs?.maya?.region==="ruins")return "Maya pode ajudar a encontrar os sobreviventes desaparecidos. Diga \"falar com Maya\" ou \"perguntar a Maya sobre a rota\".";
      return "Sua jornada continua. Você pode explorar a região, consultar o mapa ou conversar com alguém por perto. Diga \"ajuda\" para ver os comandos.";
    }
    const mayaTrust=s.world?.npcs?.maya?.trust||0;
    const routeActive=!!s.quests?.active?.route;
    const recentMayaHook=(s.journal||[]).slice(0,14).some(entry=>/maya|rastro|caminho das criaturas|Estrada dos Sobreviventes/i.test(entry.text||""));
    const routeSearch=includesAny(t,["procurar","investigar","rastro","pessoas capturadas","criaturas","capturados","estrada","rota","rastros","ir procurar","ir investigar","ir atras","ir atrás"]);
    const helpMaya=includesAny(t,["ajudar maya","ajudar a maya","quero ajudar maya","quero ajudar a maya","auxiliar maya","ajudar maya vell","quero auxiliar maya"]);
    const helpNearbyMaya=includesAny(t,["ajudar","socorrer","auxiliar","dar uma mao","prestar ajuda"])&&s.world?.npcs?.maya?.region===s.player.region;
    if((helpMaya||helpNearbyMaya)&&!s.quests.completed.includes("route")){
      if(s.player.region!=="ruins")return "Maya está nas Ruínas da Cidade Natal. Volte para conversar com ela e aceitar a investigação das pessoas capturadas.";
      if(!routeActive){M.accept(s,"route");progress(s,"route","talk");}
      return "Você decidiu ajudar Maya. Missão aceita: siga os rastros das criaturas e encontre pistas sobre os capturados. Diga ‘ir procurar’ ou ‘viajar para a Estrada dos Sobreviventes’ para começar.";
    }
    if(["ok","okay","certo","beleza","combinado","pode deixar","vou ajudar","vou procurar","vou investigar"].includes(t)&&(mayaTrust>0||recentMayaHook)&&s.player.region==="ruins"&&!s.quests.completed.includes("route")){
      M.accept(s,"route");progress(s,"route","talk");
      return "Você aceitou ajudar Maya. Missão atualizada: investigue os sinais das criaturas na Estrada dos Sobreviventes. Diga \"ir procurar\" ou \"viajar para a Estrada dos Sobreviventes\".";
    }
    if(routeSearch&&!includesAny(t,["aceitar missao","pegar missao","iniciar missao","quero a missao"])&&(routeActive||mayaTrust>0||recentMayaHook)&&!s.quests.completed.includes("route")){
      if(!routeActive){M.accept(s,"route");if(mayaTrust>0)progress(s,"route","talk");}
      if(s.player.region==="ruins"){
        const before=s.player.region;
        const trip=M.travel(s,"trail");
        if(s.player.region===before)return trip;
        return trip+" A estrada mostra sinais de passagem recente. Agora procure pistas: diga \"procurar rastro\" ou \"investigar a rota\".";
      }
      if(s.player.region==="trail"){
        const before=s.player.day;
        const result=M.explore(s);
        if(s.player.day===before)return result;
        return result+" Você investigou a estrada e registrou o que encontrou. Volte às Ruínas da Cidade Natal e converse com Maya para relatar.";
      }
      return "A investigação aponta para a Estrada dos Sobreviventes. Consulte o mapa e escolha a rota até lá.";
    }
    if(["ok","okay","certo","beleza","entendi","ta bom"].includes(t))return "Certo. Você pode conversar com alguém, viajar, explorar ou consultar ajuda para ver as ações disponíveis.";
    if(includesAny(t,["ajuda","comandos","o que posso","como jogar","opcoes"])){
      return "Você pode: visitar a sede da guilda em Alterion, consultar contratos, explorar, viajar para a Estrada dos Sobreviventes ou Posto do Reino de Ferro, conversar com Maya/Nina/Leon, comprar ou vender itens, usar pão/água/ervas, fabricar ataduras, aceitar missão, consultar status, treinar atributos, descansar ou lutar. Também pode escrever frases naturais, como 'quero comprar 2 pães'.";
    }
    if(includesAny(t,["status","como estou","minha situacao","meu personagem"])){
      const p=s.player,n=s.needs||{hunger:100,thirst:100};
      return "Nível "+p.level+" · Vida "+p.hp+"/"+p.maxHp+" · Energia "+p.energy+"/"+p.maxEnergy+" · Ouro "+p.gold+" · Carisma "+(p.stats.charisma||5)+" · Fome "+n.hunger+" · Sede "+n.thirst+" · Região "+M.DATA.regions[p.region].name+".";
    }
    if(includesAny(t,["inventario","o que carrego","meus itens","itens que tenho"])){
      return s.player.inventory.length?"No inventário: "+s.player.inventory.map(x=>(M.DATA.items[x.item]?.name||x.item)+" × "+x.qty).join(", ")+".":"Sua mochila está vazia.";
    }
    if(includesAny(t,["explorar","investigar","procurar recursos","vasculhar"])){
      return M.explore(s);
    }
    if(includesAny(t,["descansar","dormir","recuperar energia","fazer uma pausa"])){
      return M.rest(s);
    }
    if(includesAny(t,["viajar","ir para","ir ate","seguir para","seguir ate","quero ir","partir para","caminhar ate","andar para"])){
      const destination=getRegion(t);
      if(destination)return M.travel(s,destination);
      return "Não identifiquei o destino. As rotas conhecidas incluem Ruínas da Cidade Natal, Estrada dos Sobreviventes e Posto do Reino de Ferro.";
    }
    if(includesAny(t,["comprar","quero comprar","adquirir"])){
      const item=getItem(t);if(!item)return "Qual item deseja comprar? Exemplos: pão, água, ervas, madeira ou ferro.";
      const qtyMatch=t.match(/\b(\d{1,2})\b/),qty=qtyMatch?Number(qtyMatch[1]):1;
      return M.trade(s,"buy",item,qty);
    }
    if(includesAny(t,["vender","quero vender","negociar venda"])){
      const item=getItem(t);if(!item)return "Qual item deseja vender? Diga o nome do item e a quantidade.";
      const qtyMatch=t.match(/\b(\d{1,2})\b/),qty=qtyMatch?Number(qtyMatch[1]):1;
      return M.trade(s,"sell",item,qty);
    }
    if(includesAny(t,["usar","comer","beber","consumir","tomar"])){
      const item=getItem(t);
      if(item)return M.useItem(s,item);
      if(includesAny(t,["pocao","cura"]))return "Você não tem poções na mochila. Pode usar ervas ou ataduras.";
      return "Qual item você quer usar: pão, água, ervas ou atadura?";
    }
    if(includesAny(t,["equipar","empunhar","usar como arma"])){
      const item=getItem(t);
      if(item&&M.DATA.items[item]?.type==="weapon")return M.equip(s,item);
      return "Qual arma deseja equipar? Diga, por exemplo, 'equipar espada'.";
    }
    if(includesAny(t,["fabricar","criar item","produzir","craft"])){
      if(includesAny(t,["atadura","curativo"]))return M.craft(s,"bandage");
      if(includesAny(t,["espada","lamina"]))return M.craft(s,"iron_blade");
      if(includesAny(t,["kit","viagem"]))return M.craft(s,"travel_kit");
      return "Receitas disponíveis: atadura (2 ervas), kit de viagem (2 pães + 1 madeira) e lâmina reforçada (4 ferros + 2 madeiras).";
    }
    if(includesAny(t,["aceitar missao","pegar missao","iniciar missao","quero a missao"])){
      if(includesAny(t,["rota","maya","comercio","ecos do eclipse"])){if(s.quests.active.route||s.quests.completed.includes("route"))return "A missão Ecos do Eclipse já está ativa ou foi concluída.";M.accept(s,"route");return "Você aceitou a missão Ecos do Eclipse.";}
      if(includesAny(t,["vigia","fronteira","nina","rastros do reino de ferro"])){if(s.quests.active.watch||s.quests.completed.includes("watch"))return "A missão Rastros do Reino de Ferro já está ativa ou foi concluída.";M.accept(s,"watch");return "Você aceitou a missão Rastros do Reino de Ferro.";}
      return "Qual delas você quer aceitar: Ecos do Eclipse, com Maya, ou Rastros do Reino de Ferro, com Nina?";
    }
    if(includesAny(t,["missao","missoes","tarefas","objetivos"])){
      const active=Object.entries(s.quests.active).map(([id,q])=>M.DATA.quests[id].title+": "+q.progress.map(x=>x.current+"/"+x.target+" "+x.text).join("; "));
      return active.length?"Missões ativas: "+active.join(" | "):"Você ainda não tem missões ativas. Converse com Maya ou Nina para saber o que precisa ser feito.";
    }
    if(includesAny(t,["treinar","aumentar atributo","melhorar atributo"])){
      const stat=includesAny(t,["charme","carisma","persuasao"])?"charisma":includesAny(t,["sorte"])?"luck":includesAny(t,["forca","força"])?"strength":includesAny(t,["agilidade","rapidez"])?"agility":includesAny(t,["inteligencia","intelecto","magia"])?"intellect":includesAny(t,["vitalidade","vida"])?"vitality":includesAny(t,["percepcao","percepção"])?"perception":null;
      return stat?M.train(s,stat):"Qual atributo deseja treinar? Força, Agilidade, Intelecto, Vitalidade, Percepção ou Carisma.";
    }
    if(includesAny(t,["atacar","lutar","combater","iniciar combate","procurar inimigo"])){
      if(!s.combat)M.beginCombat(s);
      return M.combat(s,"attack");
    }
    if(includesAny(t,["defender","proteger","bloquear"]))return M.combat(s,"guard");
    if(includesAny(t,["tecnica","habilidade especial","golpe especial"]))return M.combat(s,"skill");
    const npc=matchAlias(t,npcAliases);
    if(npc){
      if(includesAny(t,["falar","conversar","perguntar","dizer","contar","oi","ola","bom dia","boa tarde","boa noite","obrigado","ajuda","missao","rumor","quem"]))return npcReply(s,npc,input);
      return npcReply(s,npc,input);
    }
    if(includesAny(t,["falar com","conversar com","perguntar a","perguntar para"])){
      return "Com quem você quer conversar? Você conhece Maya, Leon e Nina, mas eles nem sempre estão na mesma região.";
    }
    if(includesAny(t,["oi","ola","bom dia","boa tarde","boa noite","olá"])){
      const here=Object.entries(s.world.npcs).find(([,n])=>n.region===s.player.region);
      return here?npcReply(s,here[0],input):"O vento atravessa a região. Não há ninguém próximo, mas você pode explorar ou viajar.";
    }
    if(includesAny(t,["mercado","loja","precos","estoque"])){
      const stock=s.world.markets[s.player.region]||{};
      return "Mercado local: "+Object.entries(stock).map(([id,n])=>(M.DATA.items[id]?.name||id)+" ("+n+" em estoque, "+M.price(s,id)+" ouro)").join("; ")+".";
    }
    if(includesAny(t,["mapa","regioes","onde estou","localizacao"])){
      return "Você está em "+M.DATA.regions[s.player.region].name+". Regiões alcançáveis: "+M.DATA.regions[s.player.region].links.map(id=>M.DATA.regions[id].name).join(", ")+".";
    }
    if(includesAny(t,["quem sou","minha origem","meu passado"])){
      const o=s.origin;
      return o?"Você tem "+o.age+" anos e veio de "+o.realmType+", "+o.family+". Sua posição familiar: "+o.sibling+". "+o.background:"Seu passado ainda está sendo descoberto.";
    }
    return "Não entendi essa ação com segurança. Tente 'ajuda' para ver comandos, ou seja mais específico: viajar para a Estrada dos Sobreviventes, falar com Maya, comprar pão, explorar ou consultar status.";
  }
  M.act=function(s,input){
    // Only the interpreted action should mutate the world; status/help queries stay read-only.
    return response(s,input);
  };
  window.MYTHOS_INTERACTION_ENGINE={version:"2.0",normalize,interpret:response};
})();
