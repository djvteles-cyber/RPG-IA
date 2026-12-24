# Estrutura do projeto

O código está separado por responsabilidade. A ideia é que uma mudança em uma tela fique concentrada nos arquivos daquela tela, sem precisar procurar tudo dentro de `index.html`.

## Telas HTML

Cada arquivo em `pages/` guarda a estrutura de uma tela:

| Arquivo | Conteúdo |
|---|---|
| `pages/adventure.html` | Aventura, conversa e ações principais |
| `pages/world.html` | Mapa, regiões, eventos e facções |
| `pages/quests.html` | Missões e objetivos |
| `pages/people.html` | Personagens conhecidos |
| `pages/market.html` | Comércio e reputação |
| `pages/character.html` | Personagem e atributos |
| `pages/inventory.html` | Mochila, itens e fabricação |
| `pages/journal.html` | Diário da jornada |

A aba de exploração e a campanha são criadas pelos seus próprios módulos.

## JavaScript

- `assets/js/core/engine.js`: estado, salvamento, ações centrais e renderização.
- `assets/js/core/character-progression.js`: origem, relações e progressão.
- `assets/js/core/intent-engine.js`: interpretação dos comandos escritos pelo jogador.
- `assets/js/pages/adventure/`: regras da aventura e eventos narrativos.
- `assets/js/pages/world/`: sobrevivência e regras do mundo.
- `assets/js/pages/market/`: mercado e reputação.
- `assets/js/pages/character/`: raças, classes, especialidades e seleção de personagem.
- `assets/js/pages/campaign/`: abertura e interface da campanha.
- `assets/js/pages/exploration/`: locais, encontros e equipamentos.
- `assets/js/pages/lexicon/`: vocabulário e consulta de palavras.
- `assets/js/ui/`: carregamento das telas, introdução e controles móveis.

## CSS

- `assets/css/base.css`: tema e regras visuais compartilhadas.
- `assets/css/components/`: componentes reutilizáveis.
- `assets/css/layout/`: estrutura geral das telas.
- `assets/css/pages/`: estilos específicos de telas como vocabulário e seleção de personagem.

## Como uma tela é carregada

`index.html` contém a estrutura principal e os pontos de montagem. O `page-loader.js` busca os arquivos de `pages/`, coloca cada tela no seu ponto e só então carrega os scripts do jogo, na ordem definida no próprio carregador.

## Regra para futuras mudanças

1. Para mudar o texto ou a estrutura de uma tela, edite o arquivo correspondente em `pages/`.
2. Para mudar o comportamento, edite o módulo em `assets/js/pages/`.
3. Para mudar a aparência exclusiva da tela, use `assets/css/pages/`.
4. Para mudar algo usado por várias telas, procure primeiro em `assets/js/core/` ou `assets/css/base.css`.
5. Preserve os IDs dos elementos HTML, pois os módulos usam esses IDs para localizar botões, campos e áreas de conteúdo.
6. Depois de qualquer mudança, execute `node tests/validate-mythos.cjs`.
