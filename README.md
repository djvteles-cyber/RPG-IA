# ALTERION — O MUNDO DESTRUÍDO

**Versão do jogo: 1.5.0 · Campanha: 3.3.0**

RPG de fantasia medieval para navegador.

- **Campanha principal: O Eclipse Vermelho** (`ALTERION-CAMPANHA.md`).
- A campanha começa com um prólogo jogável aos 12 anos e salta quatro anos após as primeiras cenas.
- Cada escolha cria uma consequência persistente, influencia as cenas seguintes e contribui para um final alternativo.
- Cada salvamento recebe uma semente própria para variar a ordem das investigações.
- História canônica: o jogador controla o protagonista aos 12 anos durante o Eclipse Vermelho; depois de algumas cenas, ocorre um salto de quatro anos, e a jornada continua aos 16, após a fuga do Reino de Ferro.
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
