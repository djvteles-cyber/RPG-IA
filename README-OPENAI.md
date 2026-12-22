# Narrador e Lexicógrafo IA do ALTERION

O ALTERION usa um Cloudflare Worker para conversar com a API da OpenAI. A chave fica armazenada como Secret no Worker e nunca é enviada ao navegador.

## Worker

O Worker `alterion-groq-narrator` mantém o endereço já configurado no jogo e oferece:
- narração das ações com base no resultado confirmado pelo motor do jogo;
- criação de verbetes com definição, classe gramatical e exemplo;
- verificação de disponibilidade por uma chamada GET.

## Configuração da OpenAI

No painel da Cloudflare:
1. Abra **Workers & Pages** e selecione `alterion-groq-narrator`.
2. Entre em **Settings → Variables and Secrets**.
3. Adicione um Secret com o nome `OPENAI_API_KEY` e o valor da chave criada na plataforma da OpenAI.
4. Opcionalmente, configure `OPENAI_MODEL` como variável de texto. O padrão é `gpt-4o-mini`.

Nunca coloque a chave em `index.html`, no GitHub ou em mensagens. A API da OpenAI possui cobrança separada da assinatura do ChatGPT.

## Publicar o Worker

O código-fonte está em [worker.mjs](https://raw.githubusercontent.com/djvteles-cyber/RPG-IA/main/worker.mjs). No painel do Worker, abra **Edit code**, substitua o conteúdo pelo arquivo atualizado e clique em **Deploy**. Preserve o Secret `OPENAI_API_KEY`.

## Verificar

Abra a URL do Worker. Uma resposta saudável contém `ok: true`, `provider: "OpenAI"` e `configured: true`. Se `configured` for falso, confira o Secret.

## Biblioteca de vocabulário

Na aba **Vocabulário**, o ALTERION registra palavras novas encontradas nos comandos e consultas. O Worker pode criar definições em português brasileiro, classe gramatical e exemplo. Os verbetes ficam no IndexedDB do navegador.

A capacidade configurada é de dois volumes com até 1.000.000 de registros cada. Isso não significa que dois milhões de verbetes já estejam preenchidos: eles são criados conforme palavras são encontradas e processadas. O armazenamento efetivo depende do navegador e do aparelho.

## Regras do jogo

O motor local resolve primeiro as ações. A OpenAI narra o resultado e escreve definições; não concede itens, ouro ou XP nem altera atributos, missões ou localização.
