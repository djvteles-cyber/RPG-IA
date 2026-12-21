# MYTHOS V1.2 — Crônicas de Eldoria

RPG de fantasia medieval para navegador, responsivo para computador e celular.

## Executar
Abra `index.html` por um servidor estático ou publique com GitHub Pages. A página inicial encaminha para `mythos.html`. Como o jogo usa módulos JavaScript, não execute por `file://` se o navegador bloquear módulos locais.

## Sistemas
- Criação de personagem, atributos, experiência e evolução.
- Três regiões conectadas, rotas, recursos e níveis de perigo.
- Facções com influência e reputação variável.
- NPCs com objetivos, traços, confiança e memória de conversas.
- Missões com objetivos rastreáveis e recompensas.
- Mercado regional com estoque, escassez, preços e comércio.
- Exploração, viagem, descanso, inventário, consumíveis e equipamento.
- Combate por turnos: ataque, técnica e defesa.
- Diário de acontecimentos e salvamento local versionado.

## Arquitetura
- `mythos-engine.js`: regras e estado do jogo, independente da interface.
- `mythos.html`: interface responsiva e interação.
- `index.html`: entrada do projeto.

## Salvamento e limites
O progresso usa a chave local `mythos.save.v12` e permanece no mesmo navegador/aparelho. Esta versão é uma base jogável local: ainda não possui servidor, multiplayer, IA generativa conectada, sincronização entre aparelhos ou simulação em segundo plano.
