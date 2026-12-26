/**
 * ALTERION — O MUNDO DESTRUÍDO
 * Campanha recriada: O Eclipse Vermelho.
 * Campanha baseada nas rotas narrativas da V6, com escolhas permanentes.
 */
import { STORY_NODES, STORY_NEXT, STORY_START, STORY_VERSION } from "./alterion-story-v6.mjs";
export const CAMPAIGN_VERSION="9.0.0";
export const CAMPAIGN_TITLE="O Eclipse Vermelho";
export const WORLD={
 name:"Alterion",subtitle:"O Mundo Destruído",kingdomCount:10,knownKingdoms:["Reino ForKen"],
 premise:"O Eclipse Vermelho atingiu os dez reinos. Criaturas atravessaram o continente, atacaram cidades e levaram moradores. Quem conseguiu escapar agora tenta encontrar abrigo e entender o que aconteceu.",
 protagonist:"Nome escolhido pelo jogador. Tinha doze anos durante o Eclipse Vermelho e agora tem dezesseis.",
 centralConflict:"Lidar com as consequências do cativeiro, buscar justiça pelas perdas da família, proteger sobreviventes e descobrir a origem do Eclipse.",
 canon:["O pai do protagonista morreu durante o ataque à cidade natal.","Durante o ataque, o protagonista presencia a mãe e a irmã sendo estupradas pelas criaturas enquanto é levado pelos soldados; elas morrem depois, durante o cativeiro. O acontecimento é tratado sem descrição gráfica.","O protagonista permaneceu quatro anos em cativeiro no Reino ForKen.","Aos dezesseis anos, escapou durante uma revolta entre prisioneiros.","Daren é um dos prisioneiros que influencia as possibilidades de fuga, conforme as decisões do jogador.","O protagonista permanece sem nome até o jogador escolher um."]
};
export const CAST={
 daren:{name:"Daren",role:"prisioneiro mais velho de ForKen",voice:"direto, atento e pouco paciente",desire:"encontrar uma saída sem abandonar os outros prisioneiros"},
 breno:{name:"Breno",role:"comerciante de Estuter",voice:"prático e cauteloso",desire:"manter seus negócios funcionando sem assumir riscos desnecessários"},
 lysa:{name:"Lysa",role:"viajante encontrada na floresta",voice:"reservada e independente",desire:"seguir seu próprio caminho sem depender de desconhecidos"},
 mother:{name:"Mãe do protagonista",role:"falecida durante o cativeiro",voice:"lembrada pelo protagonista como protetora"},
 sister:{name:"Irmã do protagonista",role:"falecida durante o cativeiro",voice:"lembrada pelo protagonista como parte de sua família"},
 traveler:{name:"Viajante experiente",role:"conhece as estradas próximas à ponte",voice:"prudente e direto",desire:"evitar que pessoas despreparadas se coloquem em risco"},
 recordkeeper:{name:"Responsável pelo registro",role:"cuida dos documentos de Namar",voice:"cuidadosa e objetiva",desire:"manter os registros corretos sem acusar ninguém sem provas"},
 messenger:{name:"Mensageiro local",role:"faz entregas entre comunidades",voice:"reservado e prático",desire:"cumprir suas entregas sem assumir compromissos precipitados"}
};
export const FACTIONS={
 survivors:{name:"Aliança dos Sobreviventes",belief:"Comunidades isoladas precisam cooperar.",conflict:"A falta de recursos dificulta os acordos."},
 caravans:{name:"Caravanas Livres",belief:"Rotas seguras ajudam os reinos a se reconstruir.",conflict:"Alguns comerciantes tentam controlar passagens."},
 iron:{name:"Reino ForKen",belief:"Ordem e força protegem as fronteiras.",conflict:"Parte da liderança usa o cativeiro para manter o poder."},
 watchers:{name:"Vigias do Eclipse",belief:"As criaturas devem ser estudadas para proteger os povoados.",conflict:"A investigação nem sempre chega a tempo."},
 free:{name:"Povoados Livres",belief:"Nenhum reino deve decidir sozinho o futuro dos sobreviventes.",conflict:"Comunidades independentes nem sempre agem em conjunto."}
};
const CHAPTERS=[];
function makeSeed(){if(typeof crypto!=="undefined"&&crypto.getRandomValues){const a=new Uint32Array(2);crypto.getRandomValues(a);return a[0].toString(36)+a[1].toString(36);}return Date.now().toString(36)+Math.random().toString(36).slice(2);}
function hashSeed(seed){let hash=2166136261;for(const char of String(seed)){hash^=char.charCodeAt(0);hash=Math.imul(hash,16777619);}return hash>>>0;}
const findNode=(predicate)=>STORY_NODES.find(predicate)?.id||null;
const partDecision=(part,decision=1)=>findNode(node=>node.code==="PARTE "+part&&(node.id.endsWith("-decisao-"+decision)||(decision===1&&!node.id.includes("-decisao-"))));
function nextTargetFor(campaign,node){
 const after=(code)=>findNode(n=>n.code===code&&n.sourceLine>node.sourceLine);
 if(["17-A4","17-A5","17-A6"].includes(node.code))return findNode(n=>n.code==="18-A");
 if(node.code==="17-B4")return findNode(n=>n.code==="18-B");
 if(["17-C4A","17-C4B"].includes(node.code))return findNode(n=>n.code==="18-C");
 if(node.code==="17-C4C")return findNode(n=>n.code==="18-C4");
 if(["18-C4A","18-C4B","18-C4C"].includes(node.code))return findNode(n=>n.code==="18-C");
 if(node.code==="16-A3")return findNode(n=>n.code==="16-C");
 if(["16-C1","16-C2","16-C3"].includes(node.code))return findNode(n=>n.code==="17-C");
 if(node.code==="16-B3")return findNode(n=>n.code==="17-B");
 if(["17-A1","17-A2","17-A3"].includes(node.code))return findNode(n=>n.code==="17-A-CHEGADA");
 if(node.code==="17-B")return findNode(n=>n.code===(campaign.flags.includes("namar_depot_job_accepted")?"17-B1":campaign.flags.includes("namar_farmer_job_accepted")?"17-B2":"17-B3"));
 if(["17-C1","17-C2","17-C3"].includes(node.code))return findNode(n=>n.code==="17-C4");
 const route=campaign.postRoute||campaign.initialRoute||"a";
 if(node.code==="A2"&&node.sourceLine<300)return rollForNode(campaign,node.id)<=10?findNode(n=>n.code==="A2"&&n.sourceLine>node.sourceLine&&n.title.includes("CONSEGUIU")):findNode(n=>n.code==="A2"&&n.sourceLine>node.sourceLine&&n.title.includes("RECUSADO"));
 if(node.code==="A3"&&node.sourceLine<300)return rollForNode(campaign,node.id)<=50?findNode(n=>n.code==="A3"&&n.sourceLine>node.sourceLine&&n.title.includes("CONSEGUIU")):findNode(n=>n.code==="A3"&&n.sourceLine>node.sourceLine&&n.title.includes("NÃO CONSEGUIU"));
 const aliases={"A1-A":"A1-1","A1-B":"A1-2","A1-C":"A1-3","A2-A":"A2-S1","A2-B":"A2-S2","A2-C":"A2-S3","A2-D":"A2-F1","A2-E":"A2-F2","A2-F":"A2-F3","A3-A":"A3-S1","A3-B":"A3-S2","A3-C":"A3-S3","A3-D":"A3-F1","A3-E":"A3-F2","A3-F":"A3-F3"};
 if(aliases[node.code])return after(aliases[node.code]);
 if(/^(A1-[123]|A2-[SF][123]|A3-[SF][123])$/.test(node.code))return findNode(n=>n.code==="CAMINHO A"&&n.sourceLine>1800&&n.choices.length>0);
 const bTargets={"B1-A":"B4-A","B1-B":"B4-B","B1-C":"B4-C","B3-A":"B4-B","B3-B":"B4-B","B3-C":"B4-D"};
 if(bTargets[node.code])return after(bTargets[node.code]);
 const cTargets={"C1-A":"C4-A","C1-B":"C4-B","C3-C":"C4-C"};
 if(cTargets[node.code])return after(cTargets[node.code]);
 if(node.code==="A4-C")return findNode(n=>n.code==="A4-D");
 if(node.code==="A4-D")return findNode(n=>n.code==="A4-E");
 if(node.code==="A4-F"||node.code==="C4-A3"||node.code==="C4-B1"||node.code==="C4-B3"||node.code==="C4-C1"||node.code==="C4-C2"||node.code==="C4-C3")return findNode(n=>n.code==="PARTE 7");
 
 if(node.code.startsWith("VÁRZEA-"))return findNode(n=>n.code==="PARTE 8");
 if(node.code.startsWith("INCIDENTE-"))return findNode(n=>n.code==="PARTE 9");
 if(node.code.startsWith("PONTO-"))return findNode(n=>n.code==="PARTE 10");
 if(node.code==="PARTE 10")return findNode(n=>n.code==="10-"+route.toUpperCase());
 if(/^10-[ABC][123]$/.test(node.code))return findNode(n=>n.code==="PARTE 11");
 if(node.code==="PARTE 11")return findNode(n=>n.code==="11-"+route.toUpperCase());
 if(/^11-[ABC][123]$/.test(node.code))return findNode(n=>n.code==="PARTE 12");
 if(node.code==="PARTE 12")return findNode(n=>n.code==="12-"+route.toUpperCase());
 if(/^12-A[123]$/.test(node.code)||node.code==="12-B"||node.code==="12-C")return findNode(n=>n.code==="PARTE 13");
 if(node.code==="PARTE 13")return findNode(n=>n.code==="13-"+route.toUpperCase());
 if(node.code==="13-A1-A"||node.code==="13-A1-C"||node.code==="13-A2"||node.code==="13-A3"||node.code.startsWith("13-B1-")||node.code==="13-C1"||node.code==="13-C3")return findNode(n=>n.code==="PARTE 15");
 if(node.code==="13-A1-B"||node.code==="13-C2")return findNode(n=>n.code==="PARTE 14");
 if(node.code==="13-B")return findNode(n=>n.code==="13-B1");
 if(node.code.startsWith("14-"))return findNode(n=>n.code==="PARTE 15");
 if(node.code==="PARTE 14"||node.code==="PARTE 15")return null;
 if(node.code.startsWith("15-"))return null;
 return STORY_NEXT[node.id]||null;
}
function targetForChoice(campaign,node,index){
 if(node.code==="11-A3")return findNode(n=>n.code==="PARTE 12");
 if(node.code==="17-B4")return findNode(n=>n.code==="18-B");
 if(node.code==="18-B")return findNode(n=>n.code==="18-B"+String(index+1));
 if(node.code==="18-C4")return findNode(n=>n.code==="18-C4"+String.fromCharCode(65+index));
 return node.targets[index]||null;
}

const OPENING_SCENES = [
 {id:"prologue-1",title:"O Eclipse Vermelho",region:"Cidade natal",text:"Você tem doze anos. Uma sombra avermelhada cobre o céu. O silêncio dura pouco: um portal se abre perto das casas e criaturas desconhecidas invadem a cidade. Seu pai pede que você fique perto da família enquanto todos tentam encontrar abrigo.",choices:[
  ["stay","Ficar perto da família","Você permanece ao lado dos seus pais enquanto a rua começa a se esvaziar."],
  ["neighbor","Ajudar uma vizinha a sair da rua","Você ajuda uma moradora a alcançar uma passagem segura antes de voltar para sua família."],
  ["lookout","Observar a rua antes de atravessar","Você identifica uma rota menos exposta e avisa sua família."]
 ]},
 {id:"prologue-2",title:"A queda da cidade",region:"Cidade natal",text:"A fuga é interrompida. Seu pai morre tentando proteger a família. No caos que se segue, sua mãe e sua irmã são capturadas pelas criaturas. Enquanto os soldados do Reino ForKen arrastam você para longe, você ainda consegue vê-las sendo estupradas pelas criaturas. Você grita e tenta voltar, mas os soldados impedem. A imagem fica marcada na sua memória.",choices:[
  ["call","Chamar por sua mãe e irmã","Você tenta não perder de vista a direção em que foram levadas."],
  ["mark","Guardar a direção da captura","Mesmo sendo afastado pelos soldados, você memoriza os últimos pontos que conseguiu ver."],
  ["resist","Tentar voltar para a cidade","Os soldados impedem seu retorno. Você não consegue mudar o que aconteceu, mas não esquece o lugar."]
 ]},
 {id:"prologue-3",title:"Quatro anos em ForKen",region:"Reino ForKen",text:"Os anos seguintes são passados em cativeiro. Sua mãe e sua irmã morrem durante esse período. Você trabalha sob vigilância, enfrenta privações e aprende a observar os guardas. Daren, um prisioneiro mais velho, percebe que você espera uma chance de sair. Aos dezesseis anos, sinais de uma revolta começam a surgir entre os prisioneiros.",choices:[
  ["daren","Confiar no plano de Daren","Você combina um sinal com Daren e espera o momento certo para agir."],
  ["prisoners","Ajudar outros prisioneiros a se organizar","Você procura manter o grupo unido durante a confusão que se aproxima."],
  ["passage","Observar uma passagem lateral","Você memoriza uma rota alternativa, sem saber se estará livre quando a oportunidade surgir."]
 ]}
];
const OPENING_NEXT = {"prologue-1":"prologue-2","prologue-2":"prologue-3","prologue-3":STORY_START};
const STORY_BY_ID = new Map(STORY_NODES.map(node=>[node.id,node]));
const replaceName = (value,name) => String(value||"").replace(/Gabriel/g,name||"protagonista").replace(/GABRIEL/g,(name||"protagonista").toLocaleUpperCase("pt-BR"));
function openingMission(campaign,id) {
 const scene=OPENING_SCENES.find(item=>item.id===id);
 if(!scene)return null;
 const premise=scene.text+(campaign.nextSceneContext?"\n\nConsequência da escolha anterior: "+campaign.nextSceneContext:"");
 return {id:scene.id,number:campaign.completed.length+1,chapter:"prologue",chapterTitle:"O Eclipse Vermelho",stage:scene.title,region:scene.region,title:scene.title,premise,objective:"Escolher como agir nesta etapa da história.",characters:[],firstDecision:{prompt:"O que você faz?",choices:scene.choices.map(([key,label,description])=>({id:key,label,description,followups:[{id:"confirm",label:"Confirmar escolha",outcome:{id:scene.id+"-"+key,text:description,branch:{id:key,label},nextSceneText:description,effects:{world:1,trust:0,reputation:{},routes:{[key]:1},flags:[scene.id,key]},flags:[scene.id,key]}}]}))}};
}
function regionFor(node) {
 const text=(node.code+" "+node.title).toLocaleUpperCase("pt-BR");
 if(text.includes("NAMAR"))return "Namar";
 if(text.includes("VÁRZEA")||text.includes("PONTO"))return "Posto de Várzea";
 if(text.includes("ESTUTER")||/^[ABC][123]/.test(node.code))return "Estuter e arredores";
 if(text.includes("PONTE")||text.includes("ARVEN"))return "Passagem de Arven";
 if(text.includes("FLORESTA"))return "Floresta";
 return "Estrada entre regiões";
}
function rollForNode(campaign,nodeId) {
 if(campaign.rolls?.[nodeId])return campaign.rolls[nodeId];
 const value=(hashSeed(String(campaign.seed)+":"+nodeId)%100)+1;
 campaign.rolls||={};
 campaign.rolls[nodeId]=value;
 return value;
}
function storyMission(campaign,node) {
 const name=campaign.playerName||"protagonista";
 const text=replaceName(node.text,name).replace(/^[=\\-]{5,}$/gm,"").trim();
 const rawChoices=node.choices.length?node.choices:[{key:"CONTINUAR",label:"Continuar a história."}];
 const choices=rawChoices.map((choice,index)=>{
  const target=node.code==="18-B"?findNode(n=>n.code==="18-B"+String(index+1)):node.choices.length?targetForChoice(campaign,node,index):nextTargetFor(campaign,node);
  const description=node.choices.length?"Sua decisão será registrada e terá consequência no caminho seguinte.":"A cena termina e a jornada segue para a próxima etapa disponível.";
  const key=node.choices.length?choice.key.toLowerCase():"continue";
  return {id:key,label:choice.label,description,followups:[{id:"confirm",label:"Confirmar escolha",outcome:{id:node.id+"-"+key,text:node.choices.length?"Você escolheu: "+choice.label:description,branch:{id:key,label:node.choices.length?"Opção "+choice.key:"Continuação"},nextSceneText:node.choices.length?"Escolha registrada: "+choice.label:description,target,effects:{world:1,trust:0,reputation:{},routes:{[key]:1}},flags:[node.id,key]}}]};
 });
 return {id:node.id,sourceCode:node.code,sourceLine:node.sourceLine,number:campaign.completed.length+1,chapter:node.kind==="part"?"story":"route",chapterTitle:node.title,title:node.title,stage:node.title,region:regionFor(node),premise:text+(campaign.nextSceneContext?"\n\nConsequência da escolha anterior: "+campaign.nextSceneContext:""),objective:node.choices.length?"Escolher como seguir, considerando o que você já descobriu.":"Acompanhar a cena e continuar quando estiver pronto.",characters:[],firstDecision:{prompt:node.choices.length?"Qual será sua decisão?":"Continue quando terminar de ler.",choices}};
}
export function createCampaign(seed=makeSeed()) {
 return {version:CAMPAIGN_VERSION,storyVersion:STORY_VERSION,seed:String(seed),title:CAMPAIGN_TITLE,age:12,playerName:"",opening:{text:"O Eclipse Vermelho começa na cidade natal."},origin:"A cidade natal e os acontecimentos do Eclipse Vermelho",currentMission:"prologue-1",missionOrder:[],missions:{},completed:[],decisions:{},rolls:{},pathHistory:[],initialRoute:null,postRoute:null,routeScores:{},pathScores:{family:0,truth:0,alliance:0,freedom:0},nextSceneContext:"",lastOutcome:null,timeSkipPending:false,flags:[],reputation:{survivors:0,caravans:0,iron:0,watch:0,free:0},relationships:{daren:0,breno:0,lysa:0,guild:0,messenger:0,traveler:0,recordkeeper:0},worldState:{survival:0,freedom:0,family:0,alliance:0,truth:0},ending:null};
}
export function getMission(campaign,missionId=campaign.currentMission) {
 if(!missionId)return null;
 campaign.missions||={};
 if(campaign.missions[missionId])return campaign.missions[missionId];
 const opening=openingMission(campaign,missionId);
 if(opening)return campaign.missions[missionId]=opening;
 const node=STORY_BY_ID.get(missionId);
 if(!node)return null;
 return campaign.missions[missionId]=storyMission(campaign,node);
}
function applyChoiceConsequences(campaign,missionId,node,choiceId){
 const relationships=campaign.relationships||={};
 const world=campaign.worldState||={};
 const path=campaign.pathScores||={};
 const add=(object,key,value=1)=>{object[key]=(object[key]||0)+value;};
 const mark=(flag)=>{if(!campaign.flags.includes(flag))campaign.flags.push(flag);};
 if(missionId==="prologue-1"){
  if(choiceId==="stay"){add(path,"family");mark("stayed_with_family");}
  if(choiceId==="neighbor"){add(path,"alliance");mark("helped_neighbor");}
  if(choiceId==="lookout"){add(path,"truth");mark("route_observed");}
 }
 if(missionId==="prologue-2"){
  if(choiceId==="call"){add(path,"family");mark("called_for_family");}
  if(choiceId==="mark"){add(path,"truth");mark("capture_direction_remembered");}
  if(choiceId==="resist"){add(path,"freedom");mark("tried_to_return");}
 }
 if(missionId==="prologue-3"){
  if(choiceId==="daren"){add(relationships,"daren",2);add(world,"alliance");mark("daren_plan_trusted");}
  if(choiceId==="prisoners"){add(world,"alliance",2);mark("prisoners_organized");}
  if(choiceId==="passage"){add(world,"freedom");mark("side_passage_observed");}
 }
 if(node?.code==="PARTE 3"){
  campaign.initialRoute=choiceId;
  if(choiceId==="a"){add(path,"alliance");mark("route_guild");}
  if(choiceId==="b"){add(path,"survival");mark("route_forest");}
  if(choiceId==="c"){add(path,"survival");mark("route_road");}
 }
 if(node?.code==="B4-C"){
  mark("met_lysa");
  if(choiceId==="a")mark("lysa_knows_forken");
  if(choiceId==="b")mark("lysa_shared_her_route");
  if(choiceId==="c")mark("lysa_contact_ended_respectfully");
 }
 if(node?.code==="A4-C")mark("breno_offered_work");
 if(node?.code==="10-A"&&choiceId==="b"){add(relationships,"traveler");mark("traveler_discussion");}
 if(node?.code==="10-B"&&choiceId==="a"){add(relationships,"guild");mark("guild_honest_report");}
 if(node?.code==="13-A1"&&choiceId==="c")mark("met_namar_messenger");
 if(node?.code==="13-B1"&&choiceId==="a"){add(relationships,"guild");mark("guild_followup_report");}
 if(node?.code==="PARTE 14"&&choiceId==="a"){add(relationships,"recordkeeper");mark("recordkeeper_helped");}
 if(node?.code==="16-A1"||node?.code==="16-A2"){if(choiceId==="a"){mark("messenger_trip_accepted");add(relationships,"messenger");}else mark("messenger_trip_refused");}
 if(node?.code==="16-B1"){if(choiceId==="a")mark("namar_depot_job_accepted");else mark("namar_depot_job_refused");}
 if(node?.code==="16-B2"){if(choiceId==="a")mark("namar_farmer_job_accepted");else mark("namar_farmer_job_refused");}
 if(node?.code==="16-B3")mark("namar_no_service_accepted");
 if(node?.code==="17-A-CHEGADA")mark(({a:"marco_delivery_wait",b:"marco_public_entry",c:"marco_service_search"})[choiceId]);
 if(node?.code==="17-A2")mark("ancient_marker_symbol_observed");
 if(node?.code==="17-B1"||node?.code==="17-B2"||node?.code==="17-B3")mark("namar_day_choice_"+node.code.toLowerCase()+"_"+choiceId);
 if(node?.code==="17-B4")mark("namar_next_step_"+choiceId);
 if(node?.code==="17-C4")mark("independent_fork_"+choiceId);
 if(node?.code==="17-C2")mark("heard_of_unconfirmed_settlement");
 if(/^18-[ABC]/.test(node?.code||""))mark("part18_"+node.code.toLowerCase()+"_"+choiceId);
 if(node?.code==="PARTE 9"){
  campaign.postRoute=choiceId;
  if(choiceId==="a")add(world,"alliance");
  if(choiceId==="b")add(world,"truth");
  if(choiceId==="c")add(world,"freedom");
 }
}
export function resolveChoice(campaign,missionId,approachId,followupId) {
 if(!campaign)throw Error("Salvamento da campanha inválido.");
 if(campaign.completed.includes(missionId))throw Error("Esta etapa já foi concluída.");
 if(missionId!==campaign.currentMission)throw Error("Esta etapa não é a etapa atual.");
 const mission=getMission(campaign,missionId);
 const sourceNode=STORY_BY_ID.get(missionId);
 if(!mission)throw Error("Etapa não encontrada.");
 const approach=mission.firstDecision.choices.find(item=>item.id===approachId);
 const followup=approach?.followups.find(item=>item.id===followupId);
 if(!approach||!followup)throw Error("Escolha inválida.");
 const outcome=structuredClone(followup.outcome);
 campaign.decisions[missionId]={choice:approachId,confirmation:followupId,outcome:outcome.id};
 campaign.pathHistory.push({missionId,choice:approachId});
 campaign.completed.push(missionId);
 campaign.missionOrder.push(missionId);
 campaign.flags.push(...(outcome.flags||[]));
 applyChoiceConsequences(campaign,missionId,sourceNode,approachId);
 campaign.nextSceneContext=outcome.nextSceneText||outcome.text;
 let next=outcome.target||null;
 if(OPENING_NEXT[missionId])next=OPENING_NEXT[missionId];
 if(missionId==="prologue-3") {
  campaign.age=16;
  campaign.timeSkipPending=true;
  outcome.transition={id:"four-years-later",title:"Quatro anos depois",text:"Quatro anos se passaram. Você agora tem dezesseis anos. Uma revolta começa entre os prisioneiros do Reino ForKen, e a confusão abre uma oportunidade de fuga. O caminho escolhido durante o cativeiro influencia as pistas e os contatos que você conseguiu preservar."};
  outcome.text=outcome.transition.text;
  campaign.nextSceneContext="Durante o cativeiro, sua escolha foi registrada: "+approach.label;
 }
 if(next&&!STORY_BY_ID.has(next)&&!OPENING_SCENES.some(x=>x.id===next))next=null;
 campaign.currentMission=next;
 if(next)delete campaign.missions[next];
 else campaign.ending=calculateEnding(campaign);
 return {outcome,nextMission:next?getMission(campaign,next):null,completed:campaign.completed.length,ending:campaign.ending};
}
export function calculateEnding(campaign) {
 const codes=campaign.completed.map(id=>STORY_BY_ID.get(id)?.code).filter(Boolean);
 if(codes.some(code=>["18-A1","18-A2","18-A3"].includes(code)))return {id:"marco-de-sal-parte-18",title:"Marco de Sal: primeiros passos",text:"Você começou a construir seu lugar em Marco de Sal. As relações e oportunidades dependem do que realmente foi combinado.",familyReunited:false,openArc:true};
 if(codes.some(code=>["18-B1","18-B2","18-B3"].includes(code)))return {id:"namar-parte-18",title:"Namar: decisões locais",text:"Você definiu seu próximo passo em Namar. A comunidade permanece aberta, sem transformar propostas em obrigações.",familyReunited:false,openArc:true};
 if(codes.some(code=>["18-C1","18-C2","18-C3"].includes(code)))return {id:"estrada-parte-18",title:"A estrada solitária",text:"O encontro na construção terminou, mas a região ainda guarda perguntas sem resposta.",familyReunited:false,openArc:true};
 if(codes.some(code=>["17-A4","17-A5","17-A6"].includes(code)))return {id:"marco-de-sal",title:"Marco de Sal",text:"Você chegou a Marco de Sal. O que acontece depois depende das decisões tomadas na entrada e do que foi realmente combinado com o mensageiro.",familyReunited:false,openArc:true};
 if(codes.includes("17-B4"))return {id:"namar-continuacao",title:"Namar continua",text:"Você decidiu como seguirá em Namar. A comunidade permanece disponível, mas nenhum trabalho, pagamento ou viagem foi presumido além do que foi confirmado.",familyReunited:false,openArc:true};
 if(codes.some(code=>["17-C4A","17-C4B","17-C4C"].includes(code)))return {id:"estrada-independente",title:"A estrada continua",text:"Você seguiu por um dos caminhos depois da bifurcação. O destino ainda não foi confirmado e esta rota permanece independente.",familyReunited:false,openArc:true};
 const reachedMarco=codes.includes("15-A");
 const reachedNamar=codes.some(code=>/^15-[ABC]$/.test(code));
 if(reachedMarco)return {id:"marco-de-sal-pendente",title:"O caminho para Marco de Sal",text:"O mensageiro mencionou Marco de Sal, mas nenhum acordo de transporte foi fechado. A viagem ainda depende de uma decisão posterior.",familyReunited:false,openArc:true};
 if(reachedNamar)return {id:"namar-noite",title:"Uma noite em Namar",text:"A conversa termina e a comunidade segue sua rotina. A investigação permanece aberta.",familyReunited:false,openArc:true};
 return {id:"rota-em-aberto",title:"A estrada continua",text:"O caminho escolhido segue além do que você consegue ver. As decisões desta rota foram registradas, mas o destino ainda não está confirmado.",familyReunited:false,openArc:true};
}
export function getCampaignSummary(campaign) {
 const current=campaign.currentMission?getMission(campaign)?.title:(campaign.ending?.id==="marco-de-sal"?"Primeiro arco concluído":"A jornada segue em aberto");
 return {title:CAMPAIGN_TITLE,age:campaign.age,current,opening:campaign.opening.text,origin:campaign.origin,playerName:campaign.playerName||null};
}
export {CHAPTERS, STORY_NODES, STORY_NEXT, STORY_START};
