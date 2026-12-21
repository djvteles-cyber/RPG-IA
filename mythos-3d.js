/* MYTHOS V1.2 — personagem 3D articulado e demonstração de combate
 * O modelo GLB final substitui automaticamente o personagem procedural quando existir.
 */
const ROOT = new URL("./", import.meta.url);
const MODEL_URL = new URL("assets/3d/hero.glb", ROOT).href;
const $ = (id) => document.getElementById(id);

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.onload = resolve;
    script.onerror = () => reject(new Error("Falha ao carregar " + src));
    document.head.appendChild(script);
  });
}

async function boot() {
  const canvas = $("mythos3dCanvas");
  if (!canvas) return;
  const status = $("mythos3dStatus");
  try {
    await loadScript("https://cdn.babylonjs.com/babylon.js");
    await loadScript("https://cdn.babylonjs.com/loaders/babylonjs.loaders.min.js");
    const B = window.BABYLON;
    const engine = new B.Engine(canvas, true, { preserveDrawingBuffer: true, stencil: true, antialias: true });
    const scene = new B.Scene(engine);
    scene.clearColor = new B.Color4(0.018, 0.028, 0.048, 1);
    scene.environmentTexture = B.CubeTexture.CreateFromPrefilteredData("https://playground.babylonjs.com/textures/environment.env", scene);
    const camera = new B.ArcRotateCamera("mythos-camera", -Math.PI / 2, Math.PI / 2.28, 5.2, new B.Vector3(0, 1.15, 0), scene);
    camera.attachControl(canvas, true);
    camera.lowerRadiusLimit = 3.4;
    camera.upperRadiusLimit = 8;
    camera.wheelPrecision = 48;
    camera.panningSensibility = 0;

    const hemi = new B.HemisphericLight("ambient", new B.Vector3(0, 1, 0), scene);
    hemi.intensity = 0.72;
    const key = new B.DirectionalLight("key", new B.Vector3(-0.5, -1, 0.65), scene);
    key.position = new B.Vector3(4, 7, -4);
    key.intensity = 1.65;
    const fill = new B.PointLight("blue-rim", new B.Vector3(-3, 2.5, -2), scene);
    fill.diffuse = new B.Color3(0.32, 0.48, 1);
    fill.intensity = 20;
    const warm = new B.PointLight("warm-fill", new B.Vector3(2, 2, 3), scene);
    warm.diffuse = new B.Color3(1, 0.66, 0.34);
    warm.intensity = 8;

    const stage = B.MeshBuilder.CreateCylinder("display-plinth", { diameter: 3.15, height: 0.16, tessellation: 64 }, scene);
    stage.position.y = -0.08;
    const stageMat = new B.StandardMaterial("plinth-material", scene);
    stageMat.diffuseColor = new B.Color3(0.055, 0.085, 0.13);
    stageMat.specularColor = new B.Color3(0.45, 0.55, 0.72);
    stageMat.emissiveColor = new B.Color3(0.018, 0.035, 0.065);
    stage.material = stageMat;
    const ring = B.MeshBuilder.CreateTorus("rune-ring", { diameter: 2.75, thickness: 0.018, tessellation: 96 }, scene);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.012;
    const ringMat = new B.StandardMaterial("rune-material", scene);
    ringMat.emissiveColor = new B.Color3(0.18, 0.42, 0.8);
    ringMat.diffuseColor = new B.Color3(0.08, 0.2, 0.38);
    ring.material = ringMat;

    const material = (name, hex, metallic = 0.15, roughness = 0.5) => {
      const m = new B.PBRMaterial(name, scene);
      m.albedoColor = B.Color3.FromHexString(hex);
      m.metallic = metallic;
      m.roughness = roughness;
      return m;
    };
    const steel = material("midnight-steel", "#526b88", 0.78, 0.28);
    const edge = material("bright-steel", "#b8c9d9", 0.9, 0.2);
    const leather = material("dark-leather", "#202b3b", 0.12, 0.78);
    const gold = material("antique-gold", "#c99d54", 0.72, 0.3);
    const skin = material("warm-skin", "#bd8b6d", 0.02, 0.82);
    const cloth = material("royal-cloth", "#263c61", 0.08, 0.72);
    const glowMat = new B.StandardMaterial("arcane-glow", scene);
    glowMat.emissiveColor = new B.Color3(0.2, 0.62, 1);
    glowMat.diffuseColor = new B.Color3(0.1, 0.35, 0.8);
    glowMat.alpha = 0.78;

    const sphere = (name, parent, pos, scale, mat, segments = 20) => {
      const mesh = B.MeshBuilder.CreateSphere(name, { diameter: 1, segments }, scene);
      mesh.parent = parent;
      mesh.position.set(...pos);
      mesh.scaling.set(...scale);
      mesh.material = mat;
      return mesh;
    };
    const capsule = (name, parent, pos, length, radius, mat) => {
      const mesh = B.MeshBuilder.CreateCapsule(name, { height: length, radius, tessellation: 12, subdivisions: 4 }, scene);
      mesh.parent = parent;
      mesh.position.set(...pos);
      mesh.material = mat;
      return mesh;
    };
    const box = (name, parent, pos, size, mat) => {
      const mesh = B.MeshBuilder.CreateBox(name, { width: size[0], height: size[1], depth: size[2] }, scene);
      mesh.parent = parent;
      mesh.position.set(...pos);
      mesh.material = mat;
      return mesh;
    };

    let heroRoot = new B.TransformNode("hero-root", scene);
    let rightArm, leftArm, rightLeg, leftLeg, torso, head, sword, slashFx;
    let imported = false;
    try {
      const result = await B.SceneLoader.ImportMeshAsync("", MODEL_URL.substring(0, MODEL_URL.lastIndexOf("/") + 1), "hero.glb", scene);
      const meshes = result.meshes.filter(m => m.getTotalVertices && m.getTotalVertices() > 0);
      if (meshes.length) {
        const bounds = meshes.reduce((acc, mesh) => {
          mesh.computeWorldMatrix(true);
          const bb = mesh.getBoundingInfo().boundingBox;
          acc.min = B.Vector3.Minimize(acc.min, bb.minimumWorld);
          acc.max = B.Vector3.Maximize(acc.max, bb.maximumWorld);
          return acc;
        }, { min: new B.Vector3(Infinity, Infinity, Infinity), max: new B.Vector3(-Infinity, -Infinity, -Infinity) });
        const h = bounds.max.y - bounds.min.y;
        const center = bounds.min.add(bounds.max).scale(0.5);
        const scale = 2.65 / Math.max(h, 0.001);
        meshes.forEach(mesh => { if (!mesh.parent) mesh.parent = heroRoot; });
        heroRoot.position.set(-center.x * scale, -bounds.min.y * scale, -center.z * scale);
        heroRoot.scaling.setAll(scale);
        imported = true;
        status.textContent = "Modelo 3D externo carregado";
      }
    } catch (_) {
      // Sem o arquivo GLB, constrói um personagem provisório articulado.
    }

    if (!imported) {
      // Corpo em peças articuladas, com armadura, tecido, detalhes metálicos e espada.
      torso = new B.TransformNode("torso-pivot", scene);
      torso.parent = heroRoot;
      torso.position.y = 1.35;
      capsule("body-underarmor", torso, [0, 0, 0], 1.02, 0.34, leather);
      sphere("chest-plate", torso, [0, 0.12, 0.025], [0.78, 0.76, 0.48], steel);
      sphere("chest-inlay", torso, [0, 0.12, 0.275], [0.12, 0.42, 0.035], gold, 14);
      box("belt", torso, [0, -0.42, 0], [0.78, 0.13, 0.48], leather);
      sphere("belt-buckle", torso, [0, -0.42, 0.255], [0.17, 0.17, 0.055], gold, 12);
      const cape = box("back-cape", torso, [0, -0.12, -0.29], [0.78, 0.98, 0.07], cloth);
      cape.rotation.x = -0.08;
      for (const side of [-1, 1]) {
        sphere("shoulder-pauldron-" + side, torso, [side * 0.43, 0.36, 0], [0.43, 0.32, 0.5], gold);
        sphere("pauldron-face-" + side, torso, [side * 0.43, 0.37, 0.22], [0.25, 0.19, 0.07], steel, 14);
      }

      const neck = new B.TransformNode("neck", scene);
      neck.parent = torso;
      neck.position.y = 0.62;
      capsule("neck-piece", neck, [0, 0, 0], 0.28, 0.13, skin);
      head = new B.TransformNode("head-pivot", scene);
      head.parent = neck;
      head.position.y = 0.28;
      sphere("face", head, [0, 0.06, 0], [0.43, 0.52, 0.4], skin);
      sphere("hair-cap", head, [0, 0.29, -0.015], [0.47, 0.3, 0.43], leather);
      sphere("hair-fringe", head, [0, 0.18, 0.19], [0.4, 0.15, 0.22], leather);
      for (const side of [-1, 1]) {
        sphere("eye-" + side, head, [side * 0.105, 0.08, 0.191], [0.045, 0.035, 0.025], edge, 12);
        sphere("horn-" + side, head, [side * 0.29, 0.28, -0.015], [0.12, 0.29, 0.12], gold, 12).rotation.z = side * -0.34;
      }

      const armRig = (side, mat) => {
        const pivot = new B.TransformNode("arm-pivot-" + side, scene);
        pivot.parent = torso;
        pivot.position.set(side * 0.49, 0.35, 0);
        capsule("upper-arm-" + side, pivot, [0, -0.28, 0], 0.62, 0.13, mat);
        sphere("elbow-" + side, pivot, [0, -0.57, 0], [0.19, 0.19, 0.19], gold, 12);
        const fore = new B.TransformNode("forearm-pivot-" + side, scene);
        fore.parent = pivot;
        fore.position.y = -0.58;
        capsule("forearm-" + side, fore, [0, -0.24, 0], 0.58, 0.115, steel);
        sphere("gauntlet-" + side, fore, [0, -0.49, 0.03], [0.2, 0.18, 0.22], leather, 12);
        return { pivot, fore };
      };
      rightArm = armRig(1, leather);
      leftArm = armRig(-1, leather);
      const legRig = (side) => {
        const pivot = new B.TransformNode("leg-pivot-" + side, scene);
        pivot.parent = heroRoot;
        pivot.position.set(side * 0.2, 0.91, 0);
        capsule("thigh-" + side, pivot, [0, -0.27, 0], 0.62, 0.16, cloth);
        sphere("knee-" + side, pivot, [0, -0.57, 0.04], [0.2, 0.18, 0.24], steel, 12);
        capsule("shin-" + side, pivot, [0, -0.83, 0], 0.58, 0.13, leather);
        const boot = box("boot-" + side, pivot, [0, -1.13, 0.12], [0.28, 0.22, 0.48], steel);
        return pivot;
      };
      rightLeg = legRig(1);
      leftLeg = legRig(-1);

      // Espada presa à mão direita: guarda, cabo e lâmina facetada.
      const grip = new B.TransformNode("sword-grip", scene);
      grip.parent = rightArm.fore;
      grip.position.set(0, -0.53, 0.02);
      grip.rotation.z = Math.PI * 0.08;
      capsule("sword-handle", grip, [0, -0.13, 0], 0.34, 0.045, leather);
      box("sword-crossguard", grip, [0, 0.02, 0], [0.34, 0.055, 0.09], gold);
      sword = B.MeshBuilder.CreateBox("sword-blade", { width: 0.12, height: 0.92, depth: 0.035 }, scene);
      sword.parent = grip;
      sword.position.set(0, 0.63, 0);
      sword.material = edge;
      const tip = B.MeshBuilder.CreateCylinder("sword-tip", { height: 0.2, diameterTop: 0, diameterBottom: 0.12, tessellation: 4 }, scene);
      tip.parent = grip;
      tip.position.y = 1.18;
      tip.material = edge;
      slashFx = B.MeshBuilder.CreateTorus("slash-effect", { diameter: 1.8, thickness: 0.045, tessellation: 64 }, scene);
      slashFx.parent = heroRoot;
      slashFx.position.set(0.42, 1.32, 0.55);
      slashFx.rotation.set(0.4, 0, 0.5);
      slashFx.material = glowMat;
      slashFx.isVisible = false;
      status.textContent = "Personagem 3D articulado · prévia de combate";
    }

    // Controles de demonstração inseridos no próprio painel.
    const stageElement = canvas.parentElement;
    const controls = document.createElement("div");
    controls.className = "mythos3d-controls";
    controls.innerHTML = '<button type="button" data-hero-action="idle">Parado</button><button type="button" data-hero-action="slash">Corte rápido</button><button type="button" data-hero-action="heavy">Golpe pesado</button><button type="button" data-hero-action="magic">Rajada arcana</button>';
    stageElement.appendChild(controls);
    const actionState = { type: "idle", time: 0, duration: 0.9 };
    const trigger = (type) => {
      actionState.type = type;
      actionState.time = 0;
      actionState.duration = type === "heavy" ? 1.25 : type === "magic" ? 1.1 : 0.82;
      if (slashFx) {
        slashFx.isVisible = type !== "idle";
        slashFx.scaling.setAll(type === "heavy" ? 1.25 : 0.8);
      }
      if (type === "magic") {
        const burst = B.MeshBuilder.CreateSphere("magic-burst-" + Date.now(), { diameter: 0.32, segments: 16 }, scene);
        burst.position.set(0.65, 1.55, 0.75);
        burst.material = glowMat;
        const start = performance.now();
        const obs = scene.onBeforeRenderObservable.add(() => {
          const t = (performance.now() - start) / 650;
          burst.position.z += 0.055;
          burst.position.x += 0.018;
          burst.scaling.scaleInPlace(0.985);
          if (t >= 1) {
            scene.onBeforeRenderObservable.remove(obs);
            burst.dispose();
          }
        });
      }
      status.textContent = ({ idle: "Postura de combate", slash: "Executando corte rápido", heavy: "Executando golpe pesado", magic: "Canalizando rajada arcana" })[type];
    };
    window.addEventListener("mythos:combat-action", (event) => {\n      const action = event.detail?.action;\n      trigger(action === "skill" ? "magic" : action === "guard" ? "heavy" : "slash");\n    });\n\n    controls.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-hero-action]");
      if (button) trigger(button.dataset.heroAction);
    });

    scene.onBeforeRenderObservable.add(() => {
      const dt = Math.min(engine.getDeltaTime() / 1000, 0.05);
      const t = performance.now() * 0.001;
      ring.rotation.y += dt * 0.18;
      if (!imported) {
        const active = actionState.type !== "idle";
        actionState.time += dt;
        const p = active ? Math.min(actionState.time / actionState.duration, 1) : 0;
        const wave = active ? Math.sin(p * Math.PI) : 0;
        heroRoot.position.y = Math.sin(t * 1.7) * 0.018;
        heroRoot.rotation.y = active ? Math.sin(p * Math.PI) * (actionState.type === "heavy" ? 0.48 : 0.3) : Math.sin(t * 0.5) * 0.025;
        torso.rotation.z = active ? -wave * (actionState.type === "heavy" ? 0.3 : 0.18) : Math.sin(t * 1.4) * 0.012;
        head.rotation.x = Math.sin(t * 1.1) * 0.025;
        rightArm.pivot.rotation.z = active ? -wave * (actionState.type === "heavy" ? 1.65 : 1.15) : Math.sin(t * 1.5) * 0.035;
        rightArm.fore.rotation.z = active ? wave * 0.85 : 0;
        leftArm.pivot.rotation.z = active ? wave * 0.25 : Math.sin(t * 1.3) * 0.025;
        rightLeg.rotation.z = active ? wave * 0.18 : 0;
        leftLeg.rotation.z = active ? -wave * 0.12 : 0;
        if (slashFx) {
          slashFx.isVisible = active && actionState.type !== "magic";
          slashFx.rotation.y += active ? dt * 4 : 0;
          slashFx.scaling.setAll(0.72 + wave * 0.55);
        }
        if (active && p >= 1) {
          actionState.type = "idle";
          if (slashFx) slashFx.isVisible = false;
          status.textContent = "Postura de combate";
        }
      } else if (actionState.type !== "idle") {
        actionState.time += dt;
        heroRoot.rotation.y = Math.sin(Math.min(actionState.time / actionState.duration, 1) * Math.PI) * 0.35;
        if (actionState.time >= actionState.duration) {
          actionState.type = "idle";
          heroRoot.rotation.y = 0;
          status.textContent = "Modelo 3D externo carregado";
        }
      }
    });

    engine.runRenderLoop(() => scene.render());
    window.addEventListener("resize", () => engine.resize());
    const gameName = $("heroName");
    if (gameName) {
      const observer = new MutationObserver(() => {
        const label = $("mythos3dName");
        if (label) label.textContent = gameName.textContent || "Herói de Eldoria";
      });
      observer.observe(gameName, { childList: true, characterData: true, subtree: true });
    }
    controls.querySelectorAll("button").forEach(button => button.addEventListener("focus", () => button.blur()));
  } catch (error) {
    status.textContent = "Visualizador 3D indisponível: " + error.message;
  }
}
boot();
