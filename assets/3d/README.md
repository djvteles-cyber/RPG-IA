# Pipeline Hunyuan3D — MYTHOS V1.2

Este diretório recebe os modelos 3D criados com Tencent Hunyuan3D-2. O jogo continua sendo executado pelo projeto web; o Hunyuan3D é uma ferramenta de geração de assets, não um servidor obrigatório durante o jogo.

## Destino dos arquivos

- Modelo final do protagonista: `assets/3d/hero.glb`
- Criaturas e NPCs: `assets/3d/characters/<id>.glb`
- Texturas: embutidas no GLB ou em `assets/3d/textures/`

O visualizador Babylon.js procura automaticamente `assets/3d/hero.glb`. Até esse arquivo existir, mostra um manequim temporário para testar a cena e a câmera.

## Gerar o modelo

1. Consulte o README oficial e os termos da versão que pretende executar: https://github.com/Tencent-Hunyuan/Hunyuan3D-2
2. Siga as instruções oficiais de instalação e dependências. A inferência local exige ambiente Python compatível e, normalmente, GPU NVIDIA com memória suficiente; o tamanho exato depende da versão/configuração.
3. Gere o personagem a partir de uma imagem de referência aprovada para o MYTHOS.
4. Exporte a malha e as texturas no formato disponibilizado pela versão instalada.
5. Importe o resultado no Blender, confira escala, orientação, normais e materiais e exporte como GLB para este diretório.

## Rig e animação

Uma malha gerada não vem necessariamente com esqueleto humanoide, pesos de skinning ou animações utilizáveis. Para ataques e locomoção, faça retopologia quando necessário, crie/ajuste um rig humanoide e pinte os pesos no Blender; depois exporte o GLB com o esqueleto. O Babylon.js pode reproduzir animações incluídas no GLB. GSAP será usado para sequências de câmera e interface; não substitui o rig do personagem.

## Licenças e custo

O código Hunyuan3D-2 possui licença e condições próprias. Verifique a licença aplicável à versão, região, uso comercial e distribuição antes de publicar ou vender o jogo. O uso local pode evitar cobrança por API, mas requer hardware e energia; serviços hospedados podem cobrar. Babylon.js e os loaders usados pelo visualizador são distribuídos gratuitamente, mas dependem de conexão com a CDN nesta implementação.

## Referência

Repositório oficial: https://github.com/Tencent-Hunyuan/Hunyuan3D-2
