# Narrador e Lexicógrafo IA do MYTHOS

O site do MYTHOS usa um Cloudflare Worker para conversar com a Groq. A chave fica no secret do Worker e nunca é enviada ao navegador.

## Atualizar o Worker

A versão atual do Worker oferece duas funções:
- narração de ações do jogo, sem alterar as regras;
- criação de verbetes com definição, classe gramatical e exemplo.

Sempre que o Worker mudar no GitHub, publique novamente o código no painel do Cloudflare:

1. Abra o Worker `mythos-groq-narrator`.
2. Entre em **Edit code**.
3. Substitua todo o conteúdo pelo arquivo [worker.mjs atualizado](https://raw.githubusercontent.com/djvteles-cyber/RPG-IA/main/worker.mjs).
4. Clique em **Deploy**.
5. Em **Settings → Variables and Secrets**, confirme que existe um Secret chamado `GROQ_API_KEY` com sua chave da Groq.

Não coloque a chave em `index.html`, no GitHub ou em mensagens.

## Verificar o Worker

Abra o endereço do Worker. Uma resposta válida deve mostrar `ok: true` e `configured: true`.

## Biblioteca de vocabulário

Na aba **Vocabulário**, o MYTHOS registra palavras novas encontradas nos comandos e nas consultas. O Worker pode escrever para cada palavra:
- definição em português brasileiro;
- classe gramatical;
- exemplo de uso.

Os verbetes ficam no IndexedDB do navegador. A biblioteca foi configurada para dois volumes de até 1.000.000 de registros cada, com meta editorial de 500.000 verbetes originais. A capacidade configurada não significa que os 500.000 verbetes já estejam preenchidos: eles são criados conforme palavras são encontradas e processadas. A disponibilidade de armazenamento efetivo depende do navegador e do aparelho.

## Regras do jogo

O motor local resolve primeiro as ações. A Groq apenas narra o resultado ou escreve definições; ela não concede itens, ouro, XP nem altera atributos, missões ou localização.
