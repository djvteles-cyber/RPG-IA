# ALTERION — O MUNDO DESTRUÍDO

**Jogo 1.5.0 · Campanha 3.4.0**

ALTERION é um RPG de fantasia medieval para navegador. Você cria um personagem, escolhe sua origem e explora um mundo que mudou depois do Eclipse Vermelho.

## A jornada

A história começa quando o protagonista tem doze anos, durante o ataque à sua cidade. Depois da abertura, a narrativa avança quatro anos. Aos dezesseis, ele escapa do Reino de Ferro e segue com Maya, Leon e Nina.

A campanha ainda está em desenvolvimento. A abertura e o salto temporal são a base atual; novas partes serão acrescentadas quando os sistemas existentes estiverem consistentes.

## Sistemas do jogo

- Criação de personagem com 251 raças e linhagens, classes, especialidades e níveis de desafio.
- Aventura com exploração, conversas, missões, personagens, facções e acontecimentos.
- Combate tático por turnos com intenção visível do inimigo, mana, defesa, Ritmo e golpes de Ruptura.
- Mercado, inventário, fabricação, atributos e equipamentos.
- Diário e registro de descobertas.
- Exploração opcional com 650 locais e equipamentos próprios.
- Salvamento local no navegador.

## Organização do projeto

- `index.html`: estrutura geral, abertura e área principal do jogo.
- `pages/`: marcação HTML de cada tela.
- `assets/css/`: estilos gerais, componentes, layout e telas específicas.
- `assets/js/core/`: motor do jogo e sistemas compartilhados.
- `assets/js/pages/`: lógica separada por tela.
- `assets/js/ui/`: carregamento das telas, navegação e recursos móveis.
- `alterion-campaign.mjs` e `alterion-exploration.mjs`: dados e regras da campanha e da exploração.
- `tests/`: testes de estrutura, regras e navegação.

O arquivo `assets/js/ui/page-loader.js` carrega as telas HTML antes de iniciar os sistemas, mantendo a ordem necessária entre os scripts.

## Executar localmente

Como o jogo usa módulos JavaScript e carrega telas por arquivos HTML, abra-o por um servidor local, não clicando duas vezes no `index.html`.

Na pasta do projeto, execute:

```bash
python -m http.server 8000
```

Depois, abra `http://localhost:8000` no navegador.

## Testes

Execute:

```bash
node tests/validate-mythos.cjs
```

Para o teste de navegação no navegador, abra o jogo com `?alterion-test=1`.
