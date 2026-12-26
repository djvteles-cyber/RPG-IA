/**
 * ALTERION — O MUNDO DESTRUÍDO
 * Campanha recriada: O Eclipse Vermelho.
 * Campanha baseada nas rotas narrativas da V6, com escolhas permanentes.
 */
import { STORY_NODES, STORY_NEXT, STORY_START, STORY_VERSION } from "./alterion-story-v6.mjs";
export const CAMPAIGN_VERSION="6.0.0";
export const CAMPAIGN_TITLE="O Eclipse Vermelho";
export const WORLD={
 name:"Alterion",subtitle:"O Mundo Destruído",kingdomCount:10,knownKingdoms:["Reino ForKen"],
 premise:"O Eclipse Vermelho atingiu os dez reinos. Criaturas atravessaram o continente, atacaram cidades e levaram moradores. Quem conseguiu escapar agora tenta encontrar abrigo e entender o que aconteceu.",
 protagonist:"Nome escolhido pelo jogador. Tinha doze anos durante o Eclipse Vermelho e agora tem dezesseis.",
 centralConflict:"Lidar com as consequências do cativeiro, buscar justiça pelas perdas da família, proteger sobreviventes e descobrir a origem do Eclipse.",
 canon:["Os pais do protagonista morreram durante o ataque à cidade natal.","A mãe e a irmã morreram durante o cativeiro. A perda faz parte da história, sem cenas gráficas.","O protagonista permaneceu quatro anos em cativeiro no Reino ForKen.","Aos dezesseis anos, escapou durante uma revolta entre prisioneiros.","Depois da fuga, encontrou Maya, Leon e Nina.","O protagonista permanece sem nome até o jogador escolher um."]
};
export const CAST={
 daren:{name:"Daren",role:"prisioneiro mais velho de ForKen",voice:"direto, atento e pouco paciente",desire:"encontrar uma saída sem abandonar os outros prisioneiros"},
 breno:{name:"Breno",role:"comerciante de Estuter",voice:"prático e cauteloso",desire:"manter seus negócios funcionando sem assumir riscos desnecessários"},
 lysa:{name:"Lysa",role:"viajante encontrada na floresta",voice:"reservada e independente",desire:"seguir seu próprio caminho sem depender de desconhecidos"},
 mother:{name:"Mãe do protagonista",role:"falecida durante o cativeiro",voice:"lembrada pelo protagonista como protetora"},
 sister:{name:"Irmã do protagonista",role:"falecida durante o cativeiro",voice:"lembrada pelo protagonista como parte de sua família"}
};
export const FACTIONS={
 survivors:{name:"Aliança dos Sobreviventes",belief:"Comunidades isoladas precisam cooperar.",conflict:"A falta de recursos dificulta os acordos."},
 caravans:{name:"Caravanas Livres",belief:"Rotas seguras ajudam os reinos a se reconstruir.",conflict:"Alguns comerciantes tentam controlar passagens."},
 iron:{name:"Reino de Ferro",belief:"Ordem e força protegem as fronteiras.",conflict:"Parte da liderança usa o cativeiro para manter o poder."},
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
 const route=campaign.postRoute||campaign.initialRoute||"a";
 if(node.code==="A2"&&node.sourceLine<300)return rollForNode(campaign,node.id)<=10?findNode(n=>n.code==="A2"&&n.sourceLine>node.sourceLine&&n.title.includes("CONSEGUIU")):findNode(n=>n.code==="A2"&&n.sourceLine>node.sourceLine&&n.title.includes("RECUSADO"));
 if(node.code==="A3"&&node.sourceLine<300)return rollForNode(campaign,node.id)<=50?findNode(n=>n.code==="A3"&&n.sourceLine>node.sourceLine&&n.title.includes("CONSEGUIU")):findNode(n=>n.code==="A3"&&n.sourceLine>node.sourceLine&&n.title.includes("NÃO CONSEGUIU"));
 const aliases={"A1-A":"A1-1","A1-B":"A1-2","A1-C":"A1-3","A2-A":"A2-S1","A2-B":"A2-S2","A2-C":"A2-S3","A2-D":"A2-F1","A2-E":"A2-F2","A2-F":"A2-F3","A3-A":"A3-S1","A3-B":"A3-S2","A3-C":"A3-S3","A3-D":"A3-F1","A3-E":"A3-F2","A3-F":"A3-F3"};
 if(aliases[node.code])return after(aliases[node.code]);
 if(/^(A1-[123]|A2-[SF][123]|A3-[SF][123])$/.test(node.code))return findNode(n=>n.code==="CAMINHO A"&&n.sourceLine>1800&&n.choices.length>0);
 const bTargets={"B1-A":"B4-A","B1-B":"B4-B","B1-C":"B4-C","B2-A":"B4-A","B2-B":"B4-D","B2-C":"B4-A","B3-A":"B4-B","B3-B":"B4-B","B3-C":"B4-D"};
 if(bTargets[node.code])return after(bTargets[node.code]);
 const cTargets={"C1-A":"C4-A","C1-B":"C4-B","C1-C":"C4-C","C2-A":"C4-C","C2-B":"C4-B","C2-C":"C4-C","C3-A":"C4-A","C3-B":"C4-A","C3-C":"C4-C"};
 if(cTargets[node.code])return after(cTargets[node.code]);
 if(node.code==="A4-C")return findNode(n=>n.code==="A4-D");
 if(node.code==="A4-D")return findNode(n=>n.code==="A4-E");
 if(node.code==="A4-F"||node.code==="A4-H"||node.code==="C4-A3"||node.code==="C4-B1"||node.code==="C4-B2"||node.code==="C4-B3"||node.code==="C4-C1"||node.code==="C4-C2"||node.code==="C4-C3")return findNode(n=>n.code==="PARTE 7");
 if(node.code==="A4-G")return findNode(n=>n.code==="CAMINHO A"&&n.sourceLine>1800);
 if(node.code.startsWith("VÁRZEA-"))return findNode(n=>n.code==="PARTE 8");
 if(node.code.startsWith("INCIDENTE-"))return findNode(n=>n.code==="PARTE 9");
 if(node.code.startsWith("PONTO-"))return findNode(n=>n.code==="PARTE 10");
 if(node.code==="PARTE 10")return findNode(n=>n.code==="PARTE 11");
 if(node.code==="PARTE 11")return findNode(n=>n.code==="11-"+route.toUpperCase());
 if(/^11-[ABC][123]$/.test(node.code))return findNode(n=>n.code==="PARTE 12");
 if(node.code==="PARTE 12")return findNode(n=>n.code==="12-"+route.toUpperCase());
 if(/^12-A[123]$/.test(node.code)||node.code==="12-B"||node.code==="12-C")return findNode(n=>n.code==="PARTE 13");
 if(node.code==="PARTE 13")return findNode(n=>n.code==="13-"+route.toUpperCase());
 if(node.code==="13-A1-A"||node.code==="13-A1-C"||node.code==="13-A2"||node.code==="13-A3"||node.code.startsWith("13-B1-")||node.code==="13-C1"||node.code==="13-C3")return findNode(n=>n.code==="PARTE 15");
 if(node.code==="13-A1-B"||node.code==="13-C2")return findNode(n=>n.code==="PARTE 14");
 if(node.code==="13-B")return findNode(n=>n.code==="13-B1");
 if(node.code==="PARTE 14")return null;
 if(node.code.startsWith("14-"))return findNode(n=>n.code==="PARTE 15");
 if(node.code==="PARTE 15")return null;
 if(node.code.startsWith("15-"))return null;
 return STORY_NEXT[node.id]||null;
}
function targetForChoice(campaign,node,index){
 if(node.code==="PARTE 10")return partDecision(11,Number((node.id.match(/decisao-(\d+)/)||[])[1]||1));
 if(node.code==="PARTE 11"){
  const decision=Number((node.id.match(/decisao-(\d+)/)||[])[1]||1);
  if(decision===1&&index===2)return partDecision(11,4);
  if(decision===3)return partDecision(13,4);
  return partDecision(12,1);
 }
 if(node.code==="PARTE 12")return campaign.postRoute==="b"?partDecision(13,3):campaign.postRoute==="c"?partDecision(13,4):partDecision(13,1);
 if(node.code==="PARTE 13"){
  const decision=Number((node.id.match(/decisao-(\d+)/)||[])[1]||1);
  if(decision===1&&index===0)return partDecision(13,2);
  return findNode(n=>n.code==="PARTE 14");
 }
 return node.targets[index]||null;
}

const OPENING_SCENES = [
 {id:"prologue-1",title:"O Eclipse Vermelho",region:"Cidade natal",text:"Você tem doze anos. Uma sombra avermelhada cobre o céu. O silêncio dura pouco: um portal se abre perto das casas e criaturas desconhecidas invadem a cidade. Seu pai pede que você fique perto da família enquanto todos tentam encontrar abrigo.",choices:[
  ["stay","Ficar perto da família","Você permanece ao lado dos seus pais enquanto a rua começa a se esvaziar."],
  ["neighbor","Ajudar uma vizinha a sair da rua","Você ajuda uma moradora a alcançar uma passagem segura antes de voltar para sua família."],
  ["lookout","Observar a rua antes de atravessar","Você identifica uma rota menos exposta e avisa sua família."]
 ]},
 {id:"prologue-2",title:"A queda da cidade",region:"Cidade natal",text:"A fuga é interrompida. Seu pai morre tentando proteger a família. No caos que se segue, sua mãe e sua irmã são capturadas pelas criaturas. Você tenta alcançá-las, mas soldados do Reino ForKen retiram você da região. A perda fica marcada na sua memória.",choices:[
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
 return {id:scene.id,number:campaign.completed.length+1,chapter:"prologue",chapterTitle:"O Eclipse Vermelho",stage:scene.title,region:scene.region,title:scene.title,premise:scene.text,objective:"Escolher como agir nesta etapa da história.",characters:[],firstDecision:{prompt:"O que você faz?",choices:scene.choices.map(([key,label,description])=>({id:key,label,description,followups:[{id:"confirm",label:"Confirmar escolha",outcome:{id:scene.id+"-"+key,text:description,branch:{id:key,label},nextSceneText:description,effects:{world:1,trust:0,reputation:{},routes:{[key]:1},flags:[scene.id,key]},flags:[scene.id,key]}}]}))}};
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
  const target=node.choices.length?targetForChoice(campaign,node,index):nextTargetFor(campaign,node);
  const description=node.choices.length?"Sua decisão será registrada e terá consequência no caminho seguinte.":"A cena termina e a jornada segue para a próxima etapa disponível.";
  const key=node.choices.length?choice.key.toLowerCase():"continue";
  return {id:key,label:choice.label,description,followups:[{id:"confirm",label:"Confirmar escolha",outcome:{id:node.id+"-"+key,text:node.choices.length?"Você escolheu: "+choice.label:description,branch:{id:key,label:node.choices.length?"Opção "+choice.key:"Continuação"},nextSceneText:node.choices.length?"Escolha registrada: "+choice.label:description,target,effects:{world:1,trust:0,reputation:{},routes:{[key]:1}},flags:[node.id,key]}}]};
 });
 return {id:node.id,sourceCode:node.code,sourceLine:node.sourceLine,number:campaign.completed.length+1,chapter:node.kind==="part"?"story":"route",chapterTitle:node.title,title:node.title,stage:node.title,region:regionFor(node),premise:text+(campaign.nextSceneContext?"\n\nConsequência da escolha anterior: "+campaign.nextSceneContext:""),objective:node.choices.length?"Escolher como seguir, considerando o que você já descobriu.":"Acompanhar a cena e continuar quando estiver pronto.",characters:[],firstDecision:{prompt:node.choices.length?"Qual será sua decisão?":"Continue quando terminar de ler.",choices}};
}
export function createCampaign(seed=makeSeed()) {
 return {version:CAMPAIGN_VERSION,storyVersion:STORY_VERSION,seed:String(seed),title:CAMPAIGN_TITLE,age:12,playerName:"",opening:{text:"O Eclipse Vermelho começa na cidade natal."},origin:"A cidade natal e os acontecimentos do Eclipse Vermelho",currentMission:"prologue-1",missionOrder:[],missions:{},completed:[],decisions:{},rolls:{},pathHistory:[],initialRoute:null,postRoute:null,routeScores:{},pathScores:{family:0,truth:0,alliance:0,freedom:0},nextSceneContext:"",lastOutcome:null,timeSkipPending:false,flags:[],reputation:{survivors:0,caravans:0,iron:0,watch:0,free:0},relationships:{daren:0,breno:0,lysa:0,guild:0,messenger:0},worldState:{survival:0,freedom:0,family:0,alliance:0,truth:0},ending:null};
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
export function resolveChoice(campaign,missionId,approachId,followupId) {
 if(!campaign||missionId!==campaign.currentMission)throw Error("Esta etapa não é a etapa atual.");
 if(campaign.completed.includes(missionId))throw Error("Esta etapa já foi concluída.");
 const mission=getMission(campaign,missionId);
 const sourceNode=STORY_BY_ID.get(missionId);
 if(sourceNode?.code==="PARTE 3")campaign.initialRoute=approachId;
 if(sourceNode?.code==="PARTE 9")campaign.postRoute=approachId;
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
 const reachedNamar=campaign.completed.some(id=>STORY_BY_ID.get(id)?.code==="15-A");
 if(reachedNamar)return {id:"marco-de-sal",title:"O caminho para Marco de Sal",text:"A noite em Namar termina com um novo destino no horizonte. A investigação sobre a Passagem de Arven e os desaparecimentos continua em aberto. O primeiro arco termina aqui; a próxima jornada dependerá das decisões que ainda serão escritas.",familyReunited:false,openArc:true};
 return {id:"rota-em-aberto",title:"A estrada continua",text:"O caminho escolhido segue além do que você consegue ver. As decisões desta rota foram registradas, mas o destino ainda não está confirmado.",familyReunited:false,openArc:true};
}
export function getCampaignSummary(campaign) {
 const current=campaign.currentMission?getMission(campaign)?.title:(campaign.ending?.id==="marco-de-sal"?"Primeiro arco concluído":"A jornada segue em aberto");
 return {title:CAMPAIGN_TITLE,age:campaign.age,current,opening:campaign.opening.text,origin:campaign.origin,playerName:campaign.playerName||null};
}
export {CHAPTERS, STORY_NODES, STORY_NEXT, STORY_START};
