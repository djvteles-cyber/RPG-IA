(() => {
  const raceNames = [
    "Humano","Alto Elfo","Elfo Silvestre","Elfo Lunar","Elfo Solar","Elfo Umbral","Anão da Montanha","Anão da Forja","Anão das Profundezas","Halfling",
    "Gnomo","Orc","Meio-orc","Goblin","Hobgoblin","Bugbear","Tiefling","Aasimar","Draconato","Kobold",
    "Tritão","Sereiano","Nereida","Sílfide","Ondina","Salamandra","Ígneo","Gélido","Gigante","Meio-gigante",
    "Firbolg","Centauro","Sátiro","Minotauro","Fauno","Harpia","Grifoide","Feral","Licantropo","Felino",
    "Lupino","Raposino","Corvino","Serpentino","Lagartoide","Tartarugo","Insetoide","Aracnídeo","Mantis","Formicário",
    "Fúngico","Micélio","Plantae","Silvano","Dríade","Ent","Elemental de Fogo","Elemental de Água","Elemental de Terra","Elemental de Ar",
    "Elemental de Gelo","Elemental de Raio","Sombra-viva","Espectral","Revenante","Autômato","Golem","Cristalino","Rúnico","Astral",
    "Celestial","Abissal","Feérico","Fada","Duende","Quimérico","Mutável","Metamorfo","Cronista","Viajante Estelar",
    "Draconiano Ancestral","Elfo das Estrelas","Anão Rúnico","Orc do Posto do Reino de Ferro","Vampírico","Dhampir","Linhagem Fênix","Nascido do Vazio","Náyade","Taurino","Coralino","Ciborgue Arcano","Homúnculo","Espírito da Floresta","Filho da Tempestade","Serafim Caído","Demônio Menor","Kitsune","Oni","Tengu",
    "Draconiano de Rubi",
    "Draconiano de Safira",
    "Draconiano Esmeralda",
    "Draconiano Obsidiano",
    "Draconiano Dourado",
    "Draconiano do Crepúsculo",
    "Draconiano Boreal",
    "Draconiano do Deserto",
    "Draconiano Marinho",
    "Draconiano Cinzento",
    "Elfo de Rubi",
    "Elfo de Safira",
    "Elfo Esmeralda",
    "Elfo Obsidiano",
    "Elfo Dourado",
    "Elfo do Crepúsculo",
    "Elfo Boreal",
    "Elfo do Deserto",
    "Elfo Marinho",
    "Elfo Cinzento",
    "Anão de Rubi",
    "Anão de Safira",
    "Anão Esmeralda",
    "Anão Obsidiano",
    "Anão Dourado",
    "Anão do Crepúsculo",
    "Anão Boreal",
    "Anão do Deserto",
    "Anão Marinho",
    "Anão Cinzento",
    "Orc de Rubi",
    "Orc de Safira",
    "Orc Esmeralda",
    "Orc Obsidiano",
    "Orc Dourado",
    "Orc do Crepúsculo",
    "Orc Boreal",
    "Orc do Deserto",
    "Orc Marinho",
    "Orc Cinzento",
    "Tritão de Rubi",
    "Tritão de Safira",
    "Tritão Esmeralda",
    "Tritão Obsidiano",
    "Tritão Dourado",
    "Tritão do Crepúsculo",
    "Tritão Boreal",
    "Tritão do Deserto",
    "Tritão Marinho",
    "Tritão Cinzento",
    "Elemental de Rubi",
    "Elemental de Safira",
    "Elemental Esmeralda",
    "Elemental Obsidiano",
    "Elemental Dourado",
    "Elemental do Crepúsculo",
    "Elemental Boreal",
    "Elemental do Deserto",
    "Elemental Marinho",
    "Elemental Cinzento",
    "Gigante de Rubi",
    "Gigante de Safira",
    "Gigante Esmeralda",
    "Gigante Obsidiano",
    "Gigante Dourado",
    "Gigante do Crepúsculo",
    "Gigante Boreal",
    "Gigante do Deserto",
    "Gigante Marinho",
    "Gigante Cinzento",
    "Felino de Rubi",
    "Felino de Safira",
    "Felino Esmeralda",
    "Felino Obsidiano",
    "Felino Dourado",
    "Felino do Crepúsculo",
    "Felino Boreal",
    "Felino do Deserto",
    "Felino Marinho",
    "Felino Cinzento",
    "Lupino de Rubi",
    "Lupino de Safira",
    "Lupino Esmeralda",
    "Lupino Obsidiano",
    "Lupino Dourado",
    "Lupino do Crepúsculo",
    "Lupino Boreal",
    "Lupino do Deserto",
    "Lupino Marinho",
    "Lupino Cinzento",
    "Fúngico de Rubi",
    "Fúngico de Safira",
    "Fúngico Esmeralda",
    "Fúngico Obsidiano",
    "Fúngico Dourado",
    "Fúngico do Crepúsculo",
    "Fúngico Boreal",
    "Fúngico do Deserto",
    "Fúngico Marinho",
    "Fúngico Cinzento",
    "Descendente do Rei Demônio",
    "Draconato Carmesim",
    "Draconato Celeste",
    "Draconato Vulcânico",
    "Draconato Abissal",
    "Elfo do Eclipse",
    "Elfo Nebuloso",
    "Elfo Boreal Ancestral",
    "Anão de Granito",
    "Anão do Trovão",
    "Anão das Runas Antigas",
    "Orc Trovejante",
    "Orc de Ferro",
    "Orc da Lua Sangrenta",
    "Goblin das Engrenagens",
    "Goblin das Sombras",
    "Fada Estelar",
    "Fada do Crepúsculo",
    "Fênix Renascida",
    "Herdeiro da Quimera",
    "Filho do Leviatã",
    "Filha do Leviatã",
    "Serpente Celestial",
    "Serpente das Areias",
    "Lobo Astral",
    "Lobo de Gelo",
    "Tigre Espiritual",
    "Pantera Umbral",
    "Raposa Celestial",
    "Corvo do Presságio",
    "Grifo Ancestral",
    "Unicórnio Encantado",
    "Pégaso Celestial",
    "Hidra Jovem",
    "Basilisco Real",
    "Quimera Dracônica",
    "Elemental de Plasma",
    "Elemental de Cristal",
    "Elemental de Madeira",
    "Elemental de Metal",
    "Elemental de Luz",
    "Elemental do Vácuo",
    "Espírito da Aurora",
    "Espírito do Crepúsculo",
    "Guardião de Jade",
    "Nascido das Estrelas",
    "Filho da Lua",
    "Filho do Sol",
    "Vampiro Ancestral",
    "Demônio Carmesim",
    "Anjo do Abismo"
  ];
  if(raceNames.length!==251) throw new Error("Catálogo racial precisa conter exatamente 251 raças.");
  const racialStats=["strength","agility","intellect","vitality","charisma","perception","luck"];
  const statLabels={strength:"Força",agility:"Agilidade",intellect:"Intelecto",vitality:"Vitalidade",charisma:"Carisma",perception:"Percepção",luck:"Sorte"};
  const archetypes={
    "Guardião":{stats:{vitality:2,strength:1},hp:16,energy:0,passive:"Prefere proteger o grupo e permanecer firme quando a situação aperta.",desc:"Resistente e protetor. +2 Vitalidade, +1 Força e +16 Vida máxima."},
    "Espadachim":{stats:{strength:2,agility:1},hp:0,energy:0,passive:"Aperfeiçoa o uso da espada e confia no treino e na precisão.",desc:"Especialista em combate direto. +2 Força e +1 Agilidade."},
    "Arcanista":{stats:{intellect:2,perception:1},hp:0,energy:18,passive:"Estuda magia, runas e teoria para compreender as forças arcanas.",desc:"Domina conhecimento e energia. +2 Intelecto, +1 Percepção e +18 Energia."},
    "Batedor":{stats:{agility:2,perception:1},hp:0,energy:8,passive:"Explora à frente do grupo e presta atenção a qualquer mudança no caminho.",desc:"Rápido e observador. +2 Agilidade, +1 Percepção e +8 Energia."},
    "Curandeiro":{stats:{vitality:2,intellect:1},hp:12,energy:8,passive:"Dedica-se ao cuidado dos companheiros e ao estudo de formas de recuperação.",desc:"Mantém o grupo de pé. +2 Vitalidade, +1 Intelecto, +12 Vida e +8 Energia."},
    "Invocador":{stats:{intellect:2,charisma:1},hp:0,energy:12,passive:"Busca vínculos com espíritos e outras forças que podem responder ao chamado.",desc:"Canaliza forças aliadas. +2 Intelecto, +1 Carisma e +12 Energia."},
    "Artífice":{stats:{perception:2,intellect:1},hp:0,energy:0,passive:"Trabalha com ferramentas, materiais e soluções feitas com as próprias mãos.",desc:"Cria e avalia recursos. +2 Percepção e +1 Intelecto."},
    "Druida":{stats:{vitality:1,intellect:1,perception:1},hp:8,energy:8,passive:"Mantém uma ligação profunda com os ciclos naturais e os lugares selvagens.",desc:"Equilibra natureza e conhecimento. +1 Vitalidade, +1 Intelecto, +1 Percepção, +8 Vida e +8 Energia."},
    "Diplomata":{stats:{charisma:2,intellect:1},hp:0,energy:0,passive:"Prefere resolver conflitos pela conversa e construir acordos duradouros.",desc:"Constrói alianças. +2 Carisma e +1 Intelecto."},
    "Caçador":{stats:{agility:1,strength:1,perception:1},hp:0,energy:8,passive:"Conhece o comportamento das criaturas e sabe seguir seus rastros.",desc:"Rastreia e enfrenta ameaças. +1 Agilidade, +1 Força, +1 Percepção e +8 Energia."},
    "Cavaleiro":{stats:{strength:2,vitality:2,charisma:1},hp:20,energy:0,passive:"Segue uma disciplina de combate e proteção, com ou sem montaria.",desc:"Guerreiro montado ou a pé, treinado em armas e proteção. +2 Força, +2 Vitalidade, +1 Carisma e +20 Vida."},
    "Paladino":{stats:{vitality:2,charisma:2,intellect:1},hp:12,energy:10,passive:"Age guiado por um juramento e procura proteger quem precisa de ajuda.",desc:"Defensor consagrado que protege aliados e enfrenta corrupção."},
    "Assassino":{stats:{agility:3,perception:2},hp:0,energy:4,passive:"Prefere agir com discrição e evitar chamar atenção.",desc:"Especialista em infiltração, precisão e mobilidade."},
    "Ladino":{stats:{agility:2,charisma:1,perception:2},hp:0,energy:6,passive:"É adaptável, curioso e costuma encontrar soluções fora do caminho comum.",desc:"Versátil, furtivo e habilidoso com fechaduras e armadilhas."},
    "Feiticeiro":{stats:{intellect:3,charisma:1},hp:0,energy:24,passive:"A magia faz parte de sua natureza e se manifesta de maneiras próprias.",desc:"Magia inata moldada por uma linhagem extraordinária."},
    "Necromante":{stats:{intellect:3,perception:1},hp:0,energy:22,passive:"Estuda os limites entre vida, morte e memória.",desc:"Pesquisa os limites entre vida, memória e espírito."},
    "Bruxo":{stats:{intellect:2,charisma:2},hp:0,energy:20,passive:"Busca conhecimento por meio de pactos e relações com entidades misteriosas.",desc:"Canaliza dons de entidades e pactos misteriosos."},
    "Monge":{stats:{agility:2,vitality:2,perception:1},hp:12,energy:8,passive:"Treina corpo e mente para manter o equilíbrio em situações difíceis.",desc:"Combatente disciplinado que aperfeiçoa corpo e mente."},
    "Berserker":{stats:{strength:3,vitality:1},hp:18,energy:0,passive:"Confia no próprio vigor e transforma a pressão em determinação.",desc:"Guerreiro feroz que transforma pressão em poder."},
    "Samurai":{stats:{strength:2,agility:2,perception:1},hp:4,energy:4,passive:"Segue um código próprio e valoriza disciplina e técnica.",desc:"Espadachim de código próprio e técnica refinada."},
    "Arqueiro":{stats:{agility:2,perception:3},hp:0,energy:4,passive:"Prefere observar o terreno e agir à distância.",desc:"Especialista em ataques à distância e rastreamento."},
    "Templário":{stats:{vitality:3,strength:1,charisma:1},hp:18,energy:4,passive:"Segue uma ordem antiga e encontra propósito na defesa de seus ideais.",desc:"Protetor de ordens antigas e guardião de relíquias."},
    "Runomante":{stats:{intellect:2,perception:2},hp:0,energy:18,passive:"Estuda símbolos antigos e grava runas em objetos e equipamentos.",desc:"Grava símbolos que canalizam forças elementais."},
    "Espadachim Arcano":{stats:{strength:1,agility:1,intellect:2},hp:0,energy:16,passive:"Combina treinamento com armas e estudo de magia.",desc:"Combina esgrima e feitiços em um único estilo."},
    "Caçador de Monstros":{stats:{strength:1,agility:2,perception:2},hp:6,energy:8,passive:"Pesquisa criaturas, reconhece seus hábitos e se prepara para encontrá-las.",desc:"Estuda criaturas e adapta seu estilo a cada ameaça."},
    "Bardo":{stats:{charisma:3,intellect:1,agility:1},hp:0,energy:12,passive:"Usa música e histórias para aproximar pessoas e expressar ideias.",desc:"Artista viajante que inspira, negocia e confunde."},
    "Alquimista":{stats:{intellect:2,perception:2,vitality:1},hp:4,energy:8,passive:"Pesquisa reagentes e prepara misturas para diferentes situações.",desc:"Pesquisa poções, compostos e transmutação."},
    "Ilusionista":{stats:{intellect:2,charisma:2,perception:1},hp:0,energy:18,passive:"Explora a percepção e cria ilusões que mudam a forma como o mundo é visto.",desc:"Especialista em ilusões, disfarces e truques arcanos."},
    "Oráculo":{stats:{intellect:2,perception:2,charisma:1},hp:0,energy:16,passive:"Interpreta sinais, sonhos e presságios em busca de respostas.",desc:"Lê padrões, presságios e possibilidades do mundo."},
    "Cavaleiro Rúnico":{stats:{"strength":2,"vitality":1},hp:0,energy:8,passive:"Combina a disciplina de um cavaleiro com o estudo de símbolos rúnicos.",desc:"Combina a disciplina de um cavaleiro com o estudo de símbolos rúnicos. Bônus iniciais: +2 Força, +1 Vitalidade, +8 Energia máxima."},
    "Cavaleiro Dracônico":{stats:{"agility":2,"perception":1},hp:8,energy:12,passive:"Segue tradições ligadas aos dragões e às antigas linhagens dracônicas.",desc:"Segue tradições ligadas aos dragões e às antigas linhagens dracônicas. Bônus iniciais: +2 Agilidade, +1 Percepção, +8 Vida máxima, +12 Energia máxima."},
    "Cavaleiro Negro":{stats:{"intellect":2,"perception":1},hp:12,energy:18,passive:"Trilha um caminho sombrio, guiado por disciplina e segredos antigos.",desc:"Trilha um caminho sombrio, guiado por disciplina e segredos antigos. Bônus iniciais: +2 Intelecto, +1 Percepção, +12 Vida máxima, +18 Energia máxima."},
    "Cavaleiro Sagrado":{stats:{"vitality":2,"charisma":1},hp:16,energy:20,passive:"Dedica-se a um juramento de proteção e às tradições de sua ordem.",desc:"Dedica-se a um juramento de proteção e às tradições de sua ordem. Bônus iniciais: +2 Vitalidade, +1 Carisma, +16 Vida máxima, +20 Energia máxima."},
    "Cavaleiro Arcano":{stats:{"strength":1,"intellect":2},hp:4,energy:4,passive:"Une treinamento marcial e estudo de magia.",desc:"Une treinamento marcial e estudo de magia. Bônus iniciais: +1 Força, +2 Intelecto, +4 Vida máxima, +4 Energia máxima."},
    "Lanceiro":{stats:{"strength":2,"perception":1},hp:0,energy:8,passive:"Valoriza alcance, equilíbrio e precisão.",desc:"Valoriza alcance, equilíbrio e precisão. Bônus iniciais: +2 Força, +1 Percepção, +8 Energia máxima."},
    "Gladiador":{stats:{"strength":2,"charisma":1},hp:8,energy:12,passive:"Foi treinado para enfrentar desafios diante de plateias e adversários variados.",desc:"Foi treinado para enfrentar desafios diante de plateias e adversários variados. Bônus iniciais: +2 Força, +1 Carisma, +8 Vida máxima, +12 Energia máxima."},
    "Duelista":{stats:{"agility":2,"perception":2},hp:12,energy:18,passive:"Prefere confrontos individuais e valoriza precisão e leitura de movimentos.",desc:"Prefere confrontos individuais e valoriza precisão e leitura de movimentos. Bônus iniciais: +2 Agilidade, +2 Percepção, +12 Vida máxima, +18 Energia máxima."},
    "Espadachim das Sombras":{stats:{"agility":2,"intellect":1},hp:16,energy:20,passive:"Combina técnica com discrição e costuma evitar chamar atenção.",desc:"Combina técnica com discrição e costuma evitar chamar atenção. Bônus iniciais: +2 Agilidade, +1 Intelecto, +16 Vida máxima, +20 Energia máxima."},
    "Mestre de Espadas":{stats:{"strength":2,"agility":2},hp:4,energy:4,passive:"Dedica anos ao domínio de diferentes estilos de espada.",desc:"Dedica anos ao domínio de diferentes estilos de espada. Bônus iniciais: +2 Força, +2 Agilidade, +4 Vida máxima, +4 Energia máxima."},
    "Mago Elemental":{stats:{"intellect":3,"perception":1},hp:0,energy:8,passive:"Estuda os elementos e aprende a combinar suas diferentes forças.",desc:"Estuda os elementos e aprende a combinar suas diferentes forças. Bônus iniciais: +3 Intelecto, +1 Percepção, +8 Energia máxima."},
    "Mago de Batalha":{stats:{"strength":1,"intellect":2,"vitality":1},hp:8,energy:12,passive:"Adapta seus conhecimentos arcanos às situações mais difíceis.",desc:"Adapta seus conhecimentos arcanos às situações mais difíceis. Bônus iniciais: +1 Força, +2 Intelecto, +1 Vitalidade, +8 Vida máxima, +12 Energia máxima."},
    "Mago do Gelo":{stats:{"intellect":3},hp:12,energy:18,passive:"Pesquisa os mistérios do frio e das forças que moldam o gelo.",desc:"Pesquisa os mistérios do frio e das forças que moldam o gelo. Bônus iniciais: +3 Intelecto, +12 Vida máxima, +18 Energia máxima."},
    "Mago das Chamas":{stats:{"intellect":3,"charisma":1},hp:16,energy:20,passive:"Estuda o fogo como força de transformação e energia.",desc:"Estuda o fogo como força de transformação e energia. Bônus iniciais: +3 Intelecto, +1 Carisma, +16 Vida máxima, +20 Energia máxima."},
    "Mago das Tempestades":{stats:{"intellect":2,"agility":1,"perception":1},hp:4,energy:4,passive:"Explora os ventos, os trovões e as mudanças do clima.",desc:"Explora os ventos, os trovões e as mudanças do clima. Bônus iniciais: +2 Intelecto, +1 Agilidade, +1 Percepção, +4 Vida máxima, +4 Energia máxima."},
    "Mago Espiritual":{stats:{"intellect":2,"perception":2},hp:0,energy:8,passive:"Estuda a ligação entre o mundo material e o mundo espiritual.",desc:"Estuda a ligação entre o mundo material e o mundo espiritual. Bônus iniciais: +2 Intelecto, +2 Percepção, +8 Energia máxima."},
    "Mago Temporal":{stats:{"intellect":3,"luck":1},hp:8,energy:12,passive:"Investiga a passagem do tempo e os efeitos que ela provoca.",desc:"Investiga a passagem do tempo e os efeitos que ela provoca. Bônus iniciais: +3 Intelecto, +1 Sorte, +8 Vida máxima, +12 Energia máxima."},
    "Mago de Sangue":{stats:{"intellect":2,"vitality":2},hp:12,energy:18,passive:"Pesquisa a relação entre energia vital e magia.",desc:"Pesquisa a relação entre energia vital e magia. Bônus iniciais: +2 Intelecto, +2 Vitalidade, +12 Vida máxima, +18 Energia máxima."},
    "Mago Ilusionista":{stats:{"intellect":2,"charisma":2},hp:16,energy:20,passive:"Cria ilusões e explora os limites da percepção.",desc:"Cria ilusões e explora os limites da percepção. Bônus iniciais: +2 Intelecto, +2 Carisma, +16 Vida máxima, +20 Energia máxima."},
    "Mago de Cristal":{stats:{"intellect":2,"vitality":1},hp:4,energy:4,passive:"Canaliza energia por meio de cristais e minerais.",desc:"Canaliza energia por meio de cristais e minerais. Bônus iniciais: +2 Intelecto, +1 Vitalidade, +4 Vida máxima, +4 Energia máxima."},
    "Arquimago":{stats:{"intellect":3,"perception":2},hp:0,energy:8,passive:"Reúne conhecimentos de diferentes escolas arcanas.",desc:"Reúne conhecimentos de diferentes escolas arcanas. Bônus iniciais: +3 Intelecto, +2 Percepção, +8 Energia máxima."},
    "Mago Selvagem":{stats:{"intellect":2,"luck":2},hp:8,energy:12,passive:"Tem uma ligação instintiva com a magia e os ciclos da natureza.",desc:"Tem uma ligação instintiva com a magia e os ciclos da natureza. Bônus iniciais: +2 Intelecto, +2 Sorte, +8 Vida máxima, +12 Energia máxima."},
    "Mago de Guerra":{stats:{"strength":1,"intellect":2,"vitality":1},hp:12,energy:18,passive:"Estuda formas de usar magia em situações de combate e proteção.",desc:"Estuda formas de usar magia em situações de combate e proteção. Bônus iniciais: +1 Força, +2 Intelecto, +1 Vitalidade, +12 Vida máxima, +18 Energia máxima."},
    "Feiticeiro das Fadas":{stats:{"intellect":2,"charisma":2},hp:16,energy:20,passive:"Tem afinidade com encantamentos e antigas tradições feéricas.",desc:"Tem afinidade com encantamentos e antigas tradições feéricas. Bônus iniciais: +2 Intelecto, +2 Carisma, +16 Vida máxima, +20 Energia máxima."},
    "Invocador de Espíritos":{stats:{"intellect":2,"perception":2},hp:4,energy:4,passive:"Procura estabelecer vínculos com espíritos e outras presenças.",desc:"Procura estabelecer vínculos com espíritos e outras presenças. Bônus iniciais: +2 Intelecto, +2 Percepção, +4 Vida máxima, +4 Energia máxima."},
    "Demonologista":{stats:{"intellect":2,"charisma":1,"perception":1},hp:0,energy:8,passive:"Pesquisa entidades demoníacas, seus pactos e formas de contenção.",desc:"Pesquisa entidades demoníacas, seus pactos e formas de contenção. Bônus iniciais: +2 Intelecto, +1 Carisma, +1 Percepção, +8 Energia máxima."},
    "Exorcista":{stats:{"intellect":2,"vitality":1,"charisma":1},hp:8,energy:12,passive:"Estuda rituais e tradições usados para afastar influências sobrenaturais.",desc:"Estuda rituais e tradições usados para afastar influências sobrenaturais. Bônus iniciais: +2 Intelecto, +1 Vitalidade, +1 Carisma, +8 Vida máxima, +12 Energia máxima."},
    "Xamã":{stats:{"intellect":1,"vitality":1,"perception":2},hp:12,energy:18,passive:"Busca orientação nos espíritos e no conhecimento ancestral.",desc:"Busca orientação nos espíritos e no conhecimento ancestral. Bônus iniciais: +1 Intelecto, +1 Vitalidade, +2 Percepção, +12 Vida máxima, +18 Energia máxima."},
    "Sacerdote":{stats:{"intellect":1,"vitality":2,"charisma":1},hp:16,energy:20,passive:"Segue uma tradição religiosa e oferece orientação à comunidade.",desc:"Segue uma tradição religiosa e oferece orientação à comunidade. Bônus iniciais: +1 Intelecto, +2 Vitalidade, +1 Carisma, +16 Vida máxima, +20 Energia máxima."},
    "Sacerdotisa Lunar":{stats:{"intellect":2,"charisma":1,"perception":1},hp:4,energy:4,passive:"Segue os ciclos da lua e os ritos ligados à noite.",desc:"Segue os ciclos da lua e os ritos ligados à noite. Bônus iniciais: +2 Intelecto, +1 Carisma, +1 Percepção, +4 Vida máxima, +4 Energia máxima."},
    "Ordem do Sol":{stats:{"vitality":2,"charisma":2},hp:0,energy:8,passive:"Protege tradições ligadas à luz, à disciplina e aos juramentos.",desc:"Protege tradições ligadas à luz, à disciplina e aos juramentos. Bônus iniciais: +2 Vitalidade, +2 Carisma, +8 Energia máxima."},
    "Oráculo das Sombras":{stats:{"intellect":2,"perception":2},hp:8,energy:12,passive:"Interpreta sinais ocultos e presságios difíceis de decifrar.",desc:"Interpreta sinais ocultos e presságios difíceis de decifrar. Bônus iniciais: +2 Intelecto, +2 Percepção, +8 Vida máxima, +12 Energia máxima."},
    "Assassino Arcano":{stats:{"agility":2,"intellect":2},hp:12,energy:18,passive:"Combina discrição com conhecimentos e recursos mágicos.",desc:"Combina discrição com conhecimentos e recursos mágicos. Bônus iniciais: +2 Agilidade, +2 Intelecto, +12 Vida máxima, +18 Energia máxima."},
    "Assassino Fantasma":{stats:{"agility":3,"perception":1},hp:16,energy:20,passive:"Prefere passar despercebido e sair de situações perigosas sem chamar atenção.",desc:"Prefere passar despercebido e sair de situações perigosas sem chamar atenção. Bônus iniciais: +3 Agilidade, +1 Percepção, +16 Vida máxima, +20 Energia máxima."},
    "Infiltrador":{stats:{"agility":2,"perception":2,"charisma":1},hp:4,energy:4,passive:"Observa o ambiente e procura caminhos discretos para avançar.",desc:"Observa o ambiente e procura caminhos discretos para avançar. Bônus iniciais: +2 Agilidade, +2 Percepção, +1 Carisma, +4 Vida máxima, +4 Energia máxima."},
    "Espião":{stats:{"agility":1,"charisma":2,"perception":2},hp:0,energy:8,passive:"Reúne informações e percebe quando uma história não se encaixa.",desc:"Reúne informações e percebe quando uma história não se encaixa. Bônus iniciais: +1 Agilidade, +2 Carisma, +2 Percepção, +8 Energia máxima."},
    "Batedor de Elite":{stats:{"agility":2,"perception":2,"vitality":1},hp:8,energy:12,passive:"Explora áreas à frente do grupo e identifica mudanças no terreno.",desc:"Explora áreas à frente do grupo e identifica mudanças no terreno. Bônus iniciais: +2 Agilidade, +2 Percepção, +1 Vitalidade, +8 Vida máxima, +12 Energia máxima."},
    "Rastreador":{stats:{"agility":1,"perception":3,"vitality":1},hp:12,energy:18,passive:"Reconhece rastros e tenta reconstruir os caminhos percorridos.",desc:"Reconhece rastros e tenta reconstruir os caminhos percorridos. Bônus iniciais: +1 Agilidade, +3 Percepção, +1 Vitalidade, +12 Vida máxima, +18 Energia máxima."},
    "Atirador de Elite":{stats:{"agility":2,"perception":3},hp:16,energy:20,passive:"Treina paciência e precisão para acertar alvos distantes.",desc:"Treina paciência e precisão para acertar alvos distantes. Bônus iniciais: +2 Agilidade, +3 Percepção, +16 Vida máxima, +20 Energia máxima."},
    "Patrulheiro":{stats:{"strength":1,"agility":2,"perception":2},hp:4,energy:4,passive:"Conhece as rotas e ajuda o grupo a atravessar regiões perigosas.",desc:"Conhece as rotas e ajuda o grupo a atravessar regiões perigosas. Bônus iniciais: +1 Força, +2 Agilidade, +2 Percepção, +4 Vida máxima, +4 Energia máxima."},
    "Domador":{stats:{"charisma":2,"perception":2,"vitality":1},hp:0,energy:8,passive:"Desenvolve vínculos com criaturas e aprende a conviver com elas.",desc:"Desenvolve vínculos com criaturas e aprende a conviver com elas. Bônus iniciais: +2 Carisma, +2 Percepção, +1 Vitalidade, +8 Energia máxima."},
    "Cavaleiro de Grifo":{stats:{"strength":1,"agility":2,"charisma":1},hp:8,energy:12,passive:"Viaja ao lado de um grifo e segue as tradições de sua montaria.",desc:"Viaja ao lado de um grifo e segue as tradições de sua montaria. Bônus iniciais: +1 Força, +2 Agilidade, +1 Carisma, +8 Vida máxima, +12 Energia máxima."},
    "Besta-Mestra":{stats:{"strength":2,"perception":2},hp:12,energy:18,passive:"Conhece bestas e outras criaturas que podem ser treinadas.",desc:"Conhece bestas e outras criaturas que podem ser treinadas. Bônus iniciais: +2 Força, +2 Percepção, +12 Vida máxima, +18 Energia máxima."},
    "Bardo Arcano":{stats:{"charisma":2,"intellect":2,"agility":1},hp:16,energy:20,passive:"Combina música, histórias e conhecimentos arcanos.",desc:"Combina música, histórias e conhecimentos arcanos. Bônus iniciais: +2 Carisma, +2 Intelecto, +1 Agilidade, +16 Vida máxima, +20 Energia máxima."},
    "Dançarino de Lâminas":{stats:{"agility":3,"charisma":1},hp:4,energy:4,passive:"Une movimento, ritmo e técnica em um estilo próprio.",desc:"Une movimento, ritmo e técnica em um estilo próprio. Bônus iniciais: +3 Agilidade, +1 Carisma, +4 Vida máxima, +4 Energia máxima."},
    "Alquimista de Campo":{stats:{"intellect":2,"perception":2,"vitality":1},hp:0,energy:8,passive:"Prepara misturas com os materiais encontrados durante a jornada.",desc:"Prepara misturas com os materiais encontrados durante a jornada. Bônus iniciais: +2 Intelecto, +2 Percepção, +1 Vitalidade, +8 Energia máxima."},
    "Ferreiro Arcano":{stats:{"strength":1,"intellect":2,"perception":1},hp:8,energy:12,passive:"Combina o trabalho com metais e o estudo de runas.",desc:"Combina o trabalho com metais e o estudo de runas. Bônus iniciais: +1 Força, +2 Intelecto, +1 Percepção, +8 Vida máxima, +12 Energia máxima."},
    "Engenhoqueiro":{stats:{"intellect":2,"perception":2,"luck":1},hp:12,energy:18,passive:"Cria ferramentas e dispositivos para resolver problemas.",desc:"Cria ferramentas e dispositivos para resolver problemas. Bônus iniciais: +2 Intelecto, +2 Percepção, +1 Sorte, +12 Vida máxima, +18 Energia máxima."},
    "Monge Elemental":{stats:{"agility":2,"vitality":1,"intellect":1},hp:16,energy:20,passive:"Combina disciplina, treinamento e afinidade com forças elementais.",desc:"Combina disciplina, treinamento e afinidade com forças elementais. Bônus iniciais: +2 Agilidade, +1 Vitalidade, +1 Intelecto, +16 Vida máxima, +20 Energia máxima."},
    "Punho de Ferro":{stats:{"strength":2,"vitality":2},hp:4,energy:4,passive:"Aperfeiçoa técnica, resistência e controle dos próprios movimentos.",desc:"Aperfeiçoa técnica, resistência e controle dos próprios movimentos. Bônus iniciais: +2 Força, +2 Vitalidade, +4 Vida máxima, +4 Energia máxima."},
    "Guardião Astral":{stats:{"intellect":2,"vitality":1,"perception":1},hp:8,energy:18,passive:"Une proteção e percepção por meio de tradições ligadas ao mundo astral.",desc:"Guardião Astral: combina proteção, percepção e magia defensiva."}
  };

  function emblemMarkup(name,kind){
    let hash=kind==="race"?2166136261:2246822519;
    for(let i=0;i<name.length;i++){hash^=name.charCodeAt(i);hash=Math.imul(hash,16777619);}
    const seed=hash>>>0,hue=seed%360,shape=seed%4;
    const glyphs=kind==="race"?["ᛟ","✦","♜","◈","ᚱ","☼","❖","⌘","⚝","⬡","ᛉ","✧"]:["⚔","⚒","♜","⌖","✥","☯","⚕","♛","⚜","➶","✧","⛨"];
    const glyph=glyphs[(seed>>>5)%glyphs.length],rot=(seed>>>9)%25-12;
    const paths=["M36 4 L64 15 L61 46 Q55 59 36 68 Q17 59 11 46 L8 15 Z","M36 4 L66 36 L36 68 L6 36 Z","M36 4 Q61 4 66 27 L61 50 L36 68 L11 50 L6 27 Q11 4 36 4 Z","M10 10 H62 V43 Q56 59 36 68 Q16 59 10 43 Z"];
    const inner=["M36 12 L56 20 L53 44 Q48 54 36 60 Q24 54 19 44 L16 20 Z","M36 13 L57 36 L36 59 L15 36 Z","M36 12 Q54 12 58 29 L54 47 L36 60 L18 47 L14 29 Q18 12 36 12 Z","M17 17 H55 V42 Q50 53 36 60 Q22 53 17 42 Z"];
    const label=kind==="race"?"Raça":"Classe";
    const safe=name.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
    return '<span class="identity-emblem" title="Emblema exclusivo de '+safe+'"><svg viewBox="0 0 72 72" role="img" aria-label="Emblema de '+label+' '+safe+'"><defs><linearGradient id="eg'+seed+'" x1="0" y1="0" x2="1" y2="1"><stop stop-color="hsl('+hue+' 72% 67%)"/><stop offset="1" stop-color="hsl('+((hue+48)%360)+' 62% 30%)"/></linearGradient></defs><path d="'+paths[shape]+'" fill="#09111e" stroke="hsl('+hue+' 72% 72%)" stroke-width="2.5"/><path d="'+inner[shape]+'" fill="url(#eg'+seed+')" stroke="#f3dfad" stroke-width="1.1"/><path d="M36 17 V55 M17 36 H55" stroke="#fff" stroke-opacity=".25" stroke-width="1"/><text x="36" y="44" text-anchor="middle" font-size="23" font-family="serif" fill="#fff8e8" transform="rotate('+rot+' 36 36)">'+glyph+'</text><circle cx="36" cy="8" r="2" fill="#f6dfa9"/><circle cx="36" cy="64" r="2" fill="#f6dfa9"/></svg><span><small>'+label+'</small><b>'+safe+'</b></span></span>';
  }
  window.ALTERION_EMBLEM_MARKUP = emblemMarkup;
  // Heranças raciais definidas por identidade e tradição, nunca por sorteio de atributos.
  // Atributos usam a escala-base do jogo (em torno de 5); bônus pequenos têm impacto real.
  const heritageProfiles=[
    {test:n=>n==="Humano",name:"Versatilidade humana",stats:{charisma:1,luck:1},hp:4,energy:4,lore:"Humanos vivem em muitos cantos de Alterion e aprendem a lidar com costumes diferentes. A capacidade de adaptação costuma ser sua maior força."},
    {test:n=>/^(Alto Elfo|Elfo|Elfa)/.test(n),name:"Herança élfica",stats:{agility:2,perception:1},hp:0,energy:8,lore:"Elfos costumam ter sentidos atentos e passos leves. Muitas linhagens mantêm tradições antigas ligadas ao estudo e à natureza."},
    {test:n=>/^Anão/.test(n),name:"Herança das montanhas",stats:{vitality:2,strength:1},hp:12,energy:0,lore:"Os anões construíram sua história entre montanhas, minas e oficinas. A familiaridade com pedra e metal acompanha a resistência de seu povo."},
    {test:n=>/^(Orc|Meio-orc|Oni|Bugbear|Hobgoblin)/.test(n),name:"Herança robusta",stats:{strength:2,vitality:1},hp:8,energy:0,lore:"Orcs e povos de linhagens próximas valorizam a força, a resistência e a capacidade de seguir em frente mesmo em ambientes difíceis."},
    {test:n=>/^(Halfling|Gnomo|Goblin|Kobold|Duende)/.test(n),name:"Herança ágil",stats:{agility:2,luck:1},hp:0,energy:4,lore:"Essas linhagens são conhecidas pela agilidade, pela criatividade e por encontrar soluções onde outros não veem uma saída."},
    {test:n=>/^(Draconato|Draconiano|Draconiana|Dragão)/.test(n),name:"Sangue dracônico",stats:{strength:1,intellect:1,vitality:1},hp:8,energy:8,lore:"As linhagens dracônicas carregam a força e a energia dos antigos dragões. A origem de cada linhagem influencia suas tradições e sua forma de manifestar esse poder."},
    {test:n=>/^(Tritão|Sereiano|Nereida|Ondina|Náyade|Coralino|Filho do Leviatã|Filha do Leviatã)/.test(n),name:"Herança das águas",stats:{vitality:2,perception:1},hp:4,energy:8,lore:"Os povos das águas aprenderam a viver em ambientes que mudam o tempo todo. Sua herança favorece adaptação e atenção ao que acontece ao redor."},
    {test:n=>/^(Gigante|Meio-gigante|Taurino|Minotauro)/.test(n),name:"Vigor colossal",stats:{strength:2,vitality:2},hp:16,energy:0,lore:"As linhagens colossais são conhecidas pelo porte e pelo vigor. Sua força permite enfrentar tarefas que exigem grande resistência."},
    {test:n=>/^(Centauro|Sátiro|Fauno|Firbolg|Silvano|Dríade|Ent|Espírito da Floresta|Guardião de Jade|Plantae)/.test(n),name:"Sintonia natural",stats:{vitality:1,perception:2},hp:8,energy:4,lore:"Povos ligados à natureza conhecem os ritmos das florestas e sabem reconhecer mudanças no ambiente. Sua herança favorece equilíbrio e resistência."},
    {test:n=>/^(Felino|Lupino|Raposino|Kitsune|Lobo|Tigre|Pantera|Feral|Licantropo)/.test(n),name:"Instinto predador",stats:{agility:2,perception:1},hp:0,energy:4,lore:"As linhagens animais trazem sentidos atentos e reflexos rápidos. Cada povo desenvolveu essas características à sua própria maneira."},
    {test:n=>/^(Harpia|Grifoide|Grifo|Tengu|Pégaso|Pégaso|Sílfide|Fada|Fada|Unicórnio)/.test(n),name:"Herança dos céus",stats:{agility:2,perception:1},hp:0,energy:8,lore:"Os povos dos céus e do mundo feérico são conhecidos pela leveza, pela percepção e pela ligação com forças sutis."},
    {test:n=>/^(Elemental de Fogo|Ígneo|Salamandra|Draconato Vulcânico)/.test(n),name:"Essência ígnea",stats:{strength:1,intellect:1},hp:4,energy:12,lore:"A essência do fogo está ligada à transformação e à energia. Quem carrega essa herança costuma ter facilidade para canalizar forças intensas."},
    {test:n=>/^(Elemental de Água|Elemental Marinho)/.test(n),name:"Essência fluida",stats:{vitality:1,perception:1},hp:4,energy:12,lore:"A essência da água representa adaptação e movimento constante. Essa herança favorece equilíbrio e atenção ao ambiente."},
    {test:n=>/^(Elemental de Terra|Elemental de Metal|Elemental de Madeira)/.test(n),name:"Essência terrena",stats:{vitality:2,strength:1},hp:12,energy:4,lore:"A essência da terra representa firmeza e estabilidade. Quem carrega essa linhagem costuma valorizar resistência e constância."},
    {test:n=>/^(Elemental de Ar|Sílfide)/.test(n),name:"Essência dos ventos",stats:{agility:2,perception:1},hp:0,energy:12,lore:"A essência do ar está ligada ao movimento e à liberdade. Essa herança favorece agilidade e percepção."},
    {test:n=>/^(Elemental de Gelo|Gélido|Lobo de Gelo|Draconiano Boreal)/.test(n),name:"Essência glacial",stats:{vitality:1,perception:1},hp:8,energy:8,lore:"A essência do gelo representa paciência e controle. Essa linhagem favorece resistência e atenção aos detalhes."},
    {test:n=>/^(Elemental de Raio|Filho da Tempestade|Orc Trovejante)/.test(n),name:"Essência tempestuosa",stats:{agility:1,strength:1},hp:0,energy:12,lore:"A essência da tempestade combina velocidade e força. Essa herança favorece movimentos rápidos e grande reserva de energia."},
    {test:n=>/^(Elemental de Luz|Celestial|Aasimar|Serafim|Anjo|Filho do Sol|Espírito da Aurora)/.test(n),name:"Herança luminosa",stats:{intellect:1,charisma:1},hp:4,energy:12,lore:"As linhagens luminosas valorizam clareza, disciplina e uma ligação natural com energias de origem celestial."},
    {test:n=>/^(Sombra|Abissal|Demônio|Tiefling|Nascido do Vazio|Pantera Umbral)/.test(n),name:"Herança umbral",stats:{intellect:1,agility:1},hp:4,energy:12,lore:"As linhagens umbrais carregam tradições ligadas ao mistério e a forças pouco conhecidas. Sua herança favorece adaptação e estudo."},
    {test:n=>/^(Espectral|Revenante|Espírito|Astral|Nascido das Estrelas|Viajante Estelar|Filho da Lua|Corvo do Presságio)/.test(n),name:"Herança espiritual",stats:{intellect:1,perception:1},hp:0,energy:16,lore:"Povos espirituais e astrais percebem sinais que passam despercebidos para a maioria. Sua herança favorece percepção e afinidade com energia."},
    {test:n=>/^(Autômato|Golem|Ciborgue|Homúnculo)/.test(n),name:"Estrutura aprimorada",stats:{vitality:2,intellect:1},hp:12,energy:4,lore:"Seres artificiais foram criados com diferentes propósitos. Sua estrutura resistente e seu funcionamento preciso favorecem durabilidade e raciocínio."},
    {test:n=>/^(Cristalino|Elemental de Cristal|Rúnico|Anão Rúnico|Anão das Runas)/.test(n),name:"Herança rúnica",stats:{intellect:1,perception:2},hp:4,energy:8,lore:"Linhagens cristalinas e rúnicas guardam tradições de estudo, memória e leitura de símbolos. Sua herança favorece precisão e percepção."},
    {test:n=>/^(Insetoide|Aracnídeo|Mantis|Formicário)/.test(n),name:"Instinto coletivo",stats:{agility:1,vitality:1,perception:1},hp:4,energy:4,lore:"Esses povos desenvolveram formas próprias de adaptação e cooperação. Sua herança favorece resistência e percepção de sinais sutis."},
    {test:n=>/^(Fúngico|Micélio)/.test(n),name:"Rede micelial",stats:{vitality:1,intellect:1,perception:1},hp:8,energy:4,lore:"As linhagens fúngicas valorizam a conexão e a persistência. Sua herança permite prosperar em ambientes onde outros povos teriam dificuldade."},
    {test:n=>n==="Descendente do Rei Demônio",name:"Sangue do Rei Demônio",stats:{strength:2,intellect:1,charisma:1},hp:8,energy:8,lore:"É uma linhagem rara, marcada por força e presença. Seu poder pode abrir caminhos, mas exige disciplina e responsabilidade."},
    {test:n=>/^Elemental/.test(n),name:"Essência elemental",stats:{intellect:1,vitality:1,perception:1},hp:4,energy:12,lore:"Elementais ligados a minerais e forças primordiais têm uma natureza estável e uma afinidade especial com energia e percepção."},
    {test:n=>/^(Vampírico|Vampiro Ancestral|Dhampir)/.test(n),name:"Sangue ancestral",stats:{agility:1,intellect:1,perception:1},hp:4,energy:8,lore:"As linhagens vampíricas são conhecidas pelos sentidos atentos, movimentos precisos e tradições que atravessam gerações."},
    {test:n=>/^(Fênix|Linhagem Fênix)/.test(n),name:"Renascimento ígneo",stats:{vitality:1,intellect:1,charisma:1},hp:8,energy:8,lore:"A fênix representa renovação e persistência. Sua linhagem valoriza equilíbrio, energia e a capacidade de recomeçar."}
  ];
  function heritageFor(name,code){
    const profile=heritageProfiles.find(p=>p.test(name))||{name:"Herança singular",stats:{perception:1,luck:1},hp:0,energy:4,lore:"Esta linhagem desenvolveu características próprias ao longo da história de Alterion. Sua herança favorece percepção e adaptação."};
    const stats={...profile.stats};
    const variant=name.match(/ de (Rubi|Safira|Esmeralda|Obsidiana|Ouro|Dourado|Crepúsculo|Boreal|Deserto|Marinho|Cinza|Cinzento)$/i);
    if(variant){
      const tone=variant[1].toLowerCase();
      const variantStat=["rubi","dourado","ouro"].includes(tone)?"strength":
        ["safira","boreal","marinho"].includes(tone)?"perception":
        ["esmeralda","deserto"].includes(tone)?"vitality":
        ["obsidiana","crepúsculo","cinza","cinzento"].includes(tone)?"intellect":null;
      if(variantStat&&(stats[variantStat]||0)<3){
        const total=Object.values(stats).reduce((sum,value)=>sum+value,0);
        if(total<4){
          stats[variantStat]=(stats[variantStat]||0)+1;
        }else{
          const donor=Object.keys(stats).filter(key=>key!==variantStat&&stats[key]>1).sort((a,b)=>stats[b]-stats[a])[0];
          if(donor){stats[donor]--;stats[variantStat]=(stats[variantStat]||0)+1;}
        }
      }
    }
    const bonusText=Object.entries(stats).map(([key,value])=>"+"+value+" "+statLabels[key]);
    if(profile.hp)bonusText.push("+"+profile.hp+" Vida máxima");
    if(profile.energy)bonusText.push("+"+profile.energy+" Energia máxima");
    return {name:profile.name,desc:bonusText.join(", ")+".",stats,hp:profile.hp,energy:profile.energy,passive:profile.lore};
  }
  const races=raceNames.map((name,i)=>({
    name,code:i+1,heritage:heritageFor(name,i+1),
    lore:heritageFor(name,i+1).passive
  }));
  window.MYTHOS_RACES=races;
  const raceSelect=document.getElementById("race");
  const search=document.getElementById("raceSearch");
  const raceInfo=document.getElementById("raceInfo");
  const roleSelect=document.getElementById("role");
  roleSelect.innerHTML=Object.keys(archetypes).map(name=>'<option value="'+name+'">'+name+'</option>').join("");
  const archetypeInfo=document.getElementById("archetypeInfo");
  const difficulty=document.getElementById("difficulty");
  const difficultyInfo=document.getElementById("difficultyInfo");
  const profiles={
    story:{name:"História",desc:"Inimigos mais fracos, necessidades mais lentas e foco na narrativa.",hp:.72,attack:.72,xp:1.2,gold:1.15},
    normal:{name:"Aventureiro",desc:"Desafio equilibrado, recomendado para a primeira jornada.",hp:1,attack:1,xp:1,gold:1},
    veteran:{name:"Veterano",desc:"Inimigos mais resistentes e agressivos, com recompensas maiores.",hp:1.2,attack:1.18,xp:1.1,gold:1.08},
    hard:{name:"Implacável",desc:"Combates perigosos, recursos mais importantes e recompensas elevadas.",hp:1.48,attack:1.38,xp:1.25,gold:1.18},
    nightmare:{name:"Pesadelo",desc:"Ameaças extremas, pouca margem para erro e grandes recompensas.",hp:1.9,attack:1.72,xp:1.5,gold:1.35}
  };
  function fillRaces(filter=""){
    const selected=raceSelect.value;
    const q=filter.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
    const matches=races.filter(r=>r.name.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().includes(q));
    raceSelect.innerHTML=matches.map(r=>'<option value="'+r.name.replace(/&/g,"&amp;").replace(/"/g,"&quot;")+'">'+r.name+'</option>').join("");
    if(matches.some(r=>r.name===selected))raceSelect.value=selected;
    updateRace();
  }
  function updateRace(){
    const r=races.find(x=>x.name===raceSelect.value)||races[0];
    raceInfo.innerHTML=emblemMarkup(r.name,"race")+"<br><b>"+r.heritage.name+"</b><br>"+r.heritage.desc+"<br><span class='muted'>"+r.lore+"</span>";
  }
  function updateArchetype(){
    const a=archetypes[roleSelect.value]||archetypes["Guardião"];
    archetypeInfo.innerHTML=emblemMarkup(roleSelect.value,"class")+"<br><b>"+roleSelect.value+"</b><br>"+a.desc+"<br><span class='muted'>Estilo: "+a.passive+"</span>";
  }
  function updateDifficulty(){
    const p=profiles[difficulty.value]||profiles.normal;
    difficultyInfo.innerHTML="<b>"+p.name+"</b><br>"+p.desc;
  }
  fillRaces();
  search.addEventListener("input",()=>fillRaces(search.value));
  raceSelect.addEventListener("change",updateRace);
  difficulty.addEventListener("change",updateDifficulty);
  roleSelect.addEventListener("change",updateArchetype);
  updateArchetype();
  updateDifficulty();
  const oldCreate=M.create,oldMigrate=M.migrate,oldLoad=M.load,oldBegin=M.beginCombat,oldCombat=M.combat,oldAct=M.act;
  function applyArchetype(s){
    const role=archetypes[s.player.role]||archetypes["Guardião"];
    s.player.role=archetypes[s.player.role]?s.player.role:"Guardião";
    if(!s.player.archetypeBonusesApplied){
      for(const [key,value] of Object.entries(role.stats))s.player.stats[key]=(s.player.stats[key]||5)+value;
      s.player.maxHp=(s.player.maxHp||100)+role.hp;
      s.player.hp=Math.min(s.player.maxHp,(s.player.hp||100)+role.hp);
      s.player.maxEnergy=(s.player.maxEnergy||100)+role.energy;
      s.player.energy=Math.min(s.player.maxEnergy,(s.player.energy||100)+role.energy);
      s.player.archetypeBonusesApplied=true;
    }
    s.player.archetypePassive=role.passive;
    return s;
  }
  function applyHeritage(s){
    const race=races.find(r=>r.name===s.player.race)||races[0];
    s.player.race=race.name;
    s.player.stats.luck??=5;
    if(!s.player.raceBonusesApplied){
      for(const [key,value] of Object.entries(race.heritage.stats))s.player.stats[key]=(s.player.stats[key]||5)+value;
      s.player.maxHp=(s.player.maxHp||100)+race.heritage.hp;
      s.player.hp=Math.min(s.player.maxHp,(s.player.hp||100)+race.heritage.hp);
      s.player.maxEnergy=(s.player.maxEnergy||100)+race.heritage.energy;
      s.player.energy=Math.min(s.player.maxEnergy,(s.player.energy||100)+race.heritage.energy);
      s.player.raceBonusesApplied=true;
    }
    s.player.racialCode=race.code;
    s.player.racialHeritage=race.heritage.name;
    s.player.racialDescription=race.heritage.desc;
    return s;
  }
  M.create=function(opts={}){const s=oldCreate({...opts,race:raceNames.includes(opts.race)?opts.race:"Humano"});return applyArchetype(applyHeritage(s));};
  M.migrate=function(s){return applyArchetype(applyHeritage(oldMigrate(s)));};
  M.load=function(raw){return applyArchetype(applyHeritage(oldLoad(raw)));};
  M.beginCombat=function(s,enemy){const result=oldBegin(s,enemy);if(s.combat){const p=profiles[s.difficulty]||profiles.normal,d= M.DATA.regions[s.player.region].danger;s.combat.maxHp=Math.max(1,Math.round((24+d*12)*p.hp));s.combat.hp=s.combat.maxHp;s.combat.attack=Math.max(1,Math.round((5+d*2)*p.attack));}return result;};
  M.combat=function(s,...args){const beforeGold=s.player.gold;const result=oldCombat(s,...args);const p=profiles[s.difficulty]||profiles.normal;if(result.startsWith("Vitória!")){const goldGain=s.player.gold-beforeGold;s.player.gold+=Math.max(0,Math.floor(goldGain*(p.gold-1)));s.player.xp+=Math.max(0,Math.floor(35*(p.xp-1)));while(s.player.xp>=s.player.next){s.player.xp-=s.player.next;s.player.level++;s.player.skillPoints=(s.player.skillPoints||0)+2;s.player.next=Math.floor(s.player.next*1.28);s.player.maxHp+=8;s.player.hp=s.player.maxHp;s.player.maxEnergy+=4;s.player.energy=s.player.maxEnergy;}}return result;};
  const archetypeOf=s=>archetypes[s.player.role]||archetypes["Guardião"];
  const baseExplore=M.explore,baseTravel=M.travel,baseRest=M.rest,baseTalk=M.talk,baseTrade=M.trade;
  M.explore=function(s,...args){
    const before=new Map(s.player.inventory.map(x=>[x.item,x.qty])),energy=s.player.energy;
    const result=baseExplore(s,...args),role=s.player.role;
    if(role==="Batedor"){const found=s.player.inventory.find(x=>x.qty>(before.get(x.item)||0));if(found)found.qty++;}
    if(role==="Druida"&&s.player.energy<energy)s.player.energy=Math.min(s.player.maxEnergy,s.player.energy+3);
    return result;
  };
  M.rest=function(s,...args){const before=s.player.hp,result=baseRest(s,...args);if(s.player.role==="Curandeiro")s.player.hp=Math.min(s.player.maxHp,s.player.hp+12);return result;};
  M.talk=function(s,...args){const result=baseTalk(s,...args);if(s.player.role==="Diplomata"&&!result.startsWith("Essa pessoa não está aqui.")){const npc=Object.values(s.world.npcs).find(n=>n.region===s.player.region&&n.memory?.length);if(npc)npc.trust++;}return result;};
  if(typeof baseTrade==="function")M.trade=function(s,side,item,qty=1){const before=s.player.gold,result=baseTrade(s,side,item,qty);if(s.player.role==="Diplomata"||s.player.role==="Artífice"){if(side==="buy"&&s.player.gold<before&&result.startsWith("Compra")){const spent=before-s.player.gold,rebate=Math.max(1,Math.floor(spent*.08));s.player.gold+=rebate;return result+" Especialidade: desconto de "+rebate+" ouro.";}if(side==="sell"&&s.player.gold>before&&result.startsWith("Venda")){s.player.gold+=Math.max(1,Math.floor((s.player.gold-before)*.08));}}return result;};
  const roleCombat=M.combat;
  M.combat=function(s,action="attack"){
    const role=s.player.role,stats=s.player.stats;
    const boost=role==="Espadachim"&&action==="attack"?Math.ceil(3/1.4):role==="Arcanista"&&action==="skill"?2:role==="Invocador"&&action==="skill"?3:role==="Caçador"&&M.DATA.regions[s.player.region].danger>=3?Math.ceil(3/1.4):0;
    const key=action==="skill"?"intellect":"strength",before=stats[key];
    if(boost)stats[key]+=boost;
    const hpBefore=s.player.hp,result=roleCombat(s,action);
    if(boost)stats[key]=before;
    if(role==="Guardião"&&s.player.hp<hpBefore)s.player.hp=Math.min(s.player.maxHp,s.player.hp+1);
    return boost&&result.startsWith("Você causou")?result+" O talento do seu arquétipo ajudou neste golpe.":result;
  };
  const priorClassCombat=M.combat;
  M.combat=function(s,action="attack"){
    if(s.player.role!=="Guardião Astral"||!s.combat)return priorClassCombat(s,action);
    const originalAttack=s.combat.attack;
    const discounted=action==="skill"&&s.player.energy>=12;
    if(discounted)s.player.energy+=3;
    if(action==="guard")s.combat.attack=Math.max(1,Math.floor(originalAttack*.75));
    let result;
    try{result=priorClassCombat(s,action);}
    finally{if(s.combat)s.combat.attack=originalAttack;}
    if(discounted&&result.startsWith("Você causou"))return result+" A Égide Astral reduziu o custo da técnica em 3 de energia.";
    if(action==="guard"&&result.includes("Você ergue a guarda"))return result+" A Égide Astral reforçou sua guarda.";
    return result;
  };
  const needCost={story:.65,normal:1,veteran:1.2,hard:1.4,nightmare:1.75};
  for(const method of ["explore","travel","rest","talk","combat"]){
    const original=M[method];
    M[method]=function(s,...args){
      const before=s.needs?{hunger:s.needs.hunger,thirst:s.needs.thirst}:null;
      const result=original(s,...args);
      if(before&&s.needs){const factor=needCost[s.difficulty]||1;s.needs.hunger=Math.max(0,Math.min(100,before.hunger-Math.round((before.hunger-s.needs.hunger)*factor)));s.needs.thirst=Math.max(0,Math.min(100,before.thirst-Math.round((before.thirst-s.needs.thirst)*factor)));}
      return result;
    };
  }
  // Do not run the legacy parser with a fake "status" command before the real intent.
  // Each resolved game action already triggers its own world-event hooks.
  const engine=window.MYTHOS_INTERACTION_ENGINE;
  M.act=function(s,input){
    const raw=String(input||"").trim();
    if(!raw)return "Escreva uma ação para continuar.";
    if(!engine||typeof engine.interpret!=="function")return oldAct(s,raw);
    try {
      // Ações reais (explorar, viajar, conversar, lutar etc.) acionam seus próprios eventos.
      // Consultas como status e inventário não avançam o contador de eventos.
      return engine.interpret(s,raw);
    } catch(error) {
      console.error("ALTERION interaction error:",error);
      return "A ação não pôde ser concluída. Tente reformular o comando ou use os atalhos do menu.";
    }
  };
  const previousCharacterRender=render;
  render=function(){
    previousCharacterRender();
    if(!state)return;
    const target=document.getElementById("attributes");
    if(!target)return;
    let card=document.getElementById("characterHeritage");
    if(!card){card=document.createElement("div");card.id="characterHeritage";card.className="origin-card";target.prepend(card);}
    const race=races.find(r=>r.name===state.player.race);
    const profile=profiles[state.difficulty]||profiles.normal;
    card.innerHTML="<b>Herança racial · "+(race?.heritage.name||"Desconhecida")+"</b><br>"+(race?.heritage.desc||state.player.racialDescription||"Sem descrição disponível.")+"<br><b>Dificuldade:</b> "+profile.name+"<br><b>Origem:</b> "+(state.origin?.realmType||"Ainda desconhecida");
  };
  window.MYTHOS_DIFFICULTIES=profiles;
  window.MYTHOS_ARCHETYPES=archetypes;
  window.MYTHOS_INTERACTION_ENGINE_FIX={version:"3.0",duplicateStatusPulseRemoved:true};
})();
