/**
 * ALTERION — O MUNDO DESTRUÍDO
 * Campanha recriada: O Eclipse Vermelho.
 * 3 missões de prólogo + 1 capítulo inicial × 5 etapas × 10 missões = 53 missões.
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
 maya:{name:"Maya",role:"comerciante aventureira",voice:"prática, perspicaz e independente",desire:"manter rotas seguras entre os sobreviventes",secret:"conhece caminhos escondidos por territórios tomados pelas criaturas"},
 leon:{name:"Leon",role:"ex-soldado",voice:"reservado, disciplinado e desconfiado",desire:"impedir novos cativeiros",secret:"conhece as fortalezas e os registros militares do Reino de Ferro"},
 nina:{name:"Nina",role:"exploradora",voice:"observadora e cautelosa",desire:"descobrir a origem do Eclipse",secret:"encontrou sinais de que algumas criaturas seguem um chamado"},
 sister:{name:"Irmã do protagonista",role:"falecida durante o cativeiro",voice:"lembrada pelo protagonista como corajosa e determinada"},
 mother:{name:"Mãe do protagonista",role:"falecida durante o cativeiro",voice:"lembrada pelo protagonista como protetora e firme"}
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
  const sequential=STORY_BY_ID.get(STORY_NEXT[node.id]);
  let target=node.id.includes("-decisao-")&&sequential&&sequential.code===node.code?sequential.id:(node.targets[index]||STORY_NEXT[node.id]||null);
  if(node.id==="a2@203") target=rollForNode(campaign,node.id)<=10?"a2@649":"a2@730";
  if(node.id==="a3@257") target=rollForNode(campaign,node.id)<=50?"a3@795":"a3@869";
  const description=node.choices.length?"Sua decisão será registrada e terá consequência no caminho seguinte.":"A cena termina e a jornada segue para a próxima etapa disponível.";
  const key=node.choices.length?choice.key.toLowerCase():"continue";
  return {id:key,label:choice.label,description,followups:[{id:"confirm",label:"Confirmar escolha",outcome:{id:node.id+"-"+key,text:node.choices.length?"Você escolheu: "+choice.label:description,branch:{id:key,label:node.choices.length?"Opção "+choice.key:"Continuação"},nextSceneText:node.choices.length?"Escolha registrada: "+choice.label:description,target,effects:{world:1,trust:0,reputation:{},routes:{[key]:1}},flags:[node.id,key]}}]};
 });
 return {id:node.id,number:campaign.completed.length+1,chapter:node.kind==="part"?"story":"route",chapterTitle:node.title,title:node.title,stage:node.title,region:regionFor(node),premise:text+(campaign.nextSceneContext?"\n\nConsequência da escolha anterior: "+campaign.nextSceneContext:""),objective:node.choices.length?"Escolher como seguir, considerando o que você já descobriu.":"Acompanhar a cena e continuar quando estiver pronto.",characters:[],firstDecision:{prompt:node.choices.length?"Qual será sua decisão?":"Continue quando terminar de ler.",choices}};
}
export function createCampaign(seed=makeSeed()) {
 return {version:CAMPAIGN_VERSION,storyVersion:STORY_VERSION,seed:String(seed),title:CAMPAIGN_TITLE,age:12,playerName:"",opening:{text:"O Eclipse Vermelho começa na cidade natal."},origin:"A cidade natal e os acontecimentos do Eclipse Vermelho",currentMission:"prologue-1",missionOrder:[],missions:{},completed:[],decisions:{},rolls:{},pathHistory:[],pathScores:{family:0,truth:0,alliance:0,freedom:0},nextSceneContext:"",lastOutcome:null,timeSkipPending:false,flags:[],reputation:{survivors:0,caravans:0,iron:0,watch:0,free:0},relationships:{maya:0,leon:0,nina:0},worldState:{survival:0,freedom:0,family:0,alliance:0,truth:0},ending:null};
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
 return {id:"marco-de-sal",title:"O caminho para Marco de Sal",text:"A noite em Namar termina com um novo destino no horizonte. A investigação sobre a Passagem de Arven e os desaparecimentos continua em aberto. O primeiro arco termina aqui; a próxima jornada dependerá das decisões que ainda serão escritas.",familyReunited:false,openArc:true};
}
export function getCampaignSummary(campaign) {
 const current=campaign.currentMission?getMission(campaign)?.title:"Primeiro arco concluído";
 return {title:CAMPAIGN_TITLE,age:campaign.age,current,opening:campaign.opening.text,origin:campaign.origin,playerName:campaign.playerName||null};
}
export {CHAPTERS, STORY_NODES, STORY_NEXT, STORY_START};
