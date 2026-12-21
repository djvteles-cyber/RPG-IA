# MYTHOS — agentes autônomos

Cinco especialistas executam em ciclos de seis horas enquanto agents/control.json estiver com enabled=true.

- narrative: diálogos e história.
- npcs: personalidade, memória e reações.
- world: regiões, exploração e eventos.
- quests: missões e escolhas.
- balance: combate, progressão e economia.

## Ativação
1. GitHub → Settings → Secrets and variables → Actions → New repository secret.
2. Crie OPENAI_API_KEY com uma chave de API autorizada pelo responsável pela conta. O uso da API pode gerar cobranças; configure limites e orçamento antes.
3. GitHub → Actions → MYTHOS — 5 autonomous specialists → Run workflow, na branch mythos-autonomous-agents.

Sem esse segredo, os agentes não conseguem executar chamadas ao modelo.

## Segurança
Cada especialista trabalha em branch própria e abre pull requests para mythos-autonomous-agents. Nada é mesclado automaticamente em main. O runner limita arquivos editáveis, rejeita diffs fora do escopo e verifica a sintaxe do motor. Revise e teste cada PR.

## Pausar
Altere agents/control.json para enabled=false e faça commit na branch mythos-autonomous-agents. Para parar um ciclo já iniciado, cancele-o na aba Actions.
