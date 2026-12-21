/* MYTHOS V1.2 — visualizador 3D Babylon.js
 * Carrega assets/3d/hero.glb quando o modelo Hunyuan3D estiver disponível.
 * Sem o GLB, exibe um manequim temporário para validar câmera, iluminação e integração.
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
    scene.clearColor = new B.Color4(0.025, 0.04, 0.065, 1);
    const camera = new B.ArcRotateCamera("mythos-camera", -Math.PI / 2, Math.PI / 2.35, 5.8, new B.Vector3(0, 1.15, 0), scene);
    camera.attachControl(canvas, true);
    camera.lowerRadiusLimit = 3.2;
    camera.upperRadiusLimit = 9;
    camera.wheelPrecision = 55;
    camera.panningSensibility = 0;
    new B.HemisphericLight("ambient", new B.Vector3(0, 1, 0), scene).intensity = 0.85;
    const key = new B.DirectionalLight("key", new B.Vector3(-0.5, -1, 0.6), scene);
    key.position = new B.Vector3(4, 7, -4);
    key.intensity = 1.4;
    const rim = new B.PointLight("rim", new B.Vector3(-3, 2.5, -2), scene);
    rim.diffuse = new B.Color3(0.35, 0.48, 1);
    rim.intensity = 18;

    const ground = B.MeshBuilder.CreateDisc("stage", { radius: 2.3, tessellation: 64 }, scene);
    ground.rotation.x = Math.PI / 2;
    ground.position.y = 0.02;
    const stageMat = new B.StandardMaterial("stage-material", scene);
    stageMat.diffuseColor = new B.Color3(0.07, 0.11, 0.17);
    stageMat.emissiveColor = new B.Color3(0.025, 0.045, 0.075);
    stageMat.specularColor = new B.Color3(0.3, 0.38, 0.52);
    ground.material = stageMat;

    let imported = false;
    try {
      const result = await B.SceneLoader.ImportMeshAsync("", MODEL_URL.substring(0, MODEL_URL.lastIndexOf("/") + 1), "hero.glb", scene);
      const meshes = result.meshes.filter(m => m.getTotalVertices && m.getTotalVertices() > 0);
      if (meshes.length) {
        const bounds = meshes.reduce((acc, mesh) => {
          mesh.computeWorldMatrix(true);
          const box = mesh.getBoundingInfo().boundingBox;
          acc.min = B.Vector3.Minimize(acc.min, box.minimumWorld);
          acc.max = B.Vector3.Maximize(acc.max, box.maximumWorld);
          return acc;
        }, { min: new B.Vector3(Infinity, Infinity, Infinity), max: new B.Vector3(-Infinity, -Infinity, -Infinity) });
        const height = bounds.max.y - bounds.min.y;
        const center = bounds.min.add(bounds.max).scale(0.5);
        const scale = 2.65 / Math.max(height, 0.001);
        const root = new B.TransformNode("hero-root", scene);
        meshes.forEach(mesh => { if (mesh.parent === null) mesh.parent = root; });
        root.position = new B.Vector3(-center.x * scale, -bounds.min.y * scale, -center.z * scale);
        root.scaling.setAll(scale);
        camera.setTarget(new B.Vector3(0, 1.25, 0));
        status.textContent = "Modelo Hunyuan3D carregado";
        imported = true;
      }
    } catch (_) {
      // O arquivo GLB ainda não foi adicionado; mantém o manequim temporário.
    }

    if (!imported) {
      const mat = (name, color, metallic = 0.15) => {
        const m = new B.StandardMaterial(name, scene);
        m.diffuseColor = B.Color3.FromHexString(color);
        m.specularColor = new B.Color3(0.65, 0.65, 0.7);
        m.specularPower = 64;
        m.metallic = metallic;
        return m;
      };
      const armor = mat("steel-blue", "#53677f", 0.55);
      const dark = mat("dark-leather", "#202a39", 0.1);
      const gold = mat("old-gold", "#c49a52", 0.65);
      const skin = mat("skin", "#bd8e70", 0.05);
      const make = (name, type, opts, material, x, y, z) => {
        const mesh = type === "sphere" ? B.MeshBuilder.CreateSphere(name, opts, scene) : B.MeshBuilder.CreateCylinder(name, opts, scene);
        mesh.position.set(x, y, z); mesh.material = material; return mesh;
      };
      const torso = make("torso", "cylinder", { height: 1.05, diameterTop: 0.64, diameterBottom: 0.82, tessellation: 8 }, armor, 0, 1.35, 0);
      const head = make("head", "sphere", { diameter: 0.48, segments: 16 }, skin, 0, 2.18, 0);
      const helmet = make("helmet", "sphere", { diameter: 0.54, segments: 12, slice: 0.55 }, dark, 0, 2.27, 0);
      helmet.scaling.y = 0.72;
      make("belt", "cylinder", { height: 0.14, diameter: 0.82, tessellation: 8 }, gold, 0, 0.93, 0);
      for (const side of [-1, 1]) {
        make("shoulder-" + side, "sphere", { diameter: 0.38, segments: 12 }, gold, side * 0.48, 1.72, 0);
        const arm = make("arm-" + side, "cylinder", { height: 0.82, diameter: 0.2, tessellation: 8 }, dark, side * 0.52, 1.22, 0);
        arm.rotation.z = side * -0.12;
        make("leg-" + side, "cylinder", { height: 0.85, diameter: 0.27, tessellation: 8 }, dark, side * 0.2, 0.48, 0);
        make("boot-" + side, "sphere", { diameter: 0.34, segments: 10 }, armor, side * 0.2, 0.12, 0.08).scaling.y = 0.65;
      }
      const sword = make("sword-blade", "cylinder", { height: 1.18, diameterTop: 0.015, diameterBottom: 0.12, tessellation: 4 }, gold, 0.83, 1.42, 0.05);
      sword.rotation.z = -0.18;
      make("sword-hilt", "cylinder", { height: 0.3, diameter: 0.07, tessellation: 6 }, dark, 0.83, 0.82, 0.05);
      status.textContent = "Prévia provisória — aguardando modelo Hunyuan3D";
      scene.onBeforeRenderObservable.add(() => {
        const t = performance.now() * 0.001;
        torso.position.y = 1.35 + Math.sin(t * 1.6) * 0.025;
        head.position.y = 2.18 + Math.sin(t * 1.6) * 0.025;
        helmet.position.y = 2.27 + Math.sin(t * 1.6) * 0.025;
      });
    }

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
  } catch (error) {
    status.textContent = "Visualizador 3D indisponível: " + error.message;
  }
}
boot();
