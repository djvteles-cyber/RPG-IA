# MYTHOS — agentes autônomos

Cinco especialistas executam em ciclos de seis horas enquanto `agents/control.json` estiver com `enabled=true`.

- narrative: diálogos e história.
- npcs: personalidade, memória e reações.
- world: regiões, exploração e eventos.
- quests: missões e escolhas.
- balance: combate, progressão e economia.

## Provedor de IA
O runner usa a Gemini API com o modelo `gemini-3.5-flash-lite`. Para ativar:
1. Crie uma chave Gemini API em https://aistudio.google.com/apikey, usando uma conta/projeto elegível e respeitando as regras de idade e supervisão da plataforma.
2. No GitHub, abra Settings → Secrets and variables → Actions.
3. Adicione o segredo `GEMINI_API_KEY` com a chave. Nunca publique a chave em arquivos, commits ou mensagens.
4. Execute GitHub → Actions → MYTHOS — 5 autonomous specialists → Run workflow na branch `main`.

O nível gratuito tem limites por projeto/modelo e pode retornar HTTP 429. Não é ilimitado nem há garantia de disponibilidade. O uso gratuito pode estar sujeito aos termos de tratamento de dados do provedor. Consulte as cotas exibidas no AI Studio antes de executar os cinco agentes.

## Segurança
Cada especialista trabalha em branch própria e abre pull requests para `mythos-autonomous-agents`. Nada é mesclado automaticamente em `main`. O runner limita arquivos editáveis, rejeita diffs fora do escopo e verifica a sintaxe do motor. Revise e teste cada PR.

## Pausar
Altere `agents/control.json` para `enabled=false` e faça commit na branch `mythos-autonomous-agents`. Para parar um ciclo já iniciado, cancele-o na aba Actions.
