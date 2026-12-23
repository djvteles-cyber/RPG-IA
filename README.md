# ALTERION — O MUNDO DESTRUÍDO

**Versão do jogo: 1.5.0 · Campanha: 3.1.0**

RPG de fantasia medieval para navegador.

- **Campanha principal: O Eclipse Vermelho** (`ALTERION-CAMPANHA.md`).
- A versão jogável atual contém **1 capítulo, 5 etapas e 50 missões**.
- Cada salvamento recebe uma semente própria para variar a ordem das investigações.
- História canônica: ataque à cidade natal aos 12 anos; morte dos pais; captura da mãe e da irmã pelas criaturas; quatro anos de cativeiro do protagonista no Reino de Ferro; fuga aos 16 anos durante uma revolta; jornada ao lado de Maya, Leon e Nina.
- O protagonista permanece sem nome até o jogador escolher.
- A campanha é local e não exige serviço de IA ou API paga.

## Exploração e equipamentos

- Aba **Exploração** independente da campanha principal.
- Catálogo com **650 locais**: 50 locais misteriosos, 100 cavernas, 200 dungeons e 300 ruínas.
- Cada local possui região, desafio, criatura e recompensa próprios.
- Equipamentos têm raridade, espaço de uso e bônus de atributos.
- O progresso de exploração e os equipamentos são gravados junto ao salvamento local.
- Implementação: `alterion-exploration.mjs`.

## Testes

- `node tests/validate-mythos.cjs` verifica a campanha, exploração, sintaxe e integração das abas.
- Abra o site com `?alterion-test=1` para executar o teste de navegação no navegador.
