/**
 * ALTERION — O MUNDO DESTRUÍDO
 * Campanha canônica: A Última Memória
 * Conteúdo autoral e ramificações locais; sem serviço de IA externo.
 *
 * Estrutura: 10 capítulos × 10 etapas × 10 missões = 1.000 missões.
 * Cada missão oferece 3 abordagens e cada abordagem abre 3 decisões:
 * 9 caminhos finais exclusivos por missão, com efeitos persistentes no salvamento.
 */

export const CAMPAIGN_VERSION = "2.0.0";
export const CAMPAIGN_TITLE = "A Última Memória";

export const WORLD = {
  name: "Alterion",
  subtitle: "O Mundo Destruído",
  era: "Décimo sétimo ano depois da Ruptura",
  premise: "Dezessete anos atrás, o Primeiro Sol se partiu. Montanhas se ergueram onde havia planícies, rios passaram a correr para o céu e cidades inteiras desapareceram sob camadas de cinza. Os sobreviventes chamaram o acontecimento de Ruptura. Desde então, o mundo continua vivo, mas suas partes já não concordam sobre o que é real.",
  truth: "A Ruptura não foi causada por um monstro nem por uma guerra comum. Foi a ativação do Coração de Alvor, uma rede antiga que mantinha unidas as lembranças coletivas do mundo. Quando a rede começou a apagar as pessoas para impedir que uma força chamada Maré Oca atravessasse a realidade, os Guardiões dividiram o Coração em dez núcleos e espalharam as memórias que sustentavam Alterion. A divisão salvou os sobreviventes, mas condenou o mundo a esquecer a própria história.",
  centralConflict: "O Coração pode ser reunido. Isso não significa que deva ser. Restaurar a memória pode reconstruir terras e vínculos, mas também devolver dores, culpas e verdades que comunidades inteiras escolheram esquecer.",
  themes: ["memória e identidade", "confiança e responsabilidade", "sobrevivência sem crueldade", "poder compartilhado", "reconstrução e consequência"],
  rules: [
    "Nenhuma raça ou especialidade torna o protagonista escolhido por destino; suas decisões, alianças e ações constroem sua importância.",
    "As facções possuem razões legítimas e interesses próprios; nenhuma delas é inteiramente justa ou inteiramente corrupta.",
    "Toda escolha importante altera relações, recursos, segurança, informações ou o destino de uma região.",
    "Personagens podem discordar do protagonista, lembrar promessas e encerrar alianças quando a confiança for quebrada.",
    "A campanha tem um arco principal fechado, mas suas rotas, revelações e desfechos variam de acordo com o salvamento."
  ]
};

export const FACTIONS = {
  crown: { name: "Coroa de Eldoria", belief: "Sem leis e proteção, os sobreviventes serão dominados pelos mais fortes.", conflict: "Seu conselho esconde decisões tomadas durante a Ruptura." },
  guild: { name: "Liga dos Mercadores", belief: "Rotas abertas e acordos confiáveis mantêm as comunidades vivas.", conflict: "Alguns membros transformaram a necessidade alheia em monopólio." },
  watch: { name: "Ordem dos Vigias", belief: "O desconhecido deve ser observado antes de ser enfrentado.", conflict: "Seu isolamento deixou comunidades sem ajuda quando mais precisavam." },
  free: { name: "Pacto das Comunidades Livres", belief: "Nenhuma cidade deve entregar seu futuro a um trono ou a uma ordem.", conflict: "A autonomia pode se tornar incapacidade de agir em conjunto." },
  archive: { name: "Arquivistas do Véu", belief: "A verdade precisa sobreviver, mesmo quando é difícil aceitá-la.", conflict: "Conhecimento guardado por poucos também pode virar instrumento de poder." }
};

export const CAST = {
  mara: { name: "Mara Vell", role: "comerciante e negociadora", voice: "prática, perspicaz e pouco paciente com promessas vazias", desire: "reabrir as rotas e devolver às comunidades o direito de negociar", hiddenTruth: "a carga desaparecida que procura levava um fragmento de mapa, não mercadorias", faction: "guild" },
  aldren: { name: "Aldren", role: "capitão da fronteira", voice: "disciplinado, orgulhoso e protetor", desire: "impedir que a fronteira se transforme em uma guerra permanente", hiddenTruth: "recebeu ordens para abandonar um povoado durante a Ruptura e nunca revelou isso", faction: "crown" },
  sila: { name: "Sila", role: "batedora da Ordem dos Vigias", voice: "curiosa, cautelosa e observadora", desire: "compreender os símbolos que surgiram nas ruínas", hiddenTruth: "as marcas encontradas por ela mudam quando alguém conta uma lembrança verdadeira", faction: "watch" },
  ivo: { name: "Ivo Renn", role: "cartógrafo das estradas partidas", voice: "metódico e gentil", desire: "desenhar um mapa que não minta sobre as distâncias", hiddenTruth: "seu mapa registra caminhos que ainda não existem" , faction: "free" },
  naira: { name: "Naira Sol", role: "curadora de uma casa de abrigo", voice: "serena e firme", desire: "impedir que a busca pelo passado destrua quem ainda está vivo", hiddenTruth: "ela reconhece o símbolo do Coração porque o viu em seus sonhos desde criança", faction: "free" },
  edrik: { name: "Edrik Voss", role: "arquivista exilado", voice: "preciso, reservado e irônico", desire: "reunir os registros anteriores à Ruptura", hiddenTruth: "alterou um registro para proteger centenas de refugiados", faction: "archive" },
  maelis: { name: "Maelis Orun", role: "representante das comunidades do sal", voice: "direta e conciliadora", desire: "garantir água e autonomia para os povoados do sul", hiddenTruth: "sua comunidade protege um dos dez núcleos sem conhecer sua origem", faction: "free" },
  corven: { name: "Corven Daal", role: "conselheiro da Coroa", voice: "eloquente e calculista", desire: "reunificar Eldoria sob uma autoridade central", hiddenTruth: "não deseja o poder do Coração; teme o que acontecerá se ninguém assumir a responsabilidade", faction: "crown" },
  vesna: { name: "Vesna", role: "mecânica de relíquias", voice: "inventiva e impaciente", desire: "construir ferramentas que funcionem sem consumir memórias", hiddenTruth: "sua oficina foi construída sobre uma estação da antiga rede", faction: "archive" },
  oren: { name: "Oren das Pontes", role: "mensageiro das Comunidades Livres", voice: "bem-humorado e atento", desire: "manter comunicação entre regiões isoladas", hiddenTruth: "carrega cartas que nunca foram entregues porque seus destinatários foram apagados dos registros", faction: "free" }
};

export const CHAPTERS = [
  {
    id:"c01", title:"O Sino Sem Som", region:"Vale de Eldoria", core:"A primeira lembrança", coreId:"memory",
    synopsis:"A campanha começa no Vale de Eldoria, onde um sino toca sem produzir som e todos os moradores esquecem o mesmo nome. O protagonista chega por uma rota diferente em cada novo salvamento: uma carta de Mara, uma ordem de Aldren ou um sinal encontrado por Sila. O fenômeno não ameaça apenas a memória; ele altera registros, mapas e promessas.",
    revelation:"O sino não anuncia uma invasão. Ele marca o despertar de um dos dez núcleos do Coração de Alvor.",
    dilemma:"Os moradores querem respostas imediatas, mas revelar tudo pode provocar pânico e quebrar a frágil cooperação local.",
    climax:"O protagonista decide quem receberá a primeira prova da Ruptura e descobre que o próprio nome aparece em um registro escrito antes de seu nascimento.",
    stages:[
      ["A carta sem remetente","O sino da praça","O nome apagado","A noite das janelas acesas","O primeiro registro"],
      ["A testemunha que esqueceu","O livro com páginas novas","A trilha atrás do moinho","A conversa interrompida","O mapa de três margens"],
      ["A casa que não consta","O recado de Mara","A ordem de Aldren","As marcas de Sila","O abrigo silencioso"],
      ["A ponte sob vigilância","A feira sem mercadorias","O juramento antigo","A porta que reconhece vozes","O eco no poço"],
      ["O primeiro núcleo","A escolha do mensageiro","O preço da prova","A reunião do vale","O sino volta a tocar"]
    ]
  },
  {
    id:"c02", title:"A Estrada Interrompida", region:"Estrada de Nym", core:"Confiança", coreId:"trust",
    synopsis:"As caravanas desaparecem entre Eldoria e a Floresta de Nym. Mara procura a carga que pode reabrir a rota; Aldren quer proteger os postos; Sila suspeita que as trilhas estão sendo rearranjadas. A investigação revela que os desaparecidos não foram levados: alguns chegaram a destinos que ainda não existem nos mapas.",
    revelation:"A estrada atravessa lembranças sobrepostas. Cada viajante descreve um caminho diferente, e todos estão dizendo a verdade de acordo com o que recordam.",
    dilemma:"Salvar a rota exige decidir quem controla os mapas, os pedágios e as informações encontradas.",
    climax:"Uma caravana retorna trazendo mensagens escritas pela própria tripulação, mas datadas de anos antes da Ruptura.",
    stages:[
      ["A carroça vazia","O último marco","A lista de passageiros","O pedágio abandonado","A trilha duplicada"],
      ["O acampamento frio","A carga que não pesa","O guia desaparecido","A ponte de cordas","A marca na roda"],
      ["A negociação de Mara","O posto de Aldren","A observação de Sila","O mapa de Ivo","A carta devolvida"],
      ["A rota dos três caminhos","O comboio dividido","A noite da neblina","O acordo dos viajantes","A passagem escondida"],
      ["A caravana de ontem","A prova impossível","O segundo núcleo","O destino da estrada","A volta para casa"]
    ]
  },
  {
    id:"c03", title:"As Raízes que Recordam", region:"Floresta de Nym", core:"Identidade", coreId:"identity",
    synopsis:"A Floresta de Nym cresce sobre ruínas e guarda vozes em suas raízes. Sila encontra símbolos que respondem a lembranças pessoais. Pessoas que entram na mata voltam com memórias de vidas que nunca viveram. O protagonista precisa separar lembrança, testemunho e invenção sem tratar os moradores como inimigos.",
    revelation:"As raízes são parte de um arquivo vivo que preservou fragmentos das pessoas durante a Ruptura.",
    dilemma:"Libertar todas as memórias pode devolver identidades perdidas, mas também misturar recordações de pessoas diferentes.",
    climax:"O protagonista encontra uma lembrança própria que contradiz sua versão do primeiro capítulo.",
    stages:[
      ["A árvore de nomes","O caminho que muda","A voz no tronco","O acampamento das lanternas","A clareira sem sombra"],
      ["O guardião adormecido","A raiz partida","O caderno de Sila","A lembrança emprestada","O fruto de vidro"],
      ["O povoado escondido","A canção incompleta","O ritual interrompido","A trilha das pegadas","O conselho das raízes"],
      ["A memória de Naira","O registro de Edrik","A disputa pela clareira","O pacto dos lenhadores","A noite sem pássaros"],
      ["O arquivo vivo","A lembrança devolvida","O terceiro núcleo","A árvore testemunha","A floresta escolhe"]
    ]
  },
  {
    id:"c04", title:"A Fronteira dos Juramentos", region:"Fronteira Cinzenta", core:"Responsabilidade", coreId:"duty",
    synopsis:"Na Fronteira Cinzenta, a Coroa e as Comunidades Livres disputam água, abrigo e segurança. Aldren recebe ordens contraditórias; Oren tenta manter a comunicação; Corven oferece uma solução centralizada. O protagonista descobre que a fronteira foi desenhada para esconder uma evacuação em massa.",
    revelation:"Aldren não abandonou o povoado por covardia: recebeu uma ordem que acreditava ser a única forma de impedir uma tragédia maior. Ainda assim, sua decisão teve consequências.",
    dilemma:"Justiça, proteção e reconciliação não apontam necessariamente para o mesmo caminho.",
    climax:"Um conselho aberto pode impedir a guerra, mas só se o protagonista decidir quais provas serão apresentadas e quem terá voz.",
    stages:[
      ["O posto sem bandeira","A água contada","O pedido de Aldren","A assembleia de Oren","O mensageiro atrasado"],
      ["O juramento quebrado","A patrulha dividida","O poço interditado","A ponte ocupada","A carta do conselho"],
      ["A aldeia evacuada","O registro de nomes","A testemunha de Aldren","A proposta de Corven","O abrigo improvisado"],
      ["A trégua de um dia","O julgamento público","A escolta de refugiados","A rota de suprimentos","O preço da segurança"],
      ["O conselho da fronteira","A verdade de Aldren","O quarto núcleo","O novo juramento","A fronteira reaberta"]
    ]
  },
  {
    id:"c05", title:"A Cidade Debaixo do Sal", region:"Bacia Salina", core:"Autonomia", coreId:"freedom",
    synopsis:"Sob a Bacia Salina existe uma cidade preservada por camadas de sal e silêncio. Maelis protege sua comunidade, que sobrevive sem depender da Coroa. O núcleo ali guardado mantém água potável e memórias de uma antiga assembleia. A chegada de exploradores ameaça transformar o local em moeda política.",
    revelation:"A cidade foi selada por seus próprios habitantes para impedir que o Coração fosse usado por um único governante.",
    dilemma:"Abrir a cidade pode salvar regiões inteiras, mas retirar seu núcleo pode destruir o equilíbrio que sustenta os povoados do sal.",
    climax:"Maelis precisa decidir se confia o segredo a toda Alterion ou se mantém a proteção local, e o protagonista pode apoiar, contestar ou construir uma terceira saída.",
    stages:[
      ["A caravana do sal","O poço profundo","A muralha branca","A voz sob a areia","O mercado das ânforas"],
      ["A chave de Maelis","O mapa subterrâneo","A cisterna selada","O conselho do sal","A promessa de água"],
      ["A porta sem fechadura","A cidade preservada","O salão das assembleias","A inscrição coletiva","O guardião de pedra"],
      ["A disputa pelo núcleo","O acordo das cisternas","A passagem inundada","O julgamento dos exploradores","A escolha de Maelis"],
      ["A cidade desperta","A água compartilhada","O quinto núcleo","O pacto das fontes","O sal volta a brilhar"]
    ]
  },
  {
    id:"c06", title:"Os Nomes Roubados", region:"Arquivo do Véu", core:"Verdade", coreId:"truth",
    synopsis:"Os Arquivistas do Véu guardam documentos que contradizem a história oficial. Edrik revela que milhares de nomes foram retirados dos registros durante a Ruptura para impedir que a Maré Oca os encontrasse. O protagonista investiga quem autorizou o apagamento e por que alguns nomes continuam aparecendo em documentos recentes.",
    revelation:"Apagar nomes foi uma medida de proteção real, mas a instituição transformou uma decisão emergencial em segredo permanente.",
    dilemma:"Publicar tudo de uma vez pode devolver dignidade a famílias e provocar conflitos; ocultar os documentos perpetua injustiças.",
    climax:"O arquivo oferece três versões da mesma noite. Nenhuma é completa sem os testemunhos das comunidades afetadas.",
    stages:[
      ["O corredor sem placas","O catálogo vazio","A assinatura repetida","A sala dos nomes","A tinta que não seca"],
      ["O depoimento de Edrik","O documento alterado","A família sem registro","A cópia proibida","A testemunha do arquivo"],
      ["A comissão de leitura","O nome recuperado","A página que falta","A ata da Ruptura","O escriba desconhecido"],
      ["A verdade em disputa","O arquivo aberto","A proteção dos testemunhos","O debate das versões","A sentença dos nomes"],
      ["O registro completo","A memória pública","O sexto núcleo","A guarda compartilhada","O nome devolvido"]
    ]
  },
  {
    id:"c07", title:"A Maré de Vidro", region:"Costa Partida", core:"Sacrifício e cuidado", coreId:"care",
    synopsis:"Na Costa Partida, o mar recua e retorna em ondas de vidro que refletem acontecimentos que ainda não ocorreram. Vesna descobre uma estação da antiga rede. Pescadores e navegadores discordam sobre ativá-la: ela pode estabilizar a costa, mas consome lembranças de quem a opera.",
    revelation:"A estação não exige vidas; exige memórias voluntariamente entregues. Os antigos operadores foram enganados sobre o custo real.",
    dilemma:"É possível salvar uma comunidade sem obrigar alguém a perder parte de sua história?",
    climax:"O protagonista pode encontrar uma fonte alternativa de energia, distribuir o custo entre voluntários informados ou desligar a estação e organizar uma retirada segura.",
    stages:[
      ["O farol inclinado","A praia de espelhos","A rede dos pescadores","O barco sem tripulação","A onda suspensa"],
      ["A oficina de Vesna","O mecanismo antigo","A memória consumida","A estação costeira","O diário do operador"],
      ["A vila das marés","O acordo dos navegadores","O mapa do recuo","A tempestade transparente","O abrigo elevado"],
      ["A fonte alternativa","O custo dividido","A retirada segura","A decisão da costa","O sinal no horizonte"],
      ["A estação estabilizada","A memória protegida","O sétimo núcleo","A maré em repouso","A costa reconectada"]
    ]
  },
  {
    id:"c08", title:"O Coração Partido", region:"Santuário de Alvor", core:"Poder e consentimento", coreId:"power",
    synopsis:"As pistas conduzem ao Santuário de Alvor, centro da antiga rede. Os sete núcleos encontrados até aqui revelam a existência de dez, e cada um está ligado a uma comunidade que escolheu proteger uma parte do Coração. O protagonista descobre que os Guardiões não eram uma ordem de reis: eram representantes escolhidos por assembleias locais.",
    revelation:"A Maré Oca é o espaço deixado por lembranças desconectadas. Ela não pensa como uma pessoa e não pode ser vencida com uma batalha comum; precisa ser compreendida e contida.",
    dilemma:"Reunir o Coração pode restaurar conexões, mas entregar o controle a uma única pessoa repetiria o erro que provocou a Ruptura.",
    climax:"O protagonista encontra o protocolo original: o Coração só pode ser reativado com consentimento das comunidades que guardam seus núcleos.",
    stages:[
      ["O caminho de Alvor","A escadaria invertida","O salão dos guardiões","O mecanismo sem dono","A inscrição das assembleias"],
      ["O oitavo registro","A origem da Maré Oca","O testemunho dos núcleos","A sala das decisões","O protocolo esquecido"],
      ["A prova de consentimento","O debate das comunidades","A proposta de Corven","A objeção de Maelis","A resposta de Sila"],
      ["O núcleo instável","A rede de proteção","A memória coletiva","O limite do Coração","A escolha do protocolo"],
      ["O santuário aberto","O pacto dos dez","O oitavo núcleo","A rede desperta","A última instrução"]
    ]
  },
  {
    id:"c09", title:"O Cerco do Último Dia", region:"Vale das Torres", core:"Cooperação", coreId:"unity",
    synopsis:"A Maré Oca começa a desfazer estradas, arquivos e vínculos. Não há um exército inimigo a derrotar: há comunidades perdendo a capacidade de reconhecer umas às outras. As facções precisam cooperar para proteger os núcleos restantes, transportar testemunhos e manter rotas de comunicação.",
    revelation:"A Maré Oca se fortalece quando as comunidades são forçadas a aceitar uma única versão do passado ou quando deixam de compartilhar qualquer lembrança.",
    dilemma:"A unidade pode proteger, mas também silenciar diferenças. O protagonista precisa construir acordos que não apaguem a autonomia.",
    climax:"As três últimas decisões organizam o conselho que determinará como o Coração será reativado.",
    stages:[
      ["A estrada desaparecida","O sinal interrompido","A torre de vigia","O abrigo comum","A primeira evacuação"],
      ["A aliança improvável","O comboio de testemunhos","A defesa das rotas","O conselho em movimento","A cidade sem memória"],
      ["A disputa das facções","O acordo de emergência","A escolha dos guardiões","A proteção dos núcleos","O custo da união"],
      ["O nono registro","A última caravana","A ponte entre regiões","O conselho das vozes","A noite do cerco"],
      ["O pacto de Alterion","A rede protegida","O nono núcleo","A reunião dos dez","A alvorada suspensa"]
    ]
  },
  {
    id:"c10", title:"O Mundo que Escolhemos", region:"Coração de Alvor", core:"Legado", coreId:"legacy",
    synopsis:"Com os dez núcleos reunidos e as comunidades representadas, Alterion chega à decisão final. O Coração pode ser reconstruído como uma rede pública, dividido entre regiões autônomas ou desligado para que o mundo encontre um caminho sem depender da antiga tecnologia. As escolhas anteriores determinam quem confia no protagonista, quais regiões conseguem participar e quais memórias podem ser recuperadas.",
    revelation:"Não existe um final que apague todas as perdas. O verdadeiro resultado é definido por quem participa da decisão e por como o poder será fiscalizado depois dela.",
    dilemma:"Restaurar o passado, construir algo novo ou aceitar que algumas partes do mundo não voltarão.",
    climax:"O protagonista conduz a última assembleia. O final considera escolhas, alianças, provas preservadas, comunidades protegidas e promessas cumpridas.",
    stages:[
      ["A convocação final","As vozes recuperadas","O conselho dos dez","A chegada dos ausentes","A última carta"],
      ["A proposta da Coroa","A proposta da Liga","A proposta dos Vigias","A proposta das Comunidades","A proposta dos Arquivistas"],
      ["O voto das regiões","A condição dos núcleos","O destino dos registros","A proteção das memórias","A fiscalização do poder"],
      ["A última lembrança","A promessa que resta","O preço da reconstrução","A decisão do protagonista","O silêncio antes da alvorada"],
      ["A rede de todos","O mundo dividido em confiança","A liberdade sem o Coração","A memória devolvida","A alvorada de Alterion"]
    ]
  }
];

const STAGES = [
  {name:"Sinais", verb:"encontrar", focus:"indícios, testemunhos e sinais que não combinam"},
  {name:"Investigação", verb:"investigar", focus:"documentos, rastros e versões conflitantes"},
  {name:"Encontro", verb:"ouvir", focus:"pessoas que conhecem apenas parte da história"},
  {name:"Travessia", verb:"atravessar", focus:"rotas, abrigos e obstáculos da região"},
  {name:"Acordo", verb:"negociar", focus:"promessas, recursos e interesses das comunidades"},
  {name:"Conflito", verb:"conter", focus:"uma disputa que pode ser resolvida sem eliminar seus envolvidos"},
  {name:"Revelação", verb:"comprovar", focus:"uma verdade que altera o sentido dos acontecimentos"},
  {name:"Preparação", verb:"organizar", focus:"aliados, recursos e condições para a decisão"},
  {name:"Consequência", verb:"reparar", focus:"os efeitos de escolhas anteriores"},
  {name:"Decisão", verb:"decidir", focus:"o futuro de uma comunidade e a próxima parte do mistério"}
];

const APPROACHES = [
  {id:"dialogue", label:"Conversar e negociar", method:"Você reúne os envolvidos e procura um acordo que preserve a dignidade de cada parte.", stats:{charisma:1}, faction:"free"},
  {id:"investigate", label:"Investigar antes de agir", method:"Você procura provas independentes, compara relatos e evita decidir com base em rumores.", stats:{perception:1}, faction:"archive"},
  {id:"intervene", label:"Intervir e proteger", method:"Você age para reduzir o risco imediato e garantir que ninguém seja deixado para trás.", stats:{vitality:1}, faction:"watch"}
];

const FOLLOWUPS = [
  {id:"protect", label:"Proteger as pessoas primeiro", effect:"A comunidade recebe abrigo e tempo para decidir.", world:1, trust:2, rep:{free:2,watch:1}},
  {id:"reveal", label:"Tornar as provas públicas", effect:"A informação deixa de pertencer a um grupo e passa a ser discutida por todos.", world:0, trust:1, rep:{archive:2,free:1}},
  {id:"negotiate", label:"Firmar um acordo verificável", effect:"As partes assumem compromissos que poderão ser cobrados depois.", world:1, trust:1, rep:{guild:2,crown:1}},
  {id:"preserve", label:"Preservar o local e seus registros", effect:"O lugar permanece protegido para novas investigações.", world:1, trust:1, rep:{archive:1,watch:2}},
  {id:"share", label:"Dividir recursos e autoridade", effect:"Nenhum grupo controla sozinho o resultado.", world:2, trust:2, rep:{free:2,guild:1}},
  {id:"withdraw", label:"Recuar e preparar uma alternativa", effect:"O risco imediato diminui, mas a resolução levará mais tempo.", world:0, trust:0, rep:{watch:1,crown:1}},
  {id:"repair", label:"Reparar o dano antes de seguir", effect:"A região começa a se recuperar, mesmo sem uma solução definitiva.", world:2, trust:2, rep:{free:1,guild:1}},
  {id:"confront", label:"Questionar quem escondeu a verdade", effect:"Os responsáveis precisam responder publicamente por suas decisões.", world:-1, trust:-1, rep:{archive:2,crown:-1}},
  {id:"delegate", label:"Deixar a decisão com a comunidade", effect:"Os moradores escolhem o caminho e assumem sua responsabilidade.", world:1, trust:2, rep:{free:2,crown:-1}}
];

const ENDING_TEXT = {
  dialogue: {
    protect:"O acordo começa pela proteção dos envolvidos. A confiança cresce, mas alguns detalhes permanecem em aberto.",
    reveal:"A conversa termina com uma verdade compartilhada. Nem todos concordam, porém ninguém pode alegar que não foi ouvido.",
    negotiate:"As partes registram um compromisso público. O resultado dependerá de quem aceitar cumpri-lo."
  },
  investigate: {
    protect:"As provas são guardadas enquanto as pessoas recebem proteção. A investigação continua sem transformar testemunhas em alvos.",
    reveal:"Os registros são apresentados lado a lado. A versão oficial perde o monopólio da história.",
    negotiate:"A prova se torna parte de um acordo fiscalizado por representantes de mais de uma facção."
  },
  intervene: {
    protect:"A prioridade é impedir novos danos. Depois da crise, os envolvidos terão espaço para decidir o que fazer.",
    reveal:"A intervenção abre caminho para que os fatos sejam conhecidos, embora a região precise reconstruir a confiança.",
    negotiate:"A ação imediata dá força a uma negociação. O acordo terá de ser revisado quando a situação estiver estável."
  }
};

function seedNumber(seed) {
  const s=String(seed);
  let h=2166136261;
  for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}
  return h>>>0;
}
function rngFor(seed) {
  let a=seedNumber(seed)||1;
  return ()=>{a+=0x6D2B79F5;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296;};
}
function shuffle(list,rng) {
  const a=[...list];
  for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}
  return a;
}
function makeSeed() {
  if(typeof crypto!=="undefined"&&crypto.getRandomValues){const a=new Uint32Array(2);crypto.getRandomValues(a);return a[0].toString(36)+a[1].toString(36);}
  return Date.now().toString(36)+Math.floor(Math.random()*0xFFFFFFFF).toString(36);
}
function makeMission(chapter,stageIndex,beatIndex,globalIndex) {
  const stage=STAGES[stageIndex];
  const baseBeat=chapter.stages[Math.floor(stageIndex/2)][beatIndex%5];
  const branchBeat=beatIndex>=5?["A pista paralela","O testemunho complementar","A decisão adiada","A consequência oculta","O elo recuperado"][beatIndex-5]:"";
  const beat=branchBeat?baseBeat+" — "+branchBeat:baseBeat;
  const approachOrder=[...APPROACHES];
  const choices=approachOrder.map((approach,choiceIndex)=>({
    id:approach.id,
    label:approach.label,
    description:approach.method,
    followups:FOLLOWUPS.slice(0,3).map((follow,followIndex)=>({
      id:follow.id,
      label:follow.label,
      outcome:{
        id:chapter.id+"-m"+String(globalIndex).padStart(3,"0")+"-"+approach.id+"-"+follow.id,
        text:ENDING_TEXT[approach.id][follow.id] + " " + follow.effect,
        ending:{id:"final-"+chapter.id+"-"+String(globalIndex).padStart(4,"0")+"-"+approach.id+"-"+follow.id,title:({dialogue:"Desfecho do Acordo",investigate:"Desfecho da Verdade",intervene:"Desfecho da Proteção"})[approach.id]+" — "+follow.label,text:ENDING_TEXT[approach.id][follow.id]+" "+follow.effect},
        effects:{region:follow.world,trust:follow.trust, reputation:{...follow.rep}, stats:{...approach.stats}},
        flags:[chapter.id,stage.name.toLowerCase(),approach.id,follow.id]
      }
    }))
  }));
  const storySeed=chapter.synopsis.split(". ")[stageIndex%Math.max(1,chapter.synopsis.split(". ").length)]||chapter.synopsis;
  return {
    id:chapter.id+"-s"+String(stageIndex+1).padStart(2,"0")+"-b"+String(beatIndex+1),
    number:globalIndex,
    chapter:chapter.id,
    chapterTitle:chapter.title,
    stage:stage.name,
    region:chapter.region,
    title:beat+" — "+stage.name,
    premise:storySeed+". Nesta etapa, "+stage.verb+" "+stage.focus+" torna-se essencial.",
    objective:"Concluir a etapa "+stage.name.toLowerCase()+" de "+chapter.title+" e decidir como a comunidade lidará com a descoberta.",
    characters:Object.keys(CAST).filter((_,i)=>((i+stageIndex+beatIndex)%3)===0).slice(0,3),
    firstDecision:{prompt:"Como você pretende lidar com esta situação?",choices},
    uniqueKey:chapter.id+"-"+stageIndex+"-"+beatIndex
  };
}

export function createCampaign(seed=makeSeed()) {
  const rng=rngFor(seed);
  const openings=[
    {id:"mara",text:"Uma carta de Mara Vell chega sem remetente. Dentro há um mapa da estrada de Nym e uma frase: “Se você lembrar do que ainda não aconteceu, não conte isso ao sino.”",firstContact:"mara"},
    {id:"aldren",text:"Aldren convoca você ao posto da fronteira. Uma patrulha encontrou seu nome em uma lista de evacuação escrita dezessete anos antes da Ruptura.",firstContact:"aldren"},
    {id:"sila",text:"Sila encontra uma inscrição nas raízes de Nym. O símbolo muda quando você se aproxima e revela uma lembrança que ninguém contou em voz alta.",firstContact:"sila"}
  ];
  const opening=openings[Math.floor(rng()*openings.length)];
  // Cria apenas a ordem das missões. O conteúdo de cada missão é gerado sob demanda.
  const missionOrder=[];
  for(const chapter of CHAPTERS){
    for(let stage=0;stage<10;stage++){
      const beatOrder=shuffle([0,1,2,3,4,5,6,7,8,9],rng);
      for(const beat of beatOrder){
        missionOrder.push(chapter.id+"-s"+String(stage+1).padStart(2,"0")+"-b"+String(beat+1));
      }
    }
  }
  const origin=["A memória que falta","A promessa herdada","O caminho que mudou"][Math.floor(rng()*3)];
  return {
    version:CAMPAIGN_VERSION,
    seed:String(seed),
    title:CAMPAIGN_TITLE,
    opening,
    origin,
    missionOrder,
    missions:{},
    currentMission:missionOrder[0],
    completed:[],
    decisions:{},
    flags:[],
    reputation:{crown:0,guild:0,watch:0,free:0,archive:0},
    relationships:{mara:0,aldren:0,sila:0,ivo:0,naira:0,edrik:0,maelis:0,corven:0,vesna:0,oren:0},
    regions:{eldoria:0,nym:0,cinzas:0,sal:0,arquivo:0,costa:0,alvor:0},
    worldState:{memory:0,trust:0,identity:0,duty:0,freedom:0,truth:0,care:0,power:0,unity:0,legacy:0},
    ending:null
  };
}

export function getMission(campaign,missionId=campaign.currentMission) {
  if(!missionId)return null;
  campaign.missions=campaign.missions||{};
  if(campaign.missions[missionId])return campaign.missions[missionId];
  const match=String(missionId).match(/^(.+)-s(\\d{2})-b(\\d+)$/);
  if(!match)return null;
  const chapter=CHAPTERS.find(item=>item.id===match[1]);
  const stageIndex=Number(match[2])-1;
  const beatIndex=Number(match[3])-1;
  const orderIndex=campaign.missionOrder.indexOf(missionId);
  if(!chapter||stageIndex<0||stageIndex>=10||beatIndex<0||beatIndex>=10||orderIndex<0)return null;
  const mission=makeMission(chapter,stageIndex,beatIndex,orderIndex+1);
  campaign.missions[missionId]=mission;
  return mission;
}

export function resolveChoice(campaign,missionId,approachId,followupId) {
  const mission=getMission(campaign,missionId);
  if(!mission)throw new Error("Missão não encontrada: "+missionId);
  if(campaign.completed.includes(missionId))throw new Error("Esta missão já foi concluída neste salvamento.");
  const approach=mission.firstDecision.choices.find(x=>x.id===approachId);
  const follow=approach?.followups.find(x=>x.id===followupId);
  if(!approach||!follow)throw new Error("Escolha inválida para esta missão.");
  const result=structuredClone(follow.outcome);
  campaign.decisions[missionId]={approach:approachId,followup:followupId,outcome:result.id};
  campaign.completed.push(missionId);
  campaign.flags.push(...result.flags);
  campaign.reputation=campaign.reputation||{};
  for(const [faction,value] of Object.entries(result.effects.reputation))campaign.reputation[faction]=(campaign.reputation[faction]||0)+value;
  campaign.worldState[CHAPTERS.find(c=>c.id===mission.chapter).coreId]+=result.effects.region;
  for(const character of mission.characters){
    const id=character.toLowerCase();
    if(campaign.relationships[id]!==undefined)campaign.relationships[id]+=result.effects.trust;
  }
  const next=campaign.missionOrder.find(id=>!campaign.completed.includes(id));
  campaign.currentMission=next||null;
  if(!next)campaign.ending=calculateEnding(campaign);
  return {outcome:result,nextMission:next?getMission(campaign,next):null,completed:campaign.completed.length,total:1000,ending:campaign.ending};
}

export function calculateEnding(campaign) {
  const score=Object.values(campaign.worldState).reduce((sum,value)=>sum+value,0);
  const trust=Object.values(campaign.relationships).reduce((sum,value)=>sum+value,0);
  const factions=Object.entries(campaign.reputation).sort((a,b)=>b[1]-a[1]);
  const lead=factions[0]?.[0]||"free";
  const endings=[
    {id:"shared-network",title:"A Rede de Todos",text:"O Coração é reconstruído como uma rede pública, com representantes das regiões, auditoria aberta e direito de desligamento. As lembranças retornam aos poucos; ninguém recebe autoridade absoluta sobre elas."},
    {id:"free-regions",title:"As Regiões em Confiança",text:"Os núcleos permanecem distribuídos. Cada região decide como cuidar de suas memórias e mantém acordos de ajuda mútua. Alterion não volta a ser um só reino, mas aprende a cooperar sem se submeter."},
    {id:"new-dawn",title:"A Alvorada sem o Coração",text:"O Coração é desligado com segurança. Algumas memórias não podem ser recuperadas, porém as comunidades deixam de depender de uma máquina antiga para definir o que é verdadeiro."},
    {id:"guarded-memory",title:"A Memória Guardada",text:"Os núcleos são preservados sob custódia compartilhada. A reconstrução será lenta, mas as pessoas terão tempo para decidir quais lembranças desejam recuperar."},
    {id:"unfinished",title:"Um Mundo em Construção",text:"As alianças não alcançam consenso completo. O Coração permanece parcialmente ativo e as regiões iniciam uma reconstrução difícil, sem esconder que ainda existem divergências."},
    {id:"centralized",title:"A Coroa do Amanhã",text:"A Coroa assume a coordenação da rede sob fiscalização das outras facções. A estabilidade retorna mais rápido, mas o poder central precisará provar que não repetirá os erros do passado."},
    {id:"open-archive",title:"A Verdade de Todos",text:"Os arquivos são abertos e as memórias recuperadas passam a ser registradas por comunidades independentes. O processo é turbulento, mas nenhuma instituição pode apagar sozinha a história."},
    {id:"living-pact",title:"O Pacto Vivo",text:"As Comunidades Livres coordenam os núcleos por assembleias regionais. A solução exige negociação constante, porém protege a autonomia dos lugares que quase desapareceram."},
    {id:"quiet-recovery",title:"A Recuperação Silenciosa",text:"O protagonista escolhe uma reconstrução gradual. As regiões recuperam rotas e lembranças em seu próprio ritmo, com menos mudanças imediatas e mais espaço para reparar vínculos."}
  ];
  let index=(Math.abs(score*7+trust*3+factions.findIndex(x=>x[0]===lead)*5)+campaign.completed.length)%endings.length;
  if(campaign.worldState.power<0&&campaign.worldState.trust<0)index=2;
  else if(campaign.reputation.crown>12&&campaign.worldState.duty>0)index=5;
  else if(campaign.reputation.archive>12&&campaign.worldState.truth>0)index=6;
  else if(campaign.reputation.free>12&&campaign.worldState.freedom>0)index=7;
  return {...endings[index],leadFaction:lead,worldScore:score,trustScore:trust};
}

export function getCampaignSummary(campaign) {
  return {
    title:CAMPAIGN_TITLE,
    completed:campaign.completed.length,
    total:1000,
    percentage:Math.round(campaign.completed.length/1000*100),
    current:campaign.currentMission?getMission(campaign)?.title:"Campanha concluída",
    opening:campaign.opening.text,
    origin:campaign.origin,
    strongestFaction:Object.entries(campaign.reputation).sort((a,b)=>b[1]-a[1])[0]?.[0]||null
  };
}
