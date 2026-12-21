# MYTHOS V1.2 — Crônicas de Eldoria

**Criador: Gabriel**

RPG de fantasia medieval com versão web e aplicativo Android instalável (APK).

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
- Fabricação de itens por receitas e treinamento de atributos com pontos de habilidade.
- Combate por turnos: ataque, técnica e defesa.
- Diário de acontecimentos e salvamento local versionado.

## Arquitetura
- `mythos-engine.js`: regras e estado do jogo, independente da interface.
- `mythos.html`: interface responsiva e interação.
- `index.html`: entrada do projeto.

## Salvamento e limites
O progresso usa a chave local `mythos.save.v12` e permanece no mesmo navegador/aparelho. Esta versão é uma base jogável local: ainda não possui servidor, multiplayer, IA generativa conectada, sincronização entre aparelhos ou simulação em segundo plano.


## Roteiro rápido para testes
1. Abra o jogo e crie um personagem em cada dificuldade.
2. Aceite **A rota interrompida** com Mara, viaje até Nym, explore para obter a pista e volte a Mara em Eldoria. Confirme que a missão só termina depois da investigação e do relatório.
3. Converse com Sila, explore a Fronteira Cinzenta e retorne para concluir **Olhos na fronteira**.
4. Teste compra e venda em regiões diferentes, uso de pão e ervas, fabricação de receitas e treinamento após subir de nível.
5. Teste combate com ataque, técnica e defesa; confira vida, energia, ouro e XP.
6. Salve, atualize a página e carregue o progresso. Confira se missão, inventário, atributos e região continuam iguais.
7. Teste no celular e no computador, anotando erros, telas cortadas e ações que não respondem.

**Importante:** o salvamento é local. Para testar em outro aparelho, o progresso não será compartilhado automaticamente.


## Aplicativo Android (APK)
O projeto usa Capacitor para abrir o jogo em uma janela nativa Android, sem depender do Chrome.

1. Abra a aba **Actions** do repositório no GitHub.
2. Selecione **Build MYTHOS Android APK** e toque em **Run workflow** na branch `mythos-v1.2`.
3. Quando a execução terminar com sucesso, abra a execução e baixe o artefato **MYTHOS-Android-APK**.
4. Extraia o ZIP do artefato e instale `app-debug.apk no Android.

O APK é assinado para teste. O workflow mantém uma chave de assinatura de depuração em cache para permitir atualizações sobre a instalação anterior enquanto essa chave permanecer disponível. Não limpe os dados do aplicativo ao atualizar. O progresso permanece salvo localmente no aparelho.


## Visualização 3D e pipeline de personagens
- `mythos-3d.js`: visualizador 3D Babylon.js com câmera orbitável, iluminação e carregamento de personagem GLB.
- `assets/3d/hero.glb`: caminho esperado para o protagonista gerado no Hunyuan3D e preparado para o jogo.
- `assets/3d/README.md`: instruções para gerar, preparar e exportar os modelos.
- Sem o GLB final, o visualizador apresenta um manequim temporário; isso permite testar a integração sem fingir que um modelo Hunyuan3D já foi gerado.
