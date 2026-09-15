import * as THREE from './assets/three.module.min.js';
import { mergeVertices } from './assets/BufferGeometryUtils.js';
import { RoomEnvironment } from './assets/RoomEnvironment.js';

// Rounded, concave four-point stars with real volume and bevelled edges.
function starGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(0, 1.8);
  shape.bezierCurveTo(.28, .58, .58, .28, 1.8, 0);
  shape.bezierCurveTo(.58, -.28, .28, -.58, 0, -1.8);
  shape.bezierCurveTo(-.28, -.58, -.58, -.28, -1.8, 0);
  shape.bezierCurveTo(-.58, .28, -.28, .58, 0, 1.8);
  const opening = new THREE.Path();
  opening.moveTo(0, .92);
  opening.bezierCurveTo(-.15, .31, -.31, .15, -.92, 0);
  opening.bezierCurveTo(-.31, -.15, -.15, -.31, 0, -.92);
  opening.bezierCurveTo(.15, -.31, .31, -.15, .92, 0);
  opening.bezierCurveTo(.31, .15, .15, .31, 0, .92);
  shape.holes.push(opening);
  const geometry = new THREE.ExtrudeGeometry(shape, { depth: .38, bevelEnabled: true, bevelSegments: 10, steps: 1, bevelSize: .13, bevelThickness: .15, curveSegments: 48 });
  geometry.center();
  geometry.deleteAttribute('normal');
  geometry.deleteAttribute('uv');
  const smooth = mergeVertices(geometry);
  smooth.computeVertexNormals();
  geometry.dispose();
  return smooth;
}

const scenes = [];
const motion = () => window.portfolioMotion?.enabled ?? !matchMedia('(prefers-reduced-motion: reduce)').matches;
let tick = 0, frameId = 0, previousTime = 0;
const clamp = THREE.MathUtils.clamp;
const pointer = { x: 0, y: 0, smoothX: 0, smoothY: 0 };

function makeScene(container, section, recognition = false) {
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = .9;
  renderer.domElement.setAttribute('aria-hidden', 'true');
  container.replaceChildren(renderer.domElement);
  container.dataset.renderer = 'webgl';
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, .1, 100);
  camera.position.z = 10;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = pmrem.fromScene(room, .04);
  scene.environment = environment.texture;
  room.dispose();
  pmrem.dispose();
  scene.add(new THREE.HemisphereLight(0xffffff, 0x6e3020, 1));
  const key = new THREE.DirectionalLight(0xffeee4, 3);
  key.position.set(-3, 4, 5); scene.add(key);
  const rim = new THREE.DirectionalLight(0xffffff, 4);
  rim.position.set(3, -2, 2); scene.add(rim);
  const orange = new THREE.MeshPhysicalMaterial({ color: '#d97757', metalness: .15, roughness: .12, transmission: .35, thickness: .7, ior: 1.45, clearcoat: 1, clearcoatRoughness: .08, envMapIntensity: 2.2, attenuationColor: '#d97757', attenuationDistance: 2 });
  const chrome = new THREE.MeshPhysicalMaterial({ color: '#e0dbd8', metalness: 1, roughness: .17, clearcoat: 1, envMapIntensity: 2 });
  const geometry = starGeometry();
  const meshes = (recognition ? [orange] : [orange, chrome, orange]).map(material => {
    const mesh = new THREE.Mesh(geometry, material); scene.add(mesh); return mesh;
  });
  const state = { container, section, recognition, renderer, scene, camera, meshes, visible: false, progress: .15, width: 1, height: 1 };
  const resize = () => {
    const { width, height } = container.getBoundingClientRect();
    state.width = Math.max(width, 1); state.height = Math.max(height, 1);
    renderer.setSize(state.width, state.height, false);
    camera.aspect = state.width / state.height; camera.updateProjectionMatrix();
    wake();
  };
  new ResizeObserver(resize).observe(container);
  new IntersectionObserver(entries => { state.visible = entries[0].isIntersecting; wake(); }, { rootMargin: '100px' }).observe(container);
  renderer.domElement.addEventListener('webglcontextlost', e => {
    e.preventDefault(); state.visible = false; container.dataset.renderer = 'fallback'; fallback(container, recognition);
  });
  scenes.push(state); resize();
  return state;
}

function render(time) {
  frameId = 0;
  const dt = Math.min((time - previousTime) / 1000 || 0, .05);
  previousTime = time;
  const moving = motion();
  if (moving) tick += dt;
  pointer.smoothX += ((moving ? pointer.x : 0) - pointer.smoothX) * .075;
  pointer.smoothY += ((moving ? pointer.y : 0) - pointer.smoothY) * .075;
  for (const s of scenes) {
    if (!s.visible || document.hidden) continue;
    const rect = s.section.getBoundingClientRect();
    const target = moving ? clamp((innerHeight - rect.top) / (innerHeight + rect.height), 0, 1) : .25;
    s.progress += (target - s.progress) * (moving ? .08 : 1);
    const p = s.progress;
    const aspect = s.width / s.height;
    const narrow = aspect < 1;
    if (s.recognition) {
      const star = s.meshes[0];
      star.position.set(pointer.smoothX * .22, Math.sin(tick * .5) * .1, 0);
      star.rotation.set(.3 + pointer.smoothY * .4, -.4 + p * 2.6 + pointer.smoothX * .65, .2 + tick * .07);
      star.scale.setScalar(narrow ? 1.15 : 1.45);
    } else {
      const angle = p * Math.PI * 1.35;
      const spread = narrow ? .55 : Math.min(aspect * 2, 4.3);
      s.meshes.forEach((star, i) => {
        const phase = angle + i * Math.PI;
        const satellite = i === 2;
        star.position.set(
          satellite ? Math.sin(angle * 1.3) * spread * .7 : Math.cos(phase) * spread,
          satellite ? -2.35 + p * 1.4 : Math.sin(phase) * (narrow ? 2.05 : 1.35),
          satellite ? -2 : Math.sin(phase) * 1.1
        );
        star.rotation.set(.2 + Math.sin(phase) * .3 + pointer.smoothY * .25, Math.sin(phase + tick * .2) * .6 + pointer.smoothX * .45, -.3 + phase * .5 + tick * .06);
        star.scale.setScalar(satellite ? .4 : narrow ? .48 : .94);
      });
    }
    s.renderer.render(s.scene, s.camera);
  }
  if (moving && !document.hidden && scenes.some(s => s.visible)) frameId = requestAnimationFrame(render);
}
function wake() { if (!frameId) frameId = requestAnimationFrame(render); }
addEventListener('pointermove', e => { pointer.x = e.clientX / innerWidth * 2 - 1; pointer.y = e.clientY / innerHeight * 2 - 1; if (motion()) wake(); }, { passive: true });
addEventListener('scroll', () => { if (motion()) wake(); }, { passive: true });
addEventListener('portfolio-motion', wake);
document.addEventListener('visibilitychange', wake);

// A single existing render keeps fallback downloads small on devices without WebGL.
function fallback(container, recognition) {
  const poster = document.createElement('img');
  poster.src = recognition ? 'assets/star-fallback.webp' : 'assets/stars-fallback.webp';
  poster.alt = ''; poster.className = 'star-fallback';
  container.replaceChildren(poster);
}
const intro = document.getElementById('intro-stars');
try { makeScene(intro, document.querySelector('.intro')); }
catch { intro.dataset.renderer = 'fallback'; fallback(intro, false); }
const recognition = document.getElementById('recognition-star');
const lazy = new IntersectionObserver(entries => {
  if (!entries.some(e => e.isIntersecting)) return;
  lazy.disconnect();
  try { makeScene(recognition, document.querySelector('.recognition-stage'), true); }
  catch { recognition.dataset.renderer = 'fallback'; fallback(recognition, true); }
}, { rootMargin: '700px' });
lazy.observe(recognition);
