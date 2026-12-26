import { createMissionRuntime, reconcileMissionRuntime, completeMission } from "./assets/js/core/mission-runtime.mjs";
/**
 * ALTERION — O MUNDO DESTRUÍDO
 * Campanha recriada: O Eclipse Vermelho.
 * 3 missões de prólogo + 1 capítulo inicial × 5 etapas × 10 missões = 53 missões.
 */
export const CAMPAIGN_VERSION="3.5.0";
export const CAMPAIGN_TITLE="O Eclipse Vermelho";
export const WORLD={
 name:"Alterion",subtitle:"O Mundo Destruído",kingdomCount:10,knownKingdoms:["Reino de Ferro"],
 premise:"O Eclipse Vermelho atingiu os dez reinos. Criaturas atravessaram o continente, atacaram cidades e levaram moradores. Quem conseguiu escapar agora tenta encontrar abrigo e entender o que aconteceu.",
 protagonist:"Sem nome definido. Tinha doze anos durante o ataque à sua cidade e agora tem dezesseis.",
 centralConflict:"Lidar com as consequências do cativeiro, buscar justiça pelas perdas da família, proteger sobreviventes e descobrir a origem do Eclipse.",
 canon:["Os pais do protagonista morreram durante o ataque à cidade natal.","A mãe e a irmã foram capturadas, torturadas e abusadas durante o cativeiro, e morreram; o protagonista presenciou o que aconteceu, sem descrições gráficas.","O protagonista permaneceu quatro anos em cativeiro no Reino de Ferro.","Aos dezesseis anos, escapou durante uma revolta entre prisioneiros.","Depois da fuga, encontrou Maya, Leon e Nina.","O protagonista permanece sem nome até o jogador escolher um."]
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
const CHAPTERS=[
{id:"c01",title:"O Eclipse Vermelho",region:"Ruínas da Cidade Natal",core:"survival",synopsis:"Quatro anos depois do ataque, aos dezesseis anos, você escapa do Reino de Ferro durante uma revolta entre prisioneiros. Ao lado de Maya, Leon e Nina, retorna às ruínas da cidade natal. As lembranças do cativeiro e da morte da mãe e da irmã ainda o acompanham; agora, ele tenta entender o Eclipse Vermelho e impedir que outros sofram o mesmo.",stages:["O retorno às ruínas","A rua da infância","Os últimos abrigos","A marca vermelha","A primeira pista"],beats:["Cinzas na estrada","A porta caída","Vozes no abrigo","O sinal na parede","O caderno molhado","Pegadas recentes","O símbolo desconhecido","A testemunha escondida","O caminho bloqueado","A lista encontrada"],focus:["reconstruir o caminho do ataque","ouvir os sobreviventes","comparar as marcas das criaturas","proteger os abrigos","identificar o destino dos capturados"],cast:["maya","leon","nina"],reveal:"Um registro confirma que parte das pessoas capturadas foi levada para outros territórios."}
];
const PROLOGUE=[
 {id:"prologue-1",title:"O céu ficou vermelho",region:"Cidade Natal",premise:"Você tem doze anos. O céu escurece e um clarão vermelho toma as nuvens. Gritos ecoam pelas ruas enquanto criaturas avançam pela cidade. Seus pais pedem que você fique perto deles e tentam encontrar um lugar seguro para a família.",objective:"Atravessar a cidade e encontrar um lugar seguro com sua família."},
 {id:"prologue-2",title:"A última tentativa",region:"Praça da Cidade Natal",premise:"A confusão toma a praça e a cidade começa a cair. Seus pais morrem diante de você enquanto tentam proteger a família. Antes que consiga chegar até elas, criaturas capturam sua mãe e sua irmã e as levam para longe. Você tenta alcançá-las, mas o caminho está bloqueado. Tudo o que consegue guardar é a direção em que desapareceram. O que aconteceu com elas durante o cativeiro só será descoberto mais tarde.",objective:"Sobreviver à queda da cidade e guardar as lembranças do que aconteceu."},
 {id:"prologue-3",title:"O Reino de Ferro",region:"Estrada para o Reino de Ferro",premise:"Depois do ataque, você é levado ao cativeiro do Reino de Ferro. Durante esses quatro anos, presencia sua mãe e sua irmã sendo torturadas e abusadas; as duas morrem, e essa perda passa a marcar sua vida. A narrativa não mostra a violência graficamente. Quando uma revolta entre prisioneiros começa, surge a chance de escapar.",objective:"Sobreviver ao cativeiro e esperar por uma oportunidade de fuga."}
];
const PROLOGUE_APPROACHES=[
 {id:"investigate",label:"Observar e entender o perigo",description:"Você procura sinais, rotas e oportunidades antes de agir.",route:"truth"},
 {id:"protect",label:"Ajudar quem está em risco",description:"Você prioriza proteger sua família e os sobreviventes próximos.",route:"family"},
 {id:"escape",label:"Procurar uma saída",description:"Você tenta encontrar um caminho seguro para atravessar a tragédia.",route:"freedom"}
];
const PROLOGUE_FOLLOWUPS=[
 {id:"nearby",label:"Agir perto de quem está ao seu lado",route:"family"},
 {id:"route",label:"Seguir pela rota menos perigosa",route:"freedom"},
 {id:"hold",label:"Esperar o momento certo",route:"truth"}
];
const PROLOGUE_BRANCH_TEXT=[
 [
  ["Você guia dois vizinhos até o abrigo e ganha a confiança de quem estava lá.","Você encontra uma passagem lateral e memoriza um atalho entre as casas.","Você espera o tumulto diminuir e percebe por onde a multidão está fugindo."],
  ["Você fica perto da família e ajuda sua irmã a atravessar a rua.","Você encontra uma rota menos movimentada para seus pais seguirem.","Você observa os sinais no céu e percebe que o ataque está se espalhando."],
  ["Você ajuda um grupo a fechar a porta do abrigo.","Você encontra uma passagem segura entre as casas.","Você guarda na memória o caminho de volta ao bairro."]
 ],
 [
  ["Você tenta alcançar sua mãe e sua irmã, mas as criaturas bloqueiam o caminho. Você guarda a direção em que foram levadas.","Você chama por elas e reconhece um símbolo marcado nas carroças que as levaram.","Você recua para sobreviver, mas memoriza a rota seguida pelas criaturas."],
  ["Você tenta chegar até sua família; a multidão separa vocês quando as criaturas avançam.","Você vê seus pais permanecerem para ajudar outras pessoas antes de morrerem no ataque.","Você guarda um pequeno objeto da família antes de fugir da praça."],
  ["Você procura uma passagem até sua mãe e sua irmã, mas não consegue impedir a captura.","Você segue os rastros até onde é seguro e encontra uma marca no chão.","Você ajuda uma criança a fugir e leva consigo a direção em que sua família desapareceu."]
 ],
 [
  ["Você observa a rotina do posto e descobre uma falha na vigilância.","Você faz amizade com um prisioneiro que conhece os túneis antigos.","Você preserva uma informação sobre o transporte de prisioneiros."],
  ["Você protege um prisioneiro mais novo e conquista um aliado.","Você ajuda outros cativos a organizar uma revolta silenciosa.","Você mantém um pequeno grupo unido durante os quatro anos de cativeiro."],
  ["Você memoriza uma rota de serviço que pode ser usada na fuga.","Você encontra um mapa incompleto do Reino de Ferro.","Você espera a revolta começar para escapar junto dos outros."]
 ]
];
const PROLOGUE_SCENE_CHOICES=[
 {approaches:[["Acompanhar a movimentação das criaturas","Observar os pontos onde a rua ainda está livre"],["Manter-se perto dos pais e da irmã","Ajudar a família a atravessar a multidão"],["Procurar uma rota de saída pelo bairro","Verificar quais ruas ainda não foram bloqueadas"]],followups:[["Memorizar o caminho até o abrigo","Avisar os vizinhos sobre a passagem","Ajudar a fechar a entrada do abrigo"],["Ajudar a irmã a atravessar","Pedir aos pais que sigam pela rua lateral","Reunir a família antes de avançar"],["Testar a passagem antes de seguir","Conduzir um pequeno grupo até a saída","Guardar a direção para não se perder"]]},
 {approaches:[["Reconhecer a rota das criaturas","Procurar marcas deixadas no local"],["Tentar alcançar a mãe e a irmã","Ajudar os pais a proteger quem está por perto"],["Procurar uma saída da praça","Encontrar um caminho que evite a multidão"]],followups:[["Memorizar a direção em que foram levadas","Guardar o símbolo visto na praça","Recuar sem perder a referência do caminho"],["Chamar por elas antes de recuar","Ajudar um sobrevivente próximo","Guardar um objeto que represente a família"],["Atravessar a passagem lateral","Acompanhar quem precisa de ajuda","Marcar mentalmente a rota de fuga"]]},
 {approaches:[["Estudar a rotina da patrulha","Observar a movimentação no posto"],["Apoiar outros prisioneiros","Proteger quem está em situação mais vulnerável"],["Memorizar os acessos do posto","Procurar uma rota que possa servir na fuga"]],followups:[["Registrar uma falha na vigilância","Guardar informações sobre os turnos","Identificar quem conhece os túneis"],["Criar confiança com outros cativos","Organizar ajuda mútua entre prisioneiros","Manter o grupo unido durante o cativeiro"],["Memorizar a rota de serviço","Guardar um mapa incompleto","Esperar uma oportunidade durante a revolta"]]}
];
function makePrologueMission(index,campaign){
 const p=PROLOGUE[index];
 const scene=PROLOGUE_SCENE_CHOICES[index];
 const choices=PROLOGUE_APPROACHES.map((base,ai)=>{
  const approach={...base,label:scene.approaches[ai][0],description:scene.approaches[ai][1]};
  return {id:approach.id,label:approach.label,description:approach.description,followups:PROLOGUE_FOLLOWUPS.map((follow,fi)=>{
   const label=scene.followups[ai][fi];
   const text=PROLOGUE_BRANCH_TEXT[index][ai][fi];
   const route=[approach.route,follow.route];
   return {id:follow.id,label,outcome:{id:p.id+"-"+approach.id+"-"+follow.id,text,branch:{id:approach.route,label:({truth:"Investigação",family:"Laços",freedom:"Liberdade"})[approach.route]},nextSceneText:text,effects:{world:1,trust:1,reputation:{},routes:route},flags:[p.id,approach.id,follow.id]}};
  })};
 });
 return {id:p.id,number:index+1,chapter:"prologue",chapterTitle:"O Eclipse Vermelho",stage:p.title,region:p.region,title:p.title,premise:p.premise+(campaign?.nextSceneContext?"\n\nConsequência da escolha anterior: "+campaign.nextSceneContext:""),objective:p.objective,characters:[],firstDecision:{prompt:"O que você faz?",choices}};
}
const APPROACHES=[
{id:"investigate",label:"Investigar e reunir provas",description:"Você observa o local, compara pistas e entende a situação antes de decidir.",rep:"watch",route:"truth"},
{id:"protect",label:"Proteger os sobreviventes",description:"Você prioriza abrigo, segurança e a retirada de quem está em risco.",rep:"survivors",route:"family"},
{id:"coordinate",label:"Coordenar os companheiros",description:"Você divide tarefas, escuta os envolvidos e procura uma solução conjunta.",rep:"free",route:"freedom"}
];
const FOLLOWUPS=[
{id:"witnesses",label:"Garantir a segurança das testemunhas",effect:"As testemunhas passam a confiar no grupo e ajudam a revelar o próximo caminho.",trust:2,world:1,rep:{survivors:2},route:"family"},
{id:"records",label:"Preservar e compartilhar os registros",effect:"Os registros acrescentam uma pista que poderá mudar as próximas descobertas.",trust:1,world:1,rep:{watch:2,free:1},route:"truth"},
{id:"agreement",label:"Firmar um acordo entre os envolvidos",effect:"Os aliados assumem compromissos e passam a agir juntos nas próximas etapas.",trust:2,world:2,rep:{caravans:1,free:1},route:"alliance"}
];
const CONSEQUENCES={
investigate:{witnesses:"As provas são preservadas e as testemunhas deixam o local em segurança.",records:"Os registros são comparados e a verdade deixa de ficar escondida.",agreement:"As descobertas são apresentadas em um acordo acompanhado pelas comunidades."},
protect:{witnesses:"Os sobreviventes recebem abrigo e tempo para se recuperar.",records:"Os documentos são retirados do perigo e entregues a representantes independentes.",agreement:"A retirada é organizada e os responsáveis assumem compromissos de proteção."},
coordinate:{witnesses:"Os companheiros dividem tarefas e garantem que as testemunhas sejam ouvidas.",records:"Cada pessoa contribui com informações para formar um registro mais completo.",agreement:"A decisão é construída em conjunto e as responsabilidades ficam distribuídas."}
};
function hashSeed(seed){let h=2166136261;for(const ch of String(seed)){h^=ch.charCodeAt(0);h=Math.imul(h,16777619);}return h>>>0;}
function rngFor(seed){let a=hashSeed(seed)||1;return()=>{a+=0x6D2B79F5;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296;};}
function shuffle(items,rng){const out=[...items];for(let i=out.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[out[i],out[j]]=[out[j],out[i]];}return out;}
function makeSeed(){if(typeof crypto!=="undefined"&&crypto.getRandomValues){const a=new Uint32Array(2);crypto.getRandomValues(a);return a[0].toString(36)+a[1].toString(36);}return Date.now().toString(36)+Math.random().toString(36).slice(2);}
const SCENE_DECISIONS={
 "Cinzas na estrada":{actions:[["Seguir os rastros deixados na poeira","Comparar marcas das criaturas com os destroços","Procurar sinais de sobreviventes na margem"],["Recolher quem ficou para trás","Abrir uma passagem segura entre os escombros","Dividir água e mantimentos com os feridos"],["Pedir a Maya que avalie a rota comercial","Deixar Leon observar os pontos de risco","Acompanhar Nina até o terreno mais alto"]],followups:[["Marcar a trilha antes que a chuva apague os rastros","Guardar uma amostra das cinzas avermelhadas","Anotar os pontos onde a estrada foi interrompida"],["Levar os feridos até uma área protegida","Organizar uma retirada em pequenos grupos","Usar os recursos do grupo para estabilizar o abrigo"],["Confiar a decisão a Maya","Seguir a avaliação de Leon","Verificar pessoalmente a descoberta de Nina"]],result:"A estrada passa a ter um registro concreto que orienta a próxima etapa."},
 "A porta caída":{actions:[["Examinar as marcas na madeira","Verificar o que foi arrastado para dentro","Procurar uma entrada alternativa"],["Retirar os obstáculos da passagem","Proteger quem está escondido atrás da porta","Improvisar um reforço para a estrutura"],["Pedir a Leon que avalie a construção","Deixar Maya procurar uma entrada lateral","Acompanhar Nina na busca por sinais recentes"]],followups:[["Comparar as marcas com as encontradas na estrada","Guardar os fragmentos para análise","Registrar a direção em que os destroços foram lançados"],["Abrir a passagem apenas quando estiver segura","Retirar primeiro quem está mais vulnerável","Reforçar a entrada para impedir novo desabamento"],["Seguir o plano de Leon","Usar a rota encontrada por Maya","Investigar o sinal apontado por Nina"]],result:"A entrada revela como o local foi atingido e quais caminhos ainda podem ser usados."},
 "Vozes no abrigo":{actions:[["Ouvir cada testemunha separadamente","Comparar versões sobre o ataque","Identificar quem chegou por último"],["Distribuir água e organizar o abrigo","Afastar os sobreviventes da área instável","Garantir espaço para quem precisa descansar"],["Pedir a Maya que organize os suprimentos","Deixar Leon conversar com os mais desconfiados","Acompanhar Nina até quem viu as criaturas"]],followups:[["Registrar os relatos sem alterar os detalhes","Cruzar os horários mencionados","Proteger a identidade de quem teme represálias"],["Priorizar crianças e idosos na retirada","Dividir os suprimentos de forma transparente","Preparar uma saída para o caso de novo ataque"],["Aceitar a organização de Maya","Confiar a conversa a Leon","Investigar o relato com Nina"]],result:"Os relatos mudam o que o grupo sabe sobre o ataque e sobre os riscos do abrigo."},
 "O sinal na parede":{actions:[["Copiar o símbolo antes que se desgaste","Comparar o sinal com marcas próximas","Procurar quem reconhece o desenho"],["Isolar a parede para evitar que seja danificada","Afastar curiosos da área","Proteger o local enquanto o grupo investiga"],["Pedir a Nina que interprete o símbolo","Consultar os conhecimentos de Leon","Perguntar a Maya se já viu a marca em rotas comerciais"]],followups:[["Desenhar cada detalhe no diário","Comparar o símbolo com as marcas das criaturas","Guardar a localização exata para uma investigação futura"],["Montar uma proteção provisória","Avisar os sobreviventes para não tocar no local","Deixar uma pessoa de confiança vigiando a área"],["Seguir a hipótese de Nina","Comparar o sinal com os registros de Leon","Conferir os mapas de Maya"]],result:"O símbolo passa a ser uma pista verificável, não apenas um rumor."},
 "O caderno molhado":{actions:[["Separar as páginas que ainda podem ser lidas","Procurar tinta escondida sob a umidade","Reconstruir a ordem das anotações"],["Levar o caderno para um lugar seco","Impedir que outras páginas se percam","Pedir ajuda para preservar o material"],["Deixar Nina analisar a escrita","Pedir a Leon que identifique referências militares","Perguntar a Maya sobre nomes de rotas e povoados"]],followups:[["Transcrever os trechos legíveis","Comparar nomes com os registros do abrigo","Marcar as lacunas sem inventar o conteúdo"],["Secar as páginas com cuidado","Guardar o caderno em um invólucro","Dividir a preservação entre os companheiros"],["Aceitar a leitura de Nina","Cruzar os dados com Leon","Verificar as referências com Maya"]],result:"O caderno acrescenta informações ao diário e pode alterar as próximas investigações."},
 "Pegadas recentes":{actions:[["Seguir as pegadas mantendo distância","Medir a profundidade e a direção dos passos","Procurar onde a trilha se divide"],["Avisar os sobreviventes para não cruzarem a trilha","Escoltar o grupo até um ponto protegido","Preparar uma rota de retirada"],["Pedir a Nina que rastreie o caminho","Deixar Leon avaliar se há uma emboscada","Usar o conhecimento de Maya sobre a região"]],followups:[["Marcar o trajeto no mapa","Comparar as pegadas com registros anteriores","Parar antes de entrar em terreno desconhecido"],["Fechar temporariamente o acesso","Conduzir os sobreviventes por uma rota alternativa","Deixar sinais para orientar quem vier depois"],["Seguir o rastro com Nina","Avançar apenas após a avaliação de Leon","Consultar os pontos de passagem de Maya"]],result:"A trilha indica atividade recente e muda o nível de risco da região."},
 "O símbolo desconhecido":{actions:[["Comparar o símbolo com o registro da parede","Procurar padrões repetidos nos destroços","Verificar se o desenho foi feito recentemente"],["Impedir que o símbolo seja removido","Avisar os moradores sobre a descoberta","Manter o local acessível sem expor ninguém"],["Pedir a Nina uma hipótese sobre a origem","Consultar Leon sobre insígnias do Reino de Ferro","Perguntar a Maya se o símbolo aparece em mapas antigos"]],followups:[["Registrar sem concluir antes da hora","Comparar traços e proporções","Guardar uma cópia para consulta posterior"],["Criar um registro comunitário da descoberta","Proteger o local durante a noite","Compartilhar apenas o necessário com os moradores"],["Testar a hipótese de Nina","Conferir os arquivos conhecidos por Leon","Pesquisar mapas com Maya"]],result:"O grupo identifica relações entre marcas antes tratadas como ocorrências isoladas."},
 "A testemunha escondida":{actions:[["Aproximar-se sem cercar a testemunha","Deixar a pessoa escolher onde conversar","Explicar por que o grupo precisa ouvir o relato"],["Oferecer abrigo antes de pedir informações","Garantir que ninguém a force a falar","Afastar possíveis perseguidores"],["Pedir a Maya que estabeleça confiança","Deixar Leon explicar os riscos de segurança","Permitir que Nina faça as perguntas iniciais"]],followups:[["Ouvir o relato sem interromper","Registrar apenas o que a pessoa autorizar","Combinar uma forma segura de contato"],["Acompanhar a testemunha até um abrigo","Organizar proteção discreta","Respeitar a decisão de não revelar tudo"],["Seguir a abordagem de Maya","Aceitar o plano de segurança de Leon","Confiar a primeira conversa a Nina"]],result:"A testemunha decide o quanto revelar, e essa confiança afeta as relações do grupo."},
 "O caminho bloqueado":{actions:[["Procurar uma rota pelo terreno elevado","Examinar os escombros em busca de passagem","Mapear um desvio sem separar o grupo"],["Retirar primeiro quem não consegue atravessar","Estabilizar a passagem para os sobreviventes","Distribuir equipamentos para a travessia"],["Pedir a Leon que avalie a estrutura","Deixar Maya calcular o desvio mais curto","Acompanhar Nina por uma rota de reconhecimento"]],followups:[["Marcar o desvio no mapa","Testar a passagem antes de todos cruzarem","Guardar a rota para futuras caravanas"],["Organizar a travessia por prioridade","Montar apoio para quem precisar","Levar os recursos essenciais primeiro"],["Seguir o cálculo de Leon","Escolher o desvio de Maya","Usar o reconhecimento de Nina"]],result:"A decisão define o caminho seguro e o custo de atravessar a região."},
 "A lista encontrada":{actions:[["Conferir cada nome com os registros do abrigo","Separar datas e locais citados","Procurar anotações no verso da lista"],["Proteger a lista para que não seja perdida","Devolver os nomes aos familiares presentes","Evitar divulgar dados que coloquem alguém em risco"],["Pedir a Leon que verifique os registros militares","Deixar Maya comparar nomes com as caravanas","Acompanhar Nina na busca por referências ao Eclipse"]],followups:[["Marcar o que foi confirmado e o que falta verificar","Comparar a lista com os relatos das testemunhas","Preservar o documento original"],["Guardar a lista em local protegido","Compartilhar apenas os nomes autorizados","Criar uma cópia para os sobreviventes"],["Cruzar os registros com Leon","Verificar as rotas com Maya","Investigar as referências com Nina"]],result:"A lista organiza os fatos conhecidos e aponta novas perguntas sobre o Eclipse."}
};
function makeMission(chapter,si,bi,number,campaign){
 const stage=chapter.stages[si],beat=chapter.beats[bi],focus=chapter.focus[si];
 const scene=SCENE_DECISIONS[beat];
 const choices=APPROACHES.map((base,ai)=>{
  const a={...base,label:scene?.actions[ai]?.[0]||base.label,description:scene?.actions[ai]?.[1]||base.description};
  return {id:a.id,label:a.label,description:a.description,followups:FOLLOWUPS.map((f,fi)=>{
   const label=scene?.followups[ai]?.[fi]||f.label;
   const text=CONSEQUENCES[a.id][f.id]+" "+f.effect+" "+(scene?.result||"A decisão altera o que o grupo sabe e como seguirá adiante.");
   return {id:f.id,label,outcome:{
    id:chapter.id+"-"+number+"-"+a.id+"-"+f.id,
    text,
    branch:{id:a.route,label:({truth:"Investigação",family:"Laços",freedom:"Liberdade"})[a.route]},nextSceneText:text,
    effects:{world:f.world,trust:f.trust,reputation:{...f.rep,[a.rep]:1},routes:{[a.route]:1,[f.route]:f.id==="agreement"?2:1}},flags:[chapter.id,si,bi,a.id,f.id]
   }};
  })};
 });
 return {id:chapter.id+"-s"+String(si+1).padStart(2,"0")+"-b"+String(bi+1).padStart(2,"0"),number,chapter:chapter.id,chapterTitle:chapter.title,stage,region:chapter.region,title:beat+" — "+stage,premise:chapter.synopsis+" Nesta etapa, o grupo precisa "+focus+". A pista atual é: "+beat.toLowerCase()+"."+(campaign?.nextSceneContext?"\n\nConsequência da escolha anterior: "+campaign.nextSceneContext:""),objective:"Concluir "+stage.toLowerCase()+", proteger o grupo e registrar o que foi descoberto.",characters:chapter.cast,firstDecision:{prompt:"Como você pretende agir?",choices}};
}
export function createCampaign(seed=makeSeed()){
 const rng=rngFor(seed),missionOrder=PROLOGUE.map(x=>x.id);
 for(const c of CHAPTERS)for(let s=0;s<c.stages.length;s++)for(const b of shuffle(c.beats.map((_,i)=>i),rng))missionOrder.push(c.id+"-s"+String(s+1).padStart(2,"0")+"-b"+String(b+1).padStart(2,"0"));
 const openings=["A rotina da cidade é interrompida quando o céu começa a ficar vermelho. Você ainda está com sua família e tenta entender o que está acontecendo.","Os primeiros sinais do Eclipse Vermelho surgem sobre a cidade natal. Seus pais procuram um lugar seguro para todos.","Antes que alguém consiga explicar o fenômeno, criaturas começam a aparecer nas ruas. Você precisa permanecer perto da sua família."];
 return {version:CAMPAIGN_VERSION,seed:String(seed),title:CAMPAIGN_TITLE,age:12,timeSkipPending:false,missionRuntime:createMissionRuntime(missionOrder),pathScores:{family:0,truth:0,alliance:0,freedom:0},pathHistory:[],nextSceneContext:"",opening:{text:openings[Math.floor(rng()*openings.length)]},origin:"As lembranças da família e a busca por justiça",missionOrder,missions:{},currentMission:missionOrder[0],completed:[],decisions:{},flags:[],reputation:{survivors:0,caravans:0,iron:0,watch:0,free:0},relationships:{maya:0,leon:0,nina:0,sister:0,mother:0},worldState:{survival:0,freedom:0,family:0,alliance:0,truth:0,mother:0,unity:0,future:0},family:{sisterFound:false,motherFound:false,reunited:false},ending:null};
}
export function getMission(campaign,missionId){
 if(!campaign||typeof campaign!=="object")return null;
 campaign.missionOrder=Array.isArray(campaign.missionOrder)?campaign.missionOrder:[];
 campaign.completed=Array.isArray(campaign.completed)?campaign.completed:[];
 campaign.missionRuntime=reconcileMissionRuntime(campaign.missionRuntime,campaign.missionOrder,campaign.completed);
 campaign.completed=[...campaign.missionRuntime.completed];
 campaign.currentMission=campaign.missionRuntime.current;
 missionId=missionId||campaign.currentMission;
 if(!missionId)return null;campaign.missions||={};if(campaign.missions[missionId])return campaign.missions[missionId];
 const prologueIndex=PROLOGUE.findIndex(x=>x.id===missionId);if(prologueIndex>=0)return campaign.missions[missionId]=makePrologueMission(prologueIndex,campaign);
 const m=String(missionId).match(/^c(\d{2})-s(\d{2})-b(\d{2})$/);if(!m)return null;
 const c=CHAPTERS[Number(m[1])-1],si=Number(m[2])-1,bi=Number(m[3])-1,n=campaign.missionOrder.indexOf(missionId)+1;
 if(!c||si<0||si>=c.stages.length||bi<0||bi>=c.beats.length||n<1)return null;
 return campaign.missions[missionId]=makeMission(c,si,bi,n,campaign);
}
export function resolveChoice(campaign,missionId,approachId,followupId){
 const mission=getMission(campaign,missionId);if(!mission)throw Error("Missão não encontrada.");
 campaign.missionRuntime=reconcileMissionRuntime(campaign.missionRuntime,campaign.missionOrder,campaign.completed);
 if(campaign.completed.includes(missionId))throw Error("Esta missão já foi concluída.");
 if(campaign.missionRuntime.current!==missionId)throw Error("Esta missão não é a etapa atual.");
 const a=mission.firstDecision.choices.find(x=>x.id===approachId),f=a?.followups.find(x=>x.id===followupId);if(!a||!f)throw Error("Escolha inválida.");
 const result=structuredClone(f.outcome);
 campaign.decisions[missionId]={approach:approachId,followup:followupId,outcome:result.id,branch:result.branch?.id||null};
 campaign.pathHistory||=[];
 campaign.pathScores||={family:0,truth:0,alliance:0,freedom:0};
 campaign.pathHistory.push({missionId,approach:approachId,followup:followupId,branch:result.branch?.id||null});
 campaign.completed.push(missionId);
 campaign.flags.push(...result.flags);
 for(const [id,v] of Object.entries(result.effects.reputation))campaign.reputation[id]=(campaign.reputation[id]||0)+v;
 for(const [id,v] of Object.entries(result.effects.routes||{}))campaign.pathScores[id]=(campaign.pathScores[id]||0)+v;
 const chapter=CHAPTERS.find(x=>x.id===mission.chapter);
 if(chapter)campaign.worldState[chapter.core]=(campaign.worldState[chapter.core]||0)+result.effects.world;
 else campaign.worldState.prologue=(campaign.worldState.prologue||0)+1;
 for(const id of mission.characters)campaign.relationships[id]=(campaign.relationships[id]||0)+result.effects.trust;
 campaign.family.reunited=false;
 campaign.nextSceneContext=result.nextSceneText||result.text;
 if(mission.id==="prologue-3"){
  campaign.age=16;
  campaign.timeSkipPending=true;
  result.transition={id:"four-years-later",title:"Quatro anos depois",text:"Quatro anos se passaram no cativeiro do Reino de Ferro. Durante uma revolta entre os prisioneiros, você consegue escapar. O caminho que escolheu durante o cativeiro influencia quem ajudou na fuga e quais pistas você conseguiu guardar. Agora, aos dezesseis anos, encontra Maya, Leon e Nina. As lembranças da morte da mãe e da irmã ainda o acompanham; ele decide voltar às ruínas para entender o que aconteceu e impedir que outros passem pelo mesmo."};
  result.text=result.transition.text;
  campaign.nextSceneContext="Durante o cativeiro, sua escolha foi: "+result.nextSceneText;
 }
 const completion=completeMission(campaign.missionRuntime,missionId,"choice:"+missionId);
 if(!completion.ok)throw Error(completion.duplicate?"Esta decisão já foi registrada.":"Não foi possível avançar a missão atual.");
 campaign.missionRuntime=completion.runtime;
 campaign.completed=[...campaign.missionRuntime.completed];
 const next=completion.nextMissionId;
 campaign.currentMission=next||null;
 if(next)delete campaign.missions[next];
 if(!next)campaign.ending=calculateEnding(campaign);
 return {outcome:result,nextMission:next?getMission(campaign,next):null,completed:campaign.completed.length,ending:campaign.ending};
}
export function migrateCampaign(saved){
 if(!saved||typeof saved!=="object"||Array.isArray(saved))throw Error("Salvamento de campanha inválido.");
 const fresh=createCampaign(saved.seed);
 const migrated={...fresh,...saved,version:CAMPAIGN_VERSION};
 const allowed=new Set(fresh.missionOrder);
 const order=Array.isArray(saved.missionOrder)
  ? [...new Set(saved.missionOrder.filter(id=>typeof id==="string"&&allowed.has(id)))]
  : fresh.missionOrder;
 migrated.missionOrder=order.length?order:fresh.missionOrder;
 migrated.completed=[...new Set((Array.isArray(saved.completed)?saved.completed:[]).filter(id=>migrated.missionOrder.includes(id)))];
 migrated.decisions=saved.decisions&&typeof saved.decisions==="object"?saved.decisions:{};
 migrated.pathHistory=Array.isArray(saved.pathHistory)?saved.pathHistory:[];
 migrated.flags=Array.isArray(saved.flags)?saved.flags:[];
 migrated.pathScores={...fresh.pathScores,...(saved.pathScores||{})};
 migrated.reputation={...fresh.reputation,...(saved.reputation||{})};
 migrated.relationships={...fresh.relationships,...(saved.relationships||{})};
 migrated.worldState={...fresh.worldState,...(saved.worldState||{})};
 migrated.family={...fresh.family,...(saved.family||{}),reunited:false};
 migrated.missions={};
 migrated.missionRuntime=reconcileMissionRuntime(saved.missionRuntime,migrated.missionOrder,migrated.completed);
 migrated.completed=[...migrated.missionRuntime.completed];
 migrated.currentMission=migrated.missionRuntime.current;
 if(migrated.completed.includes("prologue-3"))migrated.age=16;
 if(!migrated.currentMission)migrated.ending=migrated.ending||calculateEnding(migrated);
 return migrated;
}

export function calculateEnding(campaign){
 const scores=campaign.pathScores||{};
 const options=[
  {id:"freedom",score:scores.freedom||0,title:"O Caminho dos Livres",text:"As rotas e os contatos conquistados ajudam os sobreviventes a escapar do controle das fortalezas. Povoados independentes começam a decidir o próprio futuro."},
  {id:"family",score:scores.family||0,title:"O Legado da Família",text:"As decisões que priorizaram pessoas e testemunhas ajudam a proteger os sobreviventes. O protagonista transforma as lembranças da mãe e da irmã em compromisso para que outras famílias não sofram o mesmo destino."},
  {id:"truth",score:scores.truth||0,title:"A Verdade do Eclipse",text:"As pistas e os registros reunidos revelam uma parte decisiva da origem do Eclipse Vermelho. O conhecimento conquistado muda o futuro de Alterion."},
  {id:"alliance",score:scores.alliance||0,title:"Os Dez Reinos Unidos",text:"Os acordos construídos ao longo da jornada aproximam comunidades e reinos. Pela primeira vez, existe uma aliança capaz de enfrentar a ameaça em conjunto."}
 ];
 options.sort((a,b)=>b.score-a.score);
 const selected=options[0];
 return {...selected,familyReunited:false,allScores:{...scores}};
}
export function getCampaignSummary(campaign){return {title:CAMPAIGN_TITLE,age:campaign.age,current:campaign.currentMission?getMission(campaign)?.title:"Campanha concluída",opening:campaign.opening.text,origin:campaign.origin,strongestFaction:Object.entries(campaign.reputation).sort((a,b)=>b[1]-a[1])[0]?.[0]||null};}
export {CHAPTERS};
