# Narrador Groq do MYTHOS

O site continua hospedado no GitHub Pages. Este Worker é o servidor intermediário: a chave da Groq fica em um secret do Cloudflare e nunca é enviada ao navegador.

## Publicar o servidor

1. Crie uma conta no Cloudflare e abra **Workers & Pages**.
2. No seu computador, instale o Wrangler: `npm install -g wrangler`.
3. Na pasta do projeto, faça login: `npx wrangler login`.
4. Cadastre sua chave da Groq como secret (não a coloque em arquivos nem no chat):

   `npx wrangler secret put GROQ_API_KEY`

5. Publique o Worker:

   `npx wrangler deploy`

6. O terminal mostrará um endereço parecido com `https://mythos-groq-narrator.SEUSUBDOMINIO.workers.dev`.

## Conectar no jogo

1. Abra https://djvteles-cyber.github.io/RPG-IA/.
2. Na aba de aventura, clique em **Conectar IA**.
3. Cole o endereço HTTPS do Worker e confirme.

A URL fica salva somente no navegador desse aparelho. A chave da Groq permanece no Cloudflare.

## Segurança e funcionamento

- O Worker aceita chamadas do domínio oficial do MYTHOS e de localhost para testes.
- O motor local resolve primeiro a ação e aplica as regras. A Groq só transforma o resultado confirmado em narrativa; ela não concede itens, ouro, XP nem altera atributos.
- Se a Groq estiver fora do ar, o jogo mostra o resultado normal do motor e o salvamento continua funcionando.
- Configure uma regra de rate limiting no Cloudflare para limitar chamadas ao Worker. CORS sozinho não impede chamadas diretas por outros clientes.
- Nunca compartilhe sua chave da Groq. Se ela for exposta, revogue-a no painel da Groq e crie outra.

## Modelo

O modelo padrão fica em `GROQ_MODEL` no `wrangler.toml`. Você pode alterá-lo para outro modelo de chat disponível na sua conta Groq antes de publicar novamente.
