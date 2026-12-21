# MYTHOS — agentes autônomos

Cinco especialistas executam em ciclos de seis horas enquanto `agents/control.json` estiver com `enabled=true`.

- narrative: diálogos e história.
- npcs: personalidade, memória e reações.
- world: regiões, exploração e eventos.
- quests: missões e escolhas.
- balance: combate, progressão e economia.

## Dois provedores com fallback automático
O runner tenta primeiro OpenAI (`OPENAI_API_KEY`). Se a chave estiver ausente ou o provedor falhar, incluindo limite/cota (HTTP 429), tenta Gemini (`GEMINI_API_KEY`). Se o segundo também falhar, o job informa os dois erros. Configure os dois segredos em GitHub → Settings → Secrets and variables → Actions.

- OpenAI: chave em https://platform.openai.com/api-keys
- Gemini: chave em https://aistudio.google.com/apikey

A API OpenAI pode gerar cobranças. Gemini pode ter cota gratuita limitada por projeto/modelo, sem garantia de disponibilidade. Configure limites de gasto na OpenAI e confira as cotas no AI Studio; peça a um responsável para supervisionar qualquer configuração de pagamento. Nunca coloque chaves diretamente no código.

## Segurança
Cada especialista trabalha em branch própria e abre pull requests para `mythos-autonomous-agents`. Nada é mesclado automaticamente em `main`. O runner limita arquivos editáveis, rejeita diffs fora do escopo e verifica a sintaxe do motor. Revise e teste cada PR.

## Pausar
Altere `agents/control.json` para `enabled=false` e faça commit na branch `mythos-autonomous-agents`. Para parar um ciclo já iniciado, cancele-o na aba Actions.
