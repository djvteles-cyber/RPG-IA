/**
 * ALTERION — O MUNDO DESTRUÍDO
 * Campanha recriada: O Eclipse Vermelho.
 * 1 capítulo inicial × 5 etapas × 10 missões = 50 missões (5% da campanha planejada).
 */
export const CAMPAIGN_VERSION="3.1.0";
export const CAMPAIGN_TITLE="O Eclipse Vermelho";
export const WORLD={
 name:"Alterion",subtitle:"O Mundo Destruído",kingdomCount:10,knownKingdoms:["Reino de Ferro"],
 premise:"Dez reinos foram atingidos pelo Eclipse Vermelho. Criaturas surgiram pelo continente, destruíram cidades e capturaram pessoas.",
 protagonist:"Sem nome definido. Tinha doze anos durante o ataque à sua cidade e agora tem dezesseis.",
 centralConflict:"Encontrar a mãe e a irmã capturadas pelas criaturas, descobrir a origem do Eclipse e impedir que alguém volte a controlar seu poder.",
 canon:["Os pais do protagonista morreram diante dele durante o ataque à cidade natal.","Sua mãe e sua irmã foram capturadas pelas criaturas.","O protagonista foi levado ao Reino de Ferro e permaneceu quatro anos em cativeiro.","Aos dezesseis anos, escapou durante uma revolta entre prisioneiros.","Depois da fuga, encontrou Maya, Leon e Nina.","O protagonista permanece sem nome até o jogador escolher um."]
};
export const CAST={
 maya:{name:"Maya",role:"comerciante aventureira",voice:"prática, perspicaz e independente",desire:"manter rotas seguras entre os sobreviventes",secret:"conhece caminhos escondidos por territórios tomados pelas criaturas"},
 leon:{name:"Leon",role:"ex-soldado",voice:"reservado, disciplinado e desconfiado",desire:"impedir novos cativeiros",secret:"conhece as fortalezas e os registros militares do Reino de Ferro"},
 nina:{name:"Nina",role:"exploradora",voice:"observadora e cautelosa",desire:"descobrir a origem do Eclipse",secret:"encontrou sinais de que algumas criaturas seguem um chamado"},
 sister:{name:"Irmã do protagonista",role:"sobrevivente capturada",voice:"corajosa e determinada"},
 mother:{name:"Mãe do protagonista",role:"sobrevivente capturada",voice:"protetora e firme"}
};
export const FACTIONS={
 survivors:{name:"Aliança dos Sobreviventes",belief:"Comunidades isoladas precisam cooperar.",conflict:"A falta de recursos dificulta os acordos."},
 caravans:{name:"Caravanas Livres",belief:"Rotas seguras ajudam os reinos a se reconstruir.",conflict:"Alguns comerciantes tentam controlar passagens."},
 iron:{name:"Reino de Ferro",belief:"Ordem e força protegem as fronteiras.",conflict:"Parte da liderança usa o cativeiro para manter o poder."},
 watchers:{name:"Vigias do Eclipse",belief:"As criaturas devem ser estudadas para proteger os povoados.",conflict:"A investigação nem sempre chega a tempo."},
 free:{name:"Povoados Livres",belief:"Nenhum reino deve decidir sozinho o futuro dos sobreviventes.",conflict:"Comunidades independentes nem sempre agem em conjunto."}
};
const CHAPTERS=[
{id:"c01",title:"O Eclipse Vermelho",region:"Ruínas da Cidade Natal",core:"survival",synopsis:"Quatro anos depois de escapar do Reino de Ferro, o protagonista retorna às ruínas de sua cidade natal com Maya, Leon e Nina. Ele procura pistas sobre sua mãe e sua irmã, capturadas durante o Eclipse Vermelho.",stages:["O retorno às ruínas","A rua da infância","Os últimos abrigos","A marca vermelha","A primeira pista"],beats:["Cinzas na estrada","A porta caída","Vozes no abrigo","O sinal na parede","O caderno molhado","Pegadas recentes","O símbolo desconhecido","A testemunha escondida","O caminho bloqueado","A lista encontrada"],focus:["reconstruir o caminho do ataque","ouvir os sobreviventes","comparar as marcas das criaturas","proteger os abrigos","identificar o destino dos capturados"],cast:["maya","leon","nina"],reveal:"Um registro confirma que parte das pessoas capturadas foi levada para outros territórios."}
];
const APPROACHES=[
{id:"investigate",label:"Investigar e reunir provas",description:"Você observa o local, compara pistas e entende a situação antes de decidir.",rep:"watch"},
{id:"protect",label:"Proteger os sobreviventes",description:"Você prioriza abrigo, segurança e a retirada de quem está em risco.",rep:"survivors"},
{id:"coordinate",label:"Coordenar os companheiros",description:"Você divide tarefas, escuta os envolvidos e procura uma solução conjunta.",rep:"free"}
];
const FOLLOWUPS=[
{id:"witnesses",label:"Garantir a segurança das testemunhas",effect:"As pessoas recebem proteção e podem decidir o que contar.",trust:2,world:1,rep:{survivors:2}},
{id:"records",label:"Preservar e compartilhar os registros",effect:"As provas ficam disponíveis para mais de uma comunidade.",trust:1,world:1,rep:{watch:2,free:1}},
{id:"agreement",label:"Firmar um acordo entre os envolvidos",effect:"As partes assumem compromissos claros e dividem responsabilidades.",trust:2,world:2,rep:{caravans:1,free:1}}
];
const ENDINGS={
investigate:{witnesses:"As provas são preservadas e as testemunhas deixam o local em segurança.",records:"Os registros são comparados e a verdade deixa de ficar escondida.",agreement:"As descobertas são apresentadas em um acordo acompanhado pelas comunidades."},
protect:{witnesses:"Os sobreviventes recebem abrigo e tempo para se recuperar.",records:"Os documentos são retirados do perigo e entregues a representantes independentes.",agreement:"A retirada é organizada e os responsáveis assumem compromissos de proteção."},
coordinate:{witnesses:"Os companheiros dividem tarefas e garantem que as testemunhas sejam ouvidas.",records:"Cada pessoa contribui com informações para formar um registro mais completo.",agreement:"A decisão é construída em conjunto e as responsabilidades ficam distribuídas."}
};
function hashSeed(seed){let h=2166136261;for(const ch of String(seed)){h^=ch.charCodeAt(0);h=Math.imul(h,16777619);}return h>>>0;}
function rngFor(seed){let a=hashSeed(seed)||1;return()=>{a+=0x6D2B79F5;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296;};}
function shuffle(items,rng){const out=[...items];for(let i=out.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[out[i],out[j]]=[out[j],out[i]];}return out;}
function makeSeed(){if(typeof crypto!=="undefined"&&crypto.getRandomValues){const a=new Uint32Array(2);crypto.getRandomValues(a);return a[0].toString(36)+a[1].toString(36);}return Date.now().toString(36)+Math.random().toString(36).slice(2);}
function makeMission(chapter,si,bi,number){
 const stage=chapter.stages[si],beat=chapter.beats[bi],focus=chapter.focus[si];
 const choices=APPROACHES.map(a=>({id:a.id,label:a.label,description:a.description,followups:FOLLOWUPS.map(f=>({id:f.id,label:f.label,outcome:{
  id:chapter.id+"-"+number+"-"+a.id+"-"+f.id,
  text:ENDINGS[a.id][f.id]+" "+f.effect,
  ending:{id:"end-"+chapter.id+"-"+number+"-"+a.id+"-"+f.id,title:({investigate:"Desfecho da Investigação",protect:"Desfecho da Proteção",coordinate:"Desfecho da Cooperação"})[a.id]+" — "+f.label,text:ENDINGS[a.id][f.id]+" "+f.effect},
  effects:{world:f.world,trust:f.trust,reputation:{...f.rep,[a.rep]:1}},flags:[chapter.id,si,bi,a.id,f.id]
 }}))}));
 return {id:chapter.id+"-s"+String(si+1).padStart(2,"0")+"-b"+String(bi+1).padStart(2,"0"),number,chapter:chapter.id,chapterTitle:chapter.title,stage,region:chapter.region,title:beat+" — "+stage,premise:chapter.synopsis+" Nesta etapa, o grupo precisa "+focus+". A pista atual é: "+beat.toLowerCase()+".",objective:"Concluir "+stage.toLowerCase()+", avançar na busca pela família e registrar a descoberta.",characters:chapter.cast,firstDecision:{prompt:"Como você pretende agir?",choices}};
}
export function createCampaign(seed=makeSeed()){
 const rng=rngFor(seed),missionOrder=[];
 for(const c of CHAPTERS)for(let s=0;s<c.stages.length;s++)for(const b of shuffle(c.beats.map((_,i)=>i),rng))missionOrder.push(c.id+"-s"+String(s+1).padStart(2,"0")+"-b"+String(b+1).padStart(2,"0"));
 const openings=["Maya encontra você perto das ruínas da cidade natal e oferece ajuda para procurar sobreviventes.","Leon reconhece você como alguém que escapou do Reino de Ferro e decide acompanhar a busca.","Nina mostra um registro do Eclipse Vermelho e revela que está seguindo o mesmo rastro."];
 return {version:CAMPAIGN_VERSION,seed:String(seed),title:CAMPAIGN_TITLE,opening:{text:openings[Math.floor(rng()*openings.length)]},origin:"A busca pela mãe e pela irmã",missionOrder,missions:{},currentMission:missionOrder[0],completed:[],decisions:{},flags:[],reputation:{survivors:0,caravans:0,iron:0,watch:0,free:0},relationships:{maya:0,leon:0,nina:0,sister:0,mother:0},worldState:{survival:0,freedom:0,family:0,alliance:0,truth:0,mother:0,unity:0,future:0},family:{sisterFound:false,motherFound:false,reunited:false},ending:null};
}
export function getMission(campaign,missionId=campaign.currentMission){
 if(!missionId)return null;campaign.missions||={};if(campaign.missions[missionId])return campaign.missions[missionId];
 const m=String(missionId).match(/^c(\d{2})-s(\d{2})-b(\d{2})$/);if(!m)return null;
 const c=CHAPTERS[Number(m[1])-1],si=Number(m[2])-1,bi=Number(m[3])-1,n=campaign.missionOrder.indexOf(missionId)+1;
 if(!c||si<0||si>=c.stages.length||bi<0||bi>=c.beats.length||n<1)return null;
 return campaign.missions[missionId]=makeMission(c,si,bi,n);
}
export function resolveChoice(campaign,missionId,approachId,followupId){
 const mission=getMission(campaign,missionId);if(!mission)throw Error("Missão não encontrada.");
 if(campaign.completed.includes(missionId))throw Error("Esta missão já foi concluída.");
 const a=mission.firstDecision.choices.find(x=>x.id===approachId),f=a?.followups.find(x=>x.id===followupId);if(!a||!f)throw Error("Escolha inválida.");
 const result=structuredClone(f.outcome);campaign.decisions[missionId]={approach:approachId,followup:followupId,outcome:result.id};campaign.completed.push(missionId);campaign.flags.push(...result.flags);
 for(const [id,v] of Object.entries(result.effects.reputation))campaign.reputation[id]=(campaign.reputation[id]||0)+v;
 const c=CHAPTERS.find(x=>x.id===mission.chapter);campaign.worldState[c.core]=(campaign.worldState[c.core]||0)+result.effects.world;
 for(const id of mission.characters)campaign.relationships[id]=(campaign.relationships[id]||0)+result.effects.trust;
 if(mission.chapter==="c04"&&mission.stage==="O reencontro")campaign.family.sisterFound=true;
 if(mission.chapter==="c07"&&mission.stage==="O reencontro preparado")campaign.family.motherFound=true;
 campaign.family.reunited=!!(campaign.family.sisterFound&&campaign.family.motherFound);
 const next=campaign.missionOrder.find(id=>!campaign.completed.includes(id));campaign.currentMission=next||null;if(!next)campaign.ending=calculateEnding(campaign);
 return {outcome:result,nextMission:next?getMission(campaign,next):null,completed:campaign.completed.length,total:50,ending:campaign.ending};
}
export function calculateEnding(campaign){
 const trust=Object.values(campaign.relationships||{}).reduce((a,b)=>a+b,0),free=(campaign.reputation?.free||0)+(campaign.reputation?.survivors||0);
 const options=[{id:"united",title:"Alterion Reconstruída",text:"Os dez reinos iniciam uma reconstrução conjunta. As comunidades mantêm sua autonomia e compartilham rotas, abrigo e informações."},{id:"free",title:"Os Reinos Livres",text:"Os reinos seguem caminhos próprios, mas mantêm acordos para proteger sobreviventes e impedir que o sinal volte a ser usado."},{id:"slow",title:"Um Novo Começo",text:"A reconstrução será lenta. O continente ainda carrega marcas do Eclipse, mas as comunidades começam a recuperar suas cidades."}];
 const result=free>trust/2?options[1]:trust>20?options[0]:options[2];return {...result,familyReunited:!!campaign.family?.reunited,completed:campaign.completed.length};
}
export function getCampaignSummary(campaign){return {title:CAMPAIGN_TITLE,completed:campaign.completed.length,total:50,percentage:Math.round(campaign.completed.length/0.5),current:campaign.currentMission?getMission(campaign)?.title:"Campanha concluída",opening:campaign.opening.text,origin:campaign.origin,strongestFaction:Object.entries(campaign.reputation).sort((a,b)=>b[1]-a[1])[0]?.[0]||null};}
export {CHAPTERS};
