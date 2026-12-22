# ALTERION — O MUNDO DESTRUÍDO

**Versão do jogo: 1.5.0 · Campanha: 2.0.0**

RPG de fantasia medieval para navegador.

- [Campanha principal: A Última Memória](ALTERION-CAMPANHA.md)
- Motor de campanha com 1.000 missões e ramificações locais: `alterion-campaign.mjs`
- Cada missão possui 3 escolhas iniciais; cada uma abre 3 novas opções, totalizando 9 desfechos exclusivos por missão (9.000 na campanha).
- Salvamentos usam sementes próprias para variar prólogo e ordem de investigações.

A campanha é conteúdo local; não exige narrador de IA ou API paga.


## Exploração opcional e equipamentos

- Aba **Exploração** independente da campanha principal.
- Catálogo com **650 locais**: 50 locais misteriosos, 100 cavernas, 200 dungeons e 300 ruínas antigas.
- Cada local possui nome próprio, região, nível de perigo, desafio, criatura exclusiva com comportamento, habilidade e ponto fraco, além de uma recompensa exclusiva. Entrar em um local inicia um encontro com a criatura; o jogador pode atacar, usar técnica, defender ou recuar.
- Cada recompensa é um equipamento único com raridade, espaço de uso e bônus de atributos; armas aumentam ataque e armaduras aumentam defesa.
- Equipamentos: arma, mão secundária, capacete, peitoral, luvas, calças, botas, amuleto e dois espaços de anel.
- A aba **Inventário** lista as peças encontradas e os espaços equipados. A aba **Status** calcula atributo-base + bônus do equipamento = atributo total, incluindo ataque e defesa; esses bônus também afetam o combate.
- O progresso de exploração e os equipamentos são gravados junto ao salvamento local do personagem.
- Implementação: `alterion-exploration.mjs`.
