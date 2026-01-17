// =====================
// CENA
// =====================
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x050505);

// =====================
// CÂMERA
// =====================
const camera = new THREE.PerspectiveCamera(
  60,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.set(14, 10, 18);
camera.lookAt(0, 5, 0);

// =====================
// RENDER
// =====================
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// =====================
// LUZES
// =====================
scene.add(new THREE.AmbientLight(0xffffff, 0.6));
const dirLight = new THREE.DirectionalLight(0xffffff, 1);
dirLight.position.set(10, 15, 10);
scene.add(dirLight);

// =====================
// CONTROLES
// =====================
const velA = document.getElementById("velA");
const velB = document.getElementById("velB");
const velC = document.getElementById("velC");
const velD = document.getElementById("velD");
const velP = document.getElementById("velP");

// =====================
// EIXO A – BASE
// =====================
const eixoA = new THREE.Object3D();
scene.add(eixoA);

const base = new THREE.Mesh(
  new THREE.CylinderGeometry(4, 4, 0.6, 32),
  new THREE.MeshStandardMaterial({ color: 0x333333 })
);
eixoA.add(base);

const colunaA = new THREE.Mesh(
  new THREE.CylinderGeometry(0.25, 0.25, 3, 16),
  new THREE.MeshStandardMaterial({ color: 0xffaa00 })
);
colunaA.position.y = 1.5;
eixoA.add(colunaA);

// =====================
// SUPORTE LATERAL
// =====================
const suporte = new THREE.Object3D();
suporte.position.y = 3;
eixoA.add(suporte);

const suporteBarra = new THREE.Mesh(
  new THREE.BoxGeometry(3, 0.4, 0.4),
  new THREE.MeshStandardMaterial({ color: 0x666666 })
);
suporteBarra.position.x = 1.5;
suporte.add(suporteBarra);

// =====================
// EIXO B – BRAÇO
// =====================
const eixoB = new THREE.Object3D();
eixoB.position.x = 3;
suporte.add(eixoB);

const rolamentoB = new THREE.Mesh(
  new THREE.CylinderGeometry(0.3, 0.3, 0.4, 16),
  new THREE.MeshStandardMaterial({ color: 0xaaaaaa })
);
rolamentoB.rotation.z = Math.PI / 2;
eixoB.add(rolamentoB);

const barraB = new THREE.Mesh(
  new THREE.BoxGeometry(0.5, 7, 0.5),
  new THREE.MeshStandardMaterial({ color: 0x00aaff })
);
barraB.position.y = 3.5;
eixoB.add(barraB);

// =====================
// EIXO C – ANEL
// =====================
const eixoC = new THREE.Object3D();
eixoC.position.y = 7;
eixoB.add(eixoC);

const rolamentoC = new THREE.Mesh(
  new THREE.CylinderGeometry(0.25, 0.25, 0.4, 16),
  new THREE.MeshStandardMaterial({ color: 0xaaaaaa })
);
eixoC.add(rolamentoC);

const anel = new THREE.Mesh(
  new THREE.TorusGeometry(2.5, 0.25, 16, 100),
  new THREE.MeshStandardMaterial({ color: 0xffffff })
);
eixoC.add(anel);

// =====================
// EIXO D – ASSENTOS
// =====================
const eixoD = new THREE.Object3D();
eixoC.add(eixoD);

const assentos = [];

for (let i = 0; i < 6; i++) {
  const suporteAnel = new THREE.Object3D();
  const ang = (i / 6) * Math.PI * 2;

  suporteAnel.position.set(
    Math.cos(ang) * 2.5,
    0,
    Math.sin(ang) * 2.5
  );
  eixoD.add(suporteAnel);

  const pivotAssento = new THREE.Object3D();
  suporteAnel.add(pivotAssento);

  const barraAssento = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.06, 1.2, 12),
    new THREE.MeshStandardMaterial({ color: 0xff3333 })
  );
  barraAssento.position.y = -0.6;
  pivotAssento.add(barraAssento);

  const assento = new THREE.Mesh(
    new THREE.BoxGeometry(0.6, 0.4, 0.6),
    new THREE.MeshStandardMaterial({ color: 0xff5555 })
  );
  assento.position.y = -1.2;
  pivotAssento.add(assento);

  assentos.push({
    pivot: pivotAssento,
    offset: Math.random() * Math.PI * 2
  });
}

// =====================
// ANIMAÇÃO
// =====================
let t = 0;
function animate() {
  requestAnimationFrame(animate);
  t += 0.01;

  eixoA.rotation.y += parseFloat(velA.value);
  eixoB.rotation.z = Math.sin(t) * parseFloat(velB.value);
  eixoC.rotation.y += parseFloat(velC.value);
  eixoD.rotation.y += parseFloat(velD.value);

  assentos.forEach(a => {
    a.pivot.rotation.z =
      Math.sin(t + a.offset) * parseFloat(velP.value);
  });

  renderer.render(scene, camera);
}

animate();

// =====================
// RESIZE
// =====================
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
