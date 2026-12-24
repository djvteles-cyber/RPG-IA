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
    "Guardião":{stats:{vitality:2,strength:1},hp:16,energy:0,passive:"Postura firme: recebe menos dano em combate.",desc:"Resistente e protetor. +2 Vitalidade, +1 Força e +16 Vida máxima."},
    "Espadachim":{stats:{strength:2,agility:1},hp:0,energy:0,passive:"Lâmina precisa: ataques básicos causam dano adicional.",desc:"Especialista em combate direto. +2 Força e +1 Agilidade."},
    "Arcanista":{stats:{intellect:2,perception:1},hp:0,energy:18,passive:"Foco arcano: técnicas custam menos energia.",desc:"Domina conhecimento e energia. +2 Intelecto, +1 Percepção e +18 Energia."},
    "Batedor":{stats:{agility:2,perception:1},hp:0,energy:8,passive:"Olho atento: encontra mais recursos ao explorar.",desc:"Rápido e observador. +2 Agilidade, +1 Percepção e +8 Energia."},
    "Curandeiro":{stats:{vitality:2,intellect:1},hp:12,energy:8,passive:"Repouso restaurador: descansar recupera mais vida.",desc:"Mantém o grupo de pé. +2 Vitalidade, +1 Intelecto, +12 Vida e +8 Energia."},
    "Invocador":{stats:{intellect:2,charisma:1},hp:0,energy:12,passive:"Vínculo espiritual: técnicas causam dano adicional.",desc:"Canaliza forças aliadas. +2 Intelecto, +1 Carisma e +12 Energia."},
    "Artífice":{stats:{perception:2,intellect:1},hp:0,energy:0,passive:"Negociante técnico: compra materiais por menos.",desc:"Cria e avalia recursos. +2 Percepção e +1 Intelecto."},
    "Druida":{stats:{vitality:1,intellect:1,perception:1},hp:8,energy:8,passive:"Sintonia natural: explorações recuperam um pouco de energia.",desc:"Equilibra natureza e conhecimento. +1 Vitalidade, +1 Intelecto, +1 Percepção, +8 Vida e +8 Energia."},
    "Diplomata":{stats:{charisma:2,intellect:1},hp:0,energy:0,passive:"Boa conversa: aumenta confiança de NPCs e melhora vendas.",desc:"Constrói alianças. +2 Carisma e +1 Intelecto."},
    "Caçador":{stats:{agility:1,strength:1,perception:1},hp:0,energy:8,passive:"Instinto predador: causa mais dano contra ameaças perigosas.",desc:"Rastreia e enfrenta ameaças. +1 Agilidade, +1 Força, +1 Percepção e +8 Energia."},
    "Cavaleiro":{stats:{strength:2,vitality:2,charisma:1},hp:20,energy:0,passive:"Juramento de aço: maior resistência e presença em combate.",desc:"Guerreiro montado ou a pé, treinado em armas e proteção. +2 Força, +2 Vitalidade, +1 Carisma e +20 Vida."},
    "Paladino":{stats:{vitality:2,charisma:2,intellect:1},hp:12,energy:10,passive:"Voto sagrado: combina defesa, cura e energia luminosa.",desc:"Defensor consagrado que protege aliados e enfrenta corrupção."},
    "Assassino":{stats:{agility:3,perception:2},hp:0,energy:4,passive:"Golpe calculado: vantagem narrativa ao agir com furtividade.",desc:"Especialista em infiltração, precisão e mobilidade."},
    "Ladino":{stats:{agility:2,charisma:1,perception:2},hp:0,energy:6,passive:"Mãos ligeiras: melhor desempenho em exploração e negociação.",desc:"Versátil, furtivo e habilidoso com fechaduras e armadilhas."},
    "Feiticeiro":{stats:{intellect:3,charisma:1},hp:0,energy:24,passive:"Sangue arcano: grande reserva de energia mágica.",desc:"Magia inata moldada por uma linhagem extraordinária."},
    "Necromante":{stats:{intellect:3,perception:1},hp:0,energy:22,passive:"Estudo do véu: domina magia espiritual e conhecimento proibido.",desc:"Pesquisa os limites entre vida, memória e espírito."},
    "Bruxo":{stats:{intellect:2,charisma:2},hp:0,energy:20,passive:"Pacto arcano: poder obtido por vínculos e escolhas.",desc:"Canaliza dons de entidades e pactos misteriosos."},
    "Monge":{stats:{agility:2,vitality:2,perception:1},hp:12,energy:8,passive:"Disciplina interior: equilíbrio entre resistência e velocidade.",desc:"Combatente disciplinado que aperfeiçoa corpo e mente."},
    "Berserker":{stats:{strength:3,vitality:1},hp:18,energy:0,passive:"Fúria controlada: prioriza força e resistência.",desc:"Guerreiro feroz que transforma pressão em poder."},
    "Samurai":{stats:{strength:2,agility:2,perception:1},hp:4,energy:4,passive:"Caminho da lâmina: precisão e disciplina marcial.",desc:"Espadachim de código próprio e técnica refinada."},
    "Arqueiro":{stats:{agility:2,perception:3},hp:0,energy:4,passive:"Mira paciente: percepção elevada para ameaças distantes.",desc:"Especialista em ataques à distância e rastreamento."},
    "Templário":{stats:{vitality:3,strength:1,charisma:1},hp:18,energy:4,passive:"Muralha juramentada: defesa e liderança.",desc:"Protetor de ordens antigas e guardião de relíquias."},
    "Runomante":{stats:{intellect:2,perception:2},hp:0,energy:18,passive:"Inscrição rúnica: conhecimento para magia e fabricação.",desc:"Grava símbolos que canalizam forças elementais."},
    "Espadachim Arcano":{stats:{strength:1,agility:1,intellect:2},hp:0,energy:16,passive:"Lâmina encantada: une técnica física e magia.",desc:"Combina esgrima e feitiços em um único estilo."},
    "Caçador de Monstros":{stats:{strength:1,agility:2,perception:2},hp:6,energy:8,passive:"Preparação de campo: conhece fraquezas e rastros.",desc:"Estuda criaturas e adapta seu estilo a cada ameaça."},
    "Bardo":{stats:{charisma:3,intellect:1,agility:1},hp:0,energy:12,passive:"Inspiração: influência social e expressão.",desc:"Artista viajante que inspira, negocia e confunde."},
    "Alquimista":{stats:{intellect:2,perception:2,vitality:1},hp:4,energy:8,passive:"Mistura precisa: conhecimento de reagentes e preparo.",desc:"Pesquisa poções, compostos e transmutação."},
    "Ilusionista":{stats:{intellect:2,charisma:2,perception:1},hp:0,energy:18,passive:"Véu ilusório: criatividade e manipulação de percepções.",desc:"Especialista em ilusões, disfarces e truques arcanos."},
    "Oráculo":{stats:{intellect:2,perception:2,charisma:1},hp:0,energy:16,passive:"Vislumbre: interpreta sinais e presságios.",desc:"Lê padrões, presságios e possibilidades do mundo."},
    "Cavaleiro Rúnico":{stats:{"strength":2,"vitality":1},hp:0,energy:8,passive:"Técnica Cavaleiro Rúnico: melhora ações relacionadas à sua especialidade.",desc:"Cavaleiro Rúnico: especialização em combate, exploração e decisões narrativas."},
    "Cavaleiro Dracônico":{stats:{"agility":2,"perception":1},hp:8,energy:12,passive:"Técnica Cavaleiro Dracônico: melhora ações relacionadas à sua especialidade.",desc:"Cavaleiro Dracônico: especialização em combate, exploração e decisões narrativas."},
    "Cavaleiro Negro":{stats:{"intellect":2,"perception":1},hp:12,energy:18,passive:"Técnica Cavaleiro Negro: melhora ações relacionadas à sua especialidade.",desc:"Cavaleiro Negro: especialização em combate, exploração e decisões narrativas."},
    "Cavaleiro Sagrado":{stats:{"vitality":2,"charisma":1},hp:16,energy:20,passive:"Técnica Cavaleiro Sagrado: melhora ações relacionadas à sua especialidade.",desc:"Cavaleiro Sagrado: especialização em combate, exploração e decisões narrativas."},
    "Cavaleiro Arcano":{stats:{"strength":1,"intellect":2},hp:4,energy:4,passive:"Técnica Cavaleiro Arcano: melhora ações relacionadas à sua especialidade.",desc:"Cavaleiro Arcano: especialização em combate, exploração e decisões narrativas."},
    "Lanceiro":{stats:{"strength":2,"perception":1},hp:0,energy:8,passive:"Técnica Lanceiro: melhora ações relacionadas à sua especialidade.",desc:"Lanceiro: especialização em combate, exploração e decisões narrativas."},
    "Gladiador":{stats:{"strength":2,"charisma":1},hp:8,energy:12,passive:"Técnica Gladiador: melhora ações relacionadas à sua especialidade.",desc:"Gladiador: especialização em combate, exploração e decisões narrativas."},
    "Duelista":{stats:{"agility":2,"perception":2},hp:12,energy:18,passive:"Técnica Duelista: melhora ações relacionadas à sua especialidade.",desc:"Duelista: especialização em combate, exploração e decisões narrativas."},
    "Espadachim das Sombras":{stats:{"agility":2,"intellect":1},hp:16,energy:20,passive:"Técnica Espadachim das Sombras: melhora ações relacionadas à sua especialidade.",desc:"Espadachim das Sombras: especialização em combate, exploração e decisões narrativas."},
    "Mestre de Espadas":{stats:{"strength":2,"agility":2},hp:4,energy:4,passive:"Técnica Mestre de Espadas: melhora ações relacionadas à sua especialidade.",desc:"Mestre de Espadas: especialização em combate, exploração e decisões narrativas."},
    "Mago Elemental":{stats:{"intellect":3,"perception":1},hp:0,energy:8,passive:"Técnica Mago Elemental: melhora ações relacionadas à sua especialidade.",desc:"Mago Elemental: especialização em combate, exploração e decisões narrativas."},
    "Mago de Batalha":{stats:{"strength":1,"intellect":2,"vitality":1},hp:8,energy:12,passive:"Técnica Mago de Batalha: melhora ações relacionadas à sua especialidade.",desc:"Mago de Batalha: especialização em combate, exploração e decisões narrativas."},
    "Mago do Gelo":{stats:{"intellect":3},hp:12,energy:18,passive:"Técnica Mago do Gelo: melhora ações relacionadas à sua especialidade.",desc:"Mago do Gelo: especialização em combate, exploração e decisões narrativas."},
    "Mago das Chamas":{stats:{"intellect":3,"charisma":1},hp:16,energy:20,passive:"Técnica Mago das Chamas: melhora ações relacionadas à sua especialidade.",desc:"Mago das Chamas: especialização em combate, exploração e decisões narrativas."},
    "Mago das Tempestades":{stats:{"intellect":2,"agility":1,"perception":1},hp:4,energy:4,passive:"Técnica Mago das Tempestades: melhora ações relacionadas à sua especialidade.",desc:"Mago das Tempestades: especialização em combate, exploração e decisões narrativas."},
    "Mago Espiritual":{stats:{"intellect":2,"perception":2},hp:0,energy:8,passive:"Técnica Mago Espiritual: melhora ações relacionadas à sua especialidade.",desc:"Mago Espiritual: especialização em combate, exploração e decisões narrativas."},
    "Mago Temporal":{stats:{"intellect":3,"luck":1},hp:8,energy:12,passive:"Técnica Mago Temporal: melhora ações relacionadas à sua especialidade.",desc:"Mago Temporal: especialização em combate, exploração e decisões narrativas."},
    "Mago de Sangue":{stats:{"intellect":2,"vitality":2},hp:12,energy:18,passive:"Técnica Mago de Sangue: melhora ações relacionadas à sua especialidade.",desc:"Mago de Sangue: especialização em combate, exploração e decisões narrativas."},
    "Mago Ilusionista":{stats:{"intellect":2,"charisma":2},hp:16,energy:20,passive:"Técnica Mago Ilusionista: melhora ações relacionadas à sua especialidade.",desc:"Mago Ilusionista: especialização em combate, exploração e decisões narrativas."},
    "Mago de Cristal":{stats:{"intellect":2,"vitality":1},hp:4,energy:4,passive:"Técnica Mago de Cristal: melhora ações relacionadas à sua especialidade.",desc:"Mago de Cristal: especialização em combate, exploração e decisões narrativas."},
    "Arquimago":{stats:{"intellect":3,"perception":2},hp:0,energy:8,passive:"Técnica Arquimago: melhora ações relacionadas à sua especialidade.",desc:"Arquimago: especialização em combate, exploração e decisões narrativas."},
    "Mago Selvagem":{stats:{"intellect":2,"luck":2},hp:8,energy:12,passive:"Técnica Mago Selvagem: melhora ações relacionadas à sua especialidade.",desc:"Mago Selvagem: especialização em combate, exploração e decisões narrativas."},
    "Mago de Guerra":{stats:{"strength":1,"intellect":2,"vitality":1},hp:12,energy:18,passive:"Técnica Mago de Guerra: melhora ações relacionadas à sua especialidade.",desc:"Mago de Guerra: especialização em combate, exploração e decisões narrativas."},
    "Feiticeiro das Fadas":{stats:{"intellect":2,"charisma":2},hp:16,energy:20,passive:"Técnica Feiticeiro das Fadas: melhora ações relacionadas à sua especialidade.",desc:"Feiticeiro das Fadas: especialização em combate, exploração e decisões narrativas."},
    "Invocador de Espíritos":{stats:{"intellect":2,"perception":2},hp:4,energy:4,passive:"Técnica Invocador de Espíritos: melhora ações relacionadas à sua especialidade.",desc:"Invocador de Espíritos: especialização em combate, exploração e decisões narrativas."},
    "Demonologista":{stats:{"intellect":2,"charisma":1,"perception":1},hp:0,energy:8,passive:"Técnica Demonologista: melhora ações relacionadas à sua especialidade.",desc:"Demonologista: especialização em combate, exploração e decisões narrativas."},
    "Exorcista":{stats:{"intellect":2,"vitality":1,"charisma":1},hp:8,energy:12,passive:"Técnica Exorcista: melhora ações relacionadas à sua especialidade.",desc:"Exorcista: especialização em combate, exploração e decisões narrativas."},
    "Xamã":{stats:{"intellect":1,"vitality":1,"perception":2},hp:12,energy:18,passive:"Técnica Xamã: melhora ações relacionadas à sua especialidade.",desc:"Xamã: especialização em combate, exploração e decisões narrativas."},
    "Sacerdote":{stats:{"intellect":1,"vitality":2,"charisma":1},hp:16,energy:20,passive:"Técnica Sacerdote: melhora ações relacionadas à sua especialidade.",desc:"Sacerdote: especialização em combate, exploração e decisões narrativas."},
    "Sacerdotisa Lunar":{stats:{"intellect":2,"charisma":1,"perception":1},hp:4,energy:4,passive:"Técnica Sacerdotisa Lunar: melhora ações relacionadas à sua especialidade.",desc:"Sacerdotisa Lunar: especialização em combate, exploração e decisões narrativas."},
    "Ordem do Sol":{stats:{"vitality":2,"charisma":2},hp:0,energy:8,passive:"Técnica Ordem do Sol: melhora ações relacionadas à sua especialidade.",desc:"Ordem do Sol: especialização em combate, exploração e decisões narrativas."},
    "Oráculo das Sombras":{stats:{"intellect":2,"perception":2},hp:8,energy:12,passive:"Técnica Oráculo das Sombras: melhora ações relacionadas à sua especialidade.",desc:"Oráculo das Sombras: especialização em combate, exploração e decisões narrativas."},
    "Assassino Arcano":{stats:{"agility":2,"intellect":2},hp:12,energy:18,passive:"Técnica Assassino Arcano: melhora ações relacionadas à sua especialidade.",desc:"Assassino Arcano: especialização em combate, exploração e decisões narrativas."},
    "Assassino Fantasma":{stats:{"agility":3,"perception":1},hp:16,energy:20,passive:"Técnica Assassino Fantasma: melhora ações relacionadas à sua especialidade.",desc:"Assassino Fantasma: especialização em combate, exploração e decisões narrativas."},
    "Infiltrador":{stats:{"agility":2,"perception":2,"charisma":1},hp:4,energy:4,passive:"Técnica Infiltrador: melhora ações relacionadas à sua especialidade.",desc:"Infiltrador: especialização em combate, exploração e decisões narrativas."},
    "Espião":{stats:{"agility":1,"charisma":2,"perception":2},hp:0,energy:8,passive:"Técnica Espião: melhora ações relacionadas à sua especialidade.",desc:"Espião: especialização em combate, exploração e decisões narrativas."},
    "Batedor de Elite":{stats:{"agility":2,"perception":2,"vitality":1},hp:8,energy:12,passive:"Técnica Batedor de Elite: melhora ações relacionadas à sua especialidade.",desc:"Batedor de Elite: especialização em combate, exploração e decisões narrativas."},
    "Rastreador":{stats:{"agility":1,"perception":3,"vitality":1},hp:12,energy:18,passive:"Técnica Rastreador: melhora ações relacionadas à sua especialidade.",desc:"Rastreador: especialização em combate, exploração e decisões narrativas."},
    "Atirador de Elite":{stats:{"agility":2,"perception":3},hp:16,energy:20,passive:"Técnica Atirador de Elite: melhora ações relacionadas à sua especialidade.",desc:"Atirador de Elite: especialização em combate, exploração e decisões narrativas."},
    "Patrulheiro":{stats:{"strength":1,"agility":2,"perception":2},hp:4,energy:4,passive:"Técnica Patrulheiro: melhora ações relacionadas à sua especialidade.",desc:"Patrulheiro: especialização em combate, exploração e decisões narrativas."},
    "Domador":{stats:{"charisma":2,"perception":2,"vitality":1},hp:0,energy:8,passive:"Técnica Domador: melhora ações relacionadas à sua especialidade.",desc:"Domador: especialização em combate, exploração e decisões narrativas."},
    "Cavaleiro de Grifo":{stats:{"strength":1,"agility":2,"charisma":1},hp:8,energy:12,passive:"Técnica Cavaleiro de Grifo: melhora ações relacionadas à sua especialidade.",desc:"Cavaleiro de Grifo: especialização em combate, exploração e decisões narrativas."},
    "Besta-Mestra":{stats:{"strength":2,"perception":2},hp:12,energy:18,passive:"Técnica Besta-Mestra: melhora ações relacionadas à sua especialidade.",desc:"Besta-Mestra: especialização em combate, exploração e decisões narrativas."},
    "Bardo Arcano":{stats:{"charisma":2,"intellect":2,"agility":1},hp:16,energy:20,passive:"Técnica Bardo Arcano: melhora ações relacionadas à sua especialidade.",desc:"Bardo Arcano: especialização em combate, exploração e decisões narrativas."},
    "Dançarino de Lâminas":{stats:{"agility":3,"charisma":1},hp:4,energy:4,passive:"Técnica Dançarino de Lâminas: melhora ações relacionadas à sua especialidade.",desc:"Dançarino de Lâminas: especialização em combate, exploração e decisões narrativas."},
    "Alquimista de Campo":{stats:{"intellect":2,"perception":2,"vitality":1},hp:0,energy:8,passive:"Técnica Alquimista de Campo: melhora ações relacionadas à sua especialidade.",desc:"Alquimista de Campo: especialização em combate, exploração e decisões narrativas."},
    "Ferreiro Arcano":{stats:{"strength":1,"intellect":2,"perception":1},hp:8,energy:12,passive:"Técnica Ferreiro Arcano: melhora ações relacionadas à sua especialidade.",desc:"Ferreiro Arcano: especialização em combate, exploração e decisões narrativas."},
    "Engenhoqueiro":{stats:{"intellect":2,"perception":2,"luck":1},hp:12,energy:18,passive:"Técnica Engenhoqueiro: melhora ações relacionadas à sua especialidade.",desc:"Engenhoqueiro: especialização em combate, exploração e decisões narrativas."},
    "Monge Elemental":{stats:{"agility":2,"vitality":1,"intellect":1},hp:16,energy:20,passive:"Técnica Monge Elemental: melhora ações relacionadas à sua especialidade.",desc:"Monge Elemental: especialização em combate, exploração e decisões narrativas."},
    "Punho de Ferro":{stats:{"strength":2,"vitality":2},hp:4,energy:4,passive:"Técnica Punho de Ferro: melhora ações relacionadas à sua especialidade.",desc:"Punho de Ferro: especialização em combate, exploração e decisões narrativas."},
    "Guardião Astral":{stats:{"intellect":2,"vitality":1,"perception":1},hp:8,energy:18,passive:"Égide astral: reduz o custo de técnicas defensivas e amplia a proteção.",desc:"Guardião Astral: combina proteção, percepção e magia defensiva."}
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
    {test:n=>n==="Humano",name:"Versatilidade humana",stats:{charisma:1,luck:1},hp:4,energy:4,lore:"Humanos aprendem a se adaptar a ambientes e povos diferentes. Sua maior vantagem é a versatilidade, não uma especialização extrema."},
    {test:n=>/^(Alto Elfo|Elfo|Elfa)/.test(n),name:"Herança élfica",stats:{agility:2,perception:1},hp:0,energy:8,lore:"Os elfos são associados a sentidos aguçados, movimentos leves e uma longa tradição de estudo e ligação com a natureza. As linhagens élficas preservam essas qualidades de formas diferentes."},
    {test:n=>/^Anão/.test(n),name:"Herança das montanhas",stats:{vitality:2,strength:1},hp:12,energy:0,lore:"Povos anões são conhecidos pelo trabalho com pedra e metal, pela resistência e pelo domínio da forja. Sua constituição favorece jornadas longas e tarefas exigentes."},
    {test:n=>/^(Orc|Meio-orc|Oni|Bugbear|Hobgoblin)/.test(n),name:"Herança robusta",stats:{strength:2,vitality:1},hp:8,energy:0,lore:"Esses povos costumam ser retratados como fisicamente robustos e preparados para ambientes difíceis. Sua herança favorece força e resistência."},
    {test:n=>/^(Halfling|Gnomo|Goblin|Kobold|Duende)/.test(n),name:"Herança ágil",stats:{agility:2,luck:1},hp:0,energy:4,lore:"Povos pequenos ou de vida subterrânea são frequentemente associados à agilidade, engenhosidade e capacidade de encontrar saídas improváveis."},
    {test:n=>/^(Draconato|Draconiano|Draconiana|Dragão)/.test(n),name:"Sangue dracônico",stats:{strength:1,intellect:1,vitality:1},hp:8,energy:8,lore:"As linhagens dracônicas combinam vigor físico com uma afinidade natural por forças extraordinárias. A cor ou origem da linhagem muda sua tradição, não apaga essa base."},
    {test:n=>/^(Tritão|Sereiano|Nereida|Ondina|Náyade|Coralino|Filho do Leviatã|Filha do Leviatã)/.test(n),name:"Herança das águas",stats:{vitality:2,perception:1},hp:4,energy:8,lore:"Povos ligados ao mar e às águas são associados à adaptação, à percepção do ambiente e à resistência em condições instáveis."},
    {test:n=>/^(Gigante|Meio-gigante|Taurino|Minotauro)/.test(n),name:"Vigor colossal",stats:{strength:2,vitality:2},hp:16,energy:0,lore:"Linhagens colossais são lembradas pelo porte e pela força física. Sua vantagem está no vigor e na capacidade de suportar esforço."},
    {test:n=>/^(Centauro|Sátiro|Fauno|Firbolg|Silvano|Dríade|Ent|Espírito da Floresta|Guardião de Jade|Plantae)/.test(n),name:"Sintonia natural",stats:{vitality:1,perception:2},hp:8,energy:4,lore:"Povos ligados às florestas e aos ciclos naturais são associados à percepção do ambiente, ao equilíbrio e à resistência em regiões selvagens."},
    {test:n=>/^(Felino|Lupino|Raposino|Kitsune|Lobo|Tigre|Pantera|Feral|Licantropo)/.test(n),name:"Instinto predador",stats:{agility:2,perception:1},hp:0,energy:4,lore:"Linhagens animais são definidas por reflexos, sentidos e instintos apurados. Cada povo manifesta essas características à sua maneira."},
    {test:n=>/^(Harpia|Grifoide|Grifo|Tengu|Pégaso|Pégaso|Sílfide|Fada|Fada|Unicórnio)/.test(n),name:"Herança dos céus",stats:{agility:2,perception:1},hp:0,energy:8,lore:"Povos associados aos céus e ao mundo feérico são retratados com leveza, percepção e afinidade com forças sutis."},
    {test:n=>/^(Elemental de Fogo|Ígneo|Salamandra|Draconato Vulcânico)/.test(n),name:"Essência ígnea",stats:{strength:1,intellect:1},hp:4,energy:12,lore:"A essência do fogo representa impulso, transformação e energia concentrada. Essa linhagem favorece poder e canalização."},
    {test:n=>/^(Elemental de Água|Elemental Marinho)/.test(n),name:"Essência fluida",stats:{vitality:1,perception:1},hp:4,energy:12,lore:"A essência da água representa adaptação e continuidade. Essa linhagem favorece percepção e equilíbrio."},
    {test:n=>/^(Elemental de Terra|Elemental de Metal|Elemental de Madeira)/.test(n),name:"Essência terrena",stats:{vitality:2,strength:1},hp:12,energy:4,lore:"A essência da terra representa firmeza e estabilidade. Essa linhagem favorece resistência e força constante."},
    {test:n=>/^(Elemental de Ar|Sílfide)/.test(n),name:"Essência dos ventos",stats:{agility:2,perception:1},hp:0,energy:12,lore:"A essência do ar representa movimento e liberdade. Essa linhagem favorece agilidade e percepção."},
    {test:n=>/^(Elemental de Gelo|Gélido|Lobo de Gelo|Draconiano Boreal)/.test(n),name:"Essência glacial",stats:{vitality:1,perception:1},hp:8,energy:8,lore:"A essência do gelo representa paciência e controle. Essa linhagem favorece resistência e leitura cuidadosa do ambiente."},
    {test:n=>/^(Elemental de Raio|Filho da Tempestade|Orc Trovejante)/.test(n),name:"Essência tempestuosa",stats:{agility:1,strength:1},hp:0,energy:12,lore:"A essência da tempestade representa velocidade e força repentina. Essa linhagem favorece ação rápida e energia."},
    {test:n=>/^(Elemental de Luz|Celestial|Aasimar|Serafim|Anjo|Filho do Sol|Espírito da Aurora)/.test(n),name:"Herança luminosa",stats:{intellect:1,charisma:1},hp:4,energy:12,lore:"Linhagens luminosas são associadas à clareza, à disciplina e à afinidade com energias elevadas."},
    {test:n=>/^(Sombra|Abissal|Demônio|Tiefling|Nascido do Vazio|Pantera Umbral)/.test(n),name:"Herança umbral",stats:{intellect:1,agility:1},hp:4,energy:12,lore:"Linhagens sombrias são associadas ao mistério, à adaptação e ao domínio de energias difíceis de compreender."},
    {test:n=>/^(Espectral|Revenante|Espírito|Astral|Nascido das Estrelas|Viajante Estelar|Filho da Lua|Corvo do Presságio)/.test(n),name:"Herança espiritual",stats:{intellect:1,perception:1},hp:0,energy:16,lore:"Povos espirituais e astrais são ligados à percepção de forças invisíveis e ao domínio de energia."},
    {test:n=>/^(Autômato|Golem|Ciborgue|Homúnculo)/.test(n),name:"Estrutura aprimorada",stats:{vitality:2,intellect:1},hp:12,energy:4,lore:"Seres artificiais ou construídos combinam estrutura resistente e funcionamento preciso. Sua herança favorece durabilidade e raciocínio."},
    {test:n=>/^(Cristalino|Elemental de Cristal|Rúnico|Anão Rúnico|Anão das Runas)/.test(n),name:"Herança rúnica",stats:{intellect:1,perception:2},hp:4,energy:8,lore:"Linhagens cristalinas e rúnicas são associadas à precisão, à memória e ao estudo de padrões e símbolos."},
    {test:n=>/^(Insetoide|Aracnídeo|Mantis|Formicário)/.test(n),name:"Instinto coletivo",stats:{agility:1,vitality:1,perception:1},hp:4,energy:4,lore:"Povos inspirados em insetos são associados à adaptação, à resistência e à percepção de sinais sutis."},
    {test:n=>/^(Fúngico|Micélio)/.test(n),name:"Rede micelial",stats:{vitality:1,intellect:1,perception:1},hp:8,energy:4,lore:"Linhagens fúngicas representam conexão, persistência e adaptação a ambientes pouco acolhedores."},
    {test:n=>n==="Descendente do Rei Demônio",name:"Sangue do Rei Demônio",stats:{strength:2,intellect:1,charisma:1},hp:8,energy:8,lore:"Uma linhagem rara, marcada por grande força e uma presença difícil de ignorar. Seu poder exige disciplina para não se tornar um peso."},
    {test:n=>/^Elemental/.test(n),name:"Essência elemental",stats:{intellect:1,vitality:1,perception:1},hp:4,energy:12,lore:"Elementais ligados a minerais e forças primordiais manifestam uma natureza estável, com afinidade por energia e percepção do ambiente."},
    {test:n=>/^(Vampírico|Vampiro Ancestral|Dhampir)/.test(n),name:"Sangue ancestral",stats:{agility:1,intellect:1,perception:1},hp:4,energy:8,lore:"Linhagens vampíricas são retratadas com sentidos aguçados, movimentos precisos e conhecimento acumulado ao longo de gerações."},
    {test:n=>/^(Fênix|Linhagem Fênix)/.test(n),name:"Renascimento ígneo",stats:{vitality:1,intellect:1,charisma:1},hp:8,energy:8,lore:"A fênix simboliza renovação e persistência. Sua linhagem favorece equilíbrio, energia e capacidade de se reerguer."}
  ];
  function heritageFor(name,code){
    const profile=heritageProfiles.find(p=>p.test(name))||{name:"Herança singular",stats:{perception:1,luck:1},hp:0,energy:4,lore:"Esta linhagem desenvolveu características próprias ao longo da história de Alterion. Sua herança favorece percepção e adaptação."};
    const stats={...profile.stats};
    const variant=name.match(/ de (Rubi|Safira|Esmeralda|Obsidiana|Ouro|Dourado|Crepúsculo|Boreal|Deserto|Marinho|Cinza|Cinzento)$/i);
    if(variant){
      const tone=variant[1].toLowerCase();
      if(["rubi","dourado","ouro"].includes(tone)){stats.strength=(stats.strength||0)+1;}
      else if(["safira","boreal","marinho"].includes(tone)){stats.perception=(stats.perception||0)+1;}
      else if(["esmeralda","deserto"].includes(tone)){stats.vitality=(stats.vitality||0)+1;}
      else if(["obsidiana","crepúsculo","cinza","cinzento"].includes(tone)){stats.intellect=(stats.intellect||0)+1;}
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
    archetypeInfo.innerHTML=emblemMarkup(roleSelect.value,"class")+"<br><b>"+roleSelect.value+"</b><br>"+a.desc+"<br><span class='muted'>Passiva: "+a.passive+"</span>";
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
    const boost=role==="Espadachim"&&action==="attack"?Math.ceil(3/1.4):role==="Arcanista"&&action==="skill"?2:role==="Invocador"&&action==="skill"?3:role==="Caçador"&&DATA.regions[s.player.region].danger>=3?Math.ceil(3/1.4):0;
    const key=action==="skill"?"intellect":"strength",before=stats[key];
    if(boost)stats[key]+=boost;
    const hpBefore=s.player.hp,result=roleCombat(s,action);
    if(boost)stats[key]=before;
    if(role==="Guardião"&&s.player.hp<hpBefore)s.player.hp=Math.min(s.player.maxHp,s.player.hp+1);
    return boost&&result.startsWith("Você causou")?result+" Passiva do arquétipo ativada.":result;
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
    if(discounted&&result.startsWith("Você causou"))return result+" Égide astral: custo reduzido em 3 de energia.";
    if(action==="guard"&&result.includes("Você ergue a guarda"))return result+" Égide astral: proteção reforçada.";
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
