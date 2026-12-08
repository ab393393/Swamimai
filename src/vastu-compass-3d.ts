import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { VAASTU_ZONES, VAASTU_ZONE_MAP, type VaastuZoneId } from './vastu-compass-data';

export interface VaastuCompassOptions {
  mount: HTMLElement;
  initialZone?: VaastuZoneId;
  initialHeading?: number;
  onSelectZone?: (zoneId: VaastuZoneId) => void;
  onChangeHeading?: (headingDeg: number) => void;
}

export interface VaastuCompassController {
  selectZone: (zoneId: VaastuZoneId, rotateToZone?: boolean) => void;
  setHeading: (deg: number) => void;
  setShowFlows: (visible: boolean) => void;
  resetView: () => void;
  dispose: () => void;
}

const _vec3A = new THREE.Vector3();
const _vec3B = new THREE.Vector3();
const _quat = new THREE.Quaternion();
const _mat4 = new THREE.Matrix4();
const _scaleVec = new THREE.Vector3();

function shortestAngleDiffDeg(current: number, target: number): number {
  const a = ((current % 360) + 360) % 360;
  const b = ((target % 360) + 360) % 360;
  return ((b - a + 540) % 360) - 180;
}

function detectSoftwareGl(): boolean {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2') || probe.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    size * 0.12,
    size / 2,
    size / 2,
    size * 0.49,
  );
  grad.addColorStop(0, 'rgba(8, 6, 4, 0.85)');
  grad.addColorStop(0.5, 'rgba(8, 6, 4, 0.36)');
  grad.addColorStop(1, 'rgba(8, 6, 4, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createWoodTextures(maxAniso: number): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const size = 512;
  const cColor = document.createElement('canvas');
  const cBump = document.createElement('canvas');
  cColor.width = cBump.width = size;
  cColor.height = cBump.height = size;
  const ctxC = cColor.getContext('2d')!;
  const ctxB = cBump.getContext('2d')!;

  ctxC.fillStyle = '#3d291a';
  ctxC.fillRect(0, 0, size, size);
  ctxB.fillStyle = '#808080';
  ctxB.fillRect(0, 0, size, size);

  for (let y = 0; y < size; y += 2) {
    const wave = Math.sin(y * 0.08) * 18 + Math.cos(y * 0.023) * 28;
    const tone = Math.sin((y + wave) * 0.14) * 0.5 + 0.5;
    const r = Math.round(48 + tone * 26);
    const g = Math.round(31 + tone * 17);
    const b = Math.round(19 + tone * 11);
    ctxC.fillStyle = `rgb(${r},${g},${b})`;
    ctxC.fillRect(0, y, size, 2);

    const gVal = Math.round(115 + tone * 32);
    ctxB.fillStyle = `rgb(${gVal},${gVal},${gVal})`;
    ctxB.fillRect(0, y, size, 2);
  }

  const map = new THREE.CanvasTexture(cColor);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(2, 2);
  map.anisotropy = maxAniso;

  const bumpMap = new THREE.CanvasTexture(cBump);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(2, 2);
  bumpMap.anisotropy = maxAniso;

  return { map, bumpMap };
}

function createDialTextures(maxAniso: number): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const size = 2048;
  const cx = size / 2;
  const cy = size / 2;

  const cColor = document.createElement('canvas');
  const cBump = document.createElement('canvas');
  cColor.width = cBump.width = size;
  cColor.height = cBump.height = size;
  const ctx = cColor.getContext('2d')!;
  const ctxB = cBump.getContext('2d')!;

  // Warm honed pearl/travertine dial face
  const bg = ctx.createRadialGradient(cx, cy, size * 0.04, cx, cy, size * 0.5);
  bg.addColorStop(0, '#f7f1e3');
  bg.addColorStop(0.45, '#efe6d2');
  bg.addColorStop(0.84, '#e3d4b7');
  bg.addColorStop(1, '#cbb792');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);

  ctxB.fillStyle = '#909090';
  ctxB.fillRect(0, 0, size, size);

  // Subtle sunburst guilloche lines inside the dial
  ctx.save();
  ctx.translate(cx, cy);
  ctxB.save();
  ctxB.translate(cx, cy);
  for (let i = 0; i < 144; i++) {
    const a = (i * Math.PI * 2) / 144;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * size * 0.14, Math.sin(a) * size * 0.14);
    ctx.lineTo(Math.cos(a) * size * 0.42, Math.sin(a) * size * 0.42);
    ctx.strokeStyle = i % 2 === 0 ? 'rgba(130, 98, 45, 0.045)' : 'rgba(255, 252, 244, 0.14)';
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  // Concentric etched brass rings (both color & recessed bump)
  const rings = [
    { r: size * 0.478, w: 8, c: '#866124' },
    { r: size * 0.435, w: 4, c: '#9f7938' },
    { r: size * 0.398, w: 3, c: 'rgba(134, 97, 36, 0.72)' },
    { r: size * 0.328, w: 4, c: '#8f692a' },
    { r: size * 0.252, w: 3, c: 'rgba(134, 97, 36, 0.55)' },
    { r: size * 0.155, w: 4, c: '#866124' },
  ];
  for (const ring of rings) {
    ctx.beginPath();
    ctx.arc(0, 0, ring.r, 0, Math.PI * 2);
    ctx.strokeStyle = ring.c;
    ctx.lineWidth = ring.w;
    ctx.stroke();

    ctxB.beginPath();
    ctxB.arc(0, 0, ring.r, 0, Math.PI * 2);
    ctxB.strokeStyle = '#383838';
    ctxB.lineWidth = ring.w + 2;
    ctxB.stroke();
  }

  // Vaastu Purusha 9x9 subtle grid & 3x3 heavy lines inside central mandala
  const sqHalf = size * 0.175;
  ctx.strokeStyle = 'rgba(138, 100, 38, 0.24)';
  ctx.lineWidth = 2;
  const step9 = (sqHalf * 2) / 9;
  for (let i = 0; i <= 9; i++) {
    const p = -sqHalf + i * step9;
    ctx.beginPath();
    ctx.moveTo(p, -sqHalf);
    ctx.lineTo(p, sqHalf);
    ctx.moveTo(-sqHalf, p);
    ctx.lineTo(sqHalf, p);
    ctx.stroke();
  }

  ctx.strokeStyle = 'rgba(128, 88, 30, 0.62)';
  ctx.lineWidth = 4;
  ctxB.strokeStyle = '#404040';
  ctxB.lineWidth = 5;
  const step3 = (sqHalf * 2) / 3;
  for (let i = 0; i <= 3; i++) {
    const p = -sqHalf + i * step3;
    ctx.beginPath();
    ctx.moveTo(p, -sqHalf);
    ctx.lineTo(p, sqHalf);
    ctx.moveTo(-sqHalf, p);
    ctx.lineTo(sqHalf, p);
    ctx.stroke();

    ctxB.beginPath();
    ctxB.moveTo(p, -sqHalf);
    ctxB.lineTo(p, sqHalf);
    ctxB.moveTo(-sqHalf, p);
    ctxB.lineTo(sqHalf, p);
    ctxB.stroke();
  }

  // Degree tick marks every 2 degrees (crisp horological dial)
  for (let d = 0; d < 360; d += 2) {
    const rad = ((d - 90) * Math.PI) / 180;
    const is45 = d % 45 === 0;
    const is15 = d % 15 === 0;
    const is10 = d % 10 === 0;
    const innerR = size * (is45 ? 0.436 : is15 ? 0.445 : is10 ? 0.453 : 0.462);
    const outerR = size * 0.476;

    ctx.beginPath();
    ctx.moveTo(Math.cos(rad) * innerR, Math.sin(rad) * innerR);
    ctx.lineTo(Math.cos(rad) * outerR, Math.sin(rad) * outerR);
    ctx.strokeStyle = is45 ? '#614114' : is15 ? '#7c5824' : 'rgba(92, 66, 30, 0.55)';
    ctx.lineWidth = is45 ? 6 : is15 ? 3.5 : 1.5;
    ctx.stroke();

    if (is15) {
      ctxB.beginPath();
      ctxB.moveTo(Math.cos(rad) * innerR, Math.sin(rad) * innerR);
      ctxB.lineTo(Math.cos(rad) * outerR, Math.sin(rad) * outerR);
      ctxB.strokeStyle = '#2d2d2d';
      ctxB.lineWidth = is45 ? 6 : 3;
      ctxB.stroke();
    }
  }

  // Directional labels, Sanskrit deities, and degree numbers
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctxB.textAlign = 'center';
  ctxB.textBaseline = 'middle';

  for (const z of VAASTU_ZONES) {
    if (z.id === 'CENTER') continue;
    const angleRad = ((z.angleDeg - 90) * Math.PI) / 180;
    ctx.save();
    ctx.rotate(angleRad + Math.PI / 2);
    ctxB.save();
    ctxB.rotate(angleRad + Math.PI / 2);

    ctx.fillStyle = z.id === 'N' ? '#9e2a1b' : '#231910';
    ctx.font = '700 48px "Comfortaa", "Quicksand", sans-serif';
    ctx.fillText(z.shortLabel, 0, -size * 0.365);

    ctxB.fillStyle = '#363636';
    ctxB.font = '700 48px "Comfortaa", "Quicksand", sans-serif';
    ctxB.fillText(z.shortLabel, 0, -size * 0.365);

    ctx.fillStyle = '#735327';
    ctx.font = '600 22px "Quicksand", sans-serif';
    ctx.fillText(z.sanskrit.toUpperCase(), 0, -size * 0.292);

    ctx.fillStyle = '#5c4220';
    ctx.font = '700 22px "Quicksand", sans-serif';
    ctx.fillText(`${z.angleDeg}°`, 0, -size * 0.415);

    ctx.restore();
    ctxB.restore();
  }

  ctx.restore();
  ctxB.restore();

  const map = new THREE.CanvasTexture(cColor);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = maxAniso;

  const bumpMap = new THREE.CanvasTexture(cBump);
  bumpMap.anisotropy = maxAniso;

  return { map, bumpMap };
}

function createLabelSprite(title: string, sub: string, accentHex: string): THREE.Sprite {
  const w = 360;
  const h = 104;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  // Clean chamfered card plate
  ctx.fillStyle = 'rgba(22, 18, 14, 0.9)';
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(4, 4, w - 8, h - 8, 12);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#fbf6ec';
  ctx.font = '700 26px "Comfortaa", "Quicksand", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(title, w / 2, h * 0.38);

  ctx.fillStyle = accentHex;
  ctx.font = '600 18px "Quicksand", sans-serif';
  ctx.fillText(sub.toUpperCase(), w / 2, h * 0.71);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({
    map: tex,
    transparent: true,
    depthWrite: false,
    depthTest: false,
  });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(1.48, 0.43, 1);
  sprite.renderOrder = 10;
  sprite.userData._tex = tex;
  sprite.userData._mat = mat;
  return sprite;
}

function createOctagonPlinthGeometry(radius: number, depth: number): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4 + Math.PI / 8;
    const x = Math.cos(a) * radius;
    const y = Math.sin(a) * radius;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.07,
    bevelSize: 0.08,
    bevelSegments: 4,
  });
  geo.rotateX(-Math.PI / 2);
  return geo;
}

function createSectorWedgeGeometry(
  innerR: number,
  outerR: number,
  arcAngle: number,
  depth: number,
): THREE.ExtrudeGeometry {
  const half = arcAngle / 2;
  const shape = new THREE.Shape();
  shape.absarc(0, 0, outerR, -half, half, false);
  shape.lineTo(Math.cos(half) * innerR, Math.sin(half) * innerR);
  shape.absarc(0, 0, innerR, half, -half, true);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.014,
    bevelSize: 0.014,
    bevelSegments: 2,
    curveSegments: 24,
  });
  geo.rotateX(-Math.PI / 2);
  return geo;
}

function createBrassBezelGeometry(): THREE.LatheGeometry {
  const pts = [
    new THREE.Vector2(2.68, -0.02),
    new THREE.Vector2(2.98, -0.02),
    new THREE.Vector2(3.04, 0.06),
    new THREE.Vector2(3.01, 0.14),
    new THREE.Vector2(2.94, 0.21),
    new THREE.Vector2(2.89, 0.3),
    new THREE.Vector2(2.77, 0.34),
    new THREE.Vector2(2.69, 0.31),
    new THREE.Vector2(2.66, 0.23),
    new THREE.Vector2(2.66, 0.07),
    new THREE.Vector2(2.68, -0.02),
  ];
  const geo = new THREE.LatheGeometry(pts, 96);
  geo.computeTangents();
  return geo;
}

function createLotusPetalGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.quadraticCurveTo(0.11, 0.14, 0.065, 0.3);
  shape.quadraticCurveTo(0.02, 0.39, 0, 0.43);
  shape.quadraticCurveTo(-0.02, 0.39, -0.065, 0.3);
  shape.quadraticCurveTo(-0.11, 0.14, 0, 0);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.018,
    bevelEnabled: true,
    bevelThickness: 0.006,
    bevelSize: 0.006,
    bevelSegments: 2,
    curveSegments: 16,
  });
  geo.rotateX(-Math.PI / 2);
  return geo;
}

function createFiligreeNeedleGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, 1.62);
  shape.lineTo(0.15, 0.15);
  shape.lineTo(0.09, -0.25);
  shape.lineTo(0.13, -1.36);
  shape.lineTo(0, -1.16);
  shape.lineTo(-0.13, -1.36);
  shape.lineTo(-0.09, -0.25);
  shape.lineTo(-0.15, 0.15);
  shape.closePath();

  // Skeletonized diamond window inside northern blade
  const hole = new THREE.Path();
  hole.moveTo(0, 1.15);
  hole.lineTo(0.055, 0.42);
  hole.lineTo(0, 0.16);
  hole.lineTo(-0.055, 0.42);
  hole.closePath();
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.032,
    bevelEnabled: true,
    bevelThickness: 0.01,
    bevelSize: 0.008,
    bevelSegments: 2,
  });
  geo.rotateX(-Math.PI / 2);
  return geo;
}

function createCardinalFinialGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(-0.16, 0);
  shape.lineTo(-0.08, 0.18);
  shape.lineTo(0, 0.36);
  shape.lineTo(0.08, 0.18);
  shape.lineTo(0.16, 0);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.06,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.012,
    bevelSegments: 2,
  });
  geo.rotateX(-Math.PI / 2);
  return geo;
}

export function mountVaastuCompass3D(options: VaastuCompassOptions): VaastuCompassController {
  const { mount, initialZone = 'NE', initialHeading = 0, onSelectZone, onChangeHeading } = options;
  const motionQuery = matchMedia('(prefers-reduced-motion: reduce)');
  const isSoftwareGl = detectSoftwareGl();

  const renderer = new THREE.WebGLRenderer({
    antialias: !isSoftwareGl,
    alpha: false,
    powerPreference: 'high-performance',
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.shadowMap.enabled = !isSoftwareGl;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.style.display = 'block';
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  renderer.domElement.setAttribute('aria-label', 'Interactive 3D Vaastu Directional Energy Compass');
  mount.innerHTML = '';
  mount.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const bgColor = new THREE.Color('#14110e');
  scene.background = bgColor;
  scene.fog = new THREE.FogExp2('#14110e', 0.036);

  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.035).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 1.15;
  pmremGenerator.dispose();

  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 60);
  const defaultCamPos = new THREE.Vector3(0, 4.9, 5.4);
  const defaultTarget = new THREE.Vector3(0, 0.25, 0);
  camera.position.copy(defaultCamPos);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.copy(defaultTarget);
  controls.enableDamping = !isSoftwareGl;
  controls.dampingFactor = 0.065;
  controls.enablePan = false;
  controls.minDistance = 4.0;
  controls.maxDistance = 10.5;
  controls.minPolarAngle = 0.16;
  controls.maxPolarAngle = Math.PI / 2 - 0.12;
  controls.update();

  // Studio 3-point + softbox lighting rig
  const hemiLight = new THREE.HemisphereLight('#f9f1df', '#3d2d1e', 0.9);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight('#fff1d0', 2.6);
  keyLight.position.set(5.2, 8.8, 4.6);
  keyLight.castShadow = !isSoftwareGl;
  keyLight.shadow.mapSize.set(2048, 2048);
  keyLight.shadow.camera.near = 1;
  keyLight.shadow.camera.far = 22;
  keyLight.shadow.camera.left = -4.6;
  keyLight.shadow.camera.right = 4.6;
  keyLight.shadow.camera.top = 4.6;
  keyLight.shadow.camera.bottom = -4.6;
  keyLight.shadow.bias = -0.0004;
  keyLight.shadow.normalBias = 0.018;
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight('#8ac0d8', 1.15);
  rimLight.position.set(-5.5, 4.2, -5.2);
  scene.add(rimLight);

  if (!isSoftwareGl) {
    RectAreaLightUniformsLib.init();
    const softboxRight = new THREE.RectAreaLight('#ffe8be', 4.5, 5, 3);
    softboxRight.position.set(5.5, 4.2, 2.0);
    softboxRight.lookAt(0, 0.4, 0);
    scene.add(softboxRight);

    const softboxLeft = new THREE.RectAreaLight('#d4e6f5', 3.0, 5, 3);
    softboxLeft.position.set(-5.5, 3.8, -1.5);
    softboxLeft.lookAt(0, 0.4, 0);
    scene.add(softboxLeft);
  }

  // Dynamic focal glow light tracking the selected directional sector
  const focusLight = new THREE.PointLight('#7ad0c8', 2.2, 4.5, 1.8);
  focusLight.position.set(0, 1.2, 0);
  scene.add(focusLight);

  const disposables: Array<{ dispose: () => void }> = [envTex];
  const register = <T extends { dispose: () => void }>(item: T): T => {
    disposables.push(item);
    return item;
  };

  const maxAniso = renderer.capabilities.getMaxAnisotropy();

  // Contact shadow disc grounded under pedestal
  const shadowTex = register(createContactShadowTexture());
  const shadowGeo = register(new THREE.PlaneGeometry(8.8, 8.8));
  const shadowMat = register(
    new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.78,
    }),
  );
  const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = 0.002;
  scene.add(shadowPlane);

  // Subtle architectural dark slate table floor with engraved compass aura ring
  const floorGeo = register(new THREE.CircleGeometry(22, 64));
  const floorMat = register(
    new THREE.MeshStandardMaterial({
      color: '#171310',
      roughness: 0.88,
      metalness: 0.12,
    }),
  );
  const floorMesh = new THREE.Mesh(floorGeo, floorMat);
  floorMesh.rotation.x = -Math.PI / 2;
  floorMesh.receiveShadow = true;
  scene.add(floorMesh);

  const compassRoot = new THREE.Group();
  scene.add(compassRoot);

  // Rotating mandala dial assembly (rotates clockwise around True Earth directions as user turns)
  const dialAssembly = new THREE.Group();
  dialAssembly.rotation.y = THREE.MathUtils.degToRad(initialHeading);
  compassRoot.add(dialAssembly);

  // 1. Carved Rose-Teak Octagonal Base Plinth with procedural wood grain & bump
  const wood = createWoodTextures(maxAniso);
  register(wood.map);
  register(wood.bumpMap);

  const lowerPlinthGeo = register(createOctagonPlinthGeometry(3.48, 0.16));
  const woodMat = register(
    new THREE.MeshStandardMaterial({
      map: wood.map,
      bumpMap: wood.bumpMap,
      bumpScale: 0.015,
      roughness: 0.62,
      metalness: 0.06,
    }),
  );
  const lowerPlinth = new THREE.Mesh(lowerPlinthGeo, woodMat);
  lowerPlinth.position.y = 0.07;
  lowerPlinth.castShadow = true;
  lowerPlinth.receiveShadow = true;
  compassRoot.add(lowerPlinth);

  const upperPlinthGeo = register(createOctagonPlinthGeometry(3.16, 0.15));
  const upperPlinth = new THREE.Mesh(upperPlinthGeo, woodMat);
  upperPlinth.position.y = 0.25;
  upperPlinth.castShadow = true;
  upperPlinth.receiveShadow = true;
  compassRoot.add(upperPlinth);

  // Machined antique brass trim & bright burnished gold accent materials
  const brassMat = register(
    new THREE.MeshPhysicalMaterial({
      color: '#d4a652',
      metalness: 0.94,
      roughness: 0.2,
      anisotropy: 0.82,
      clearcoat: 0.4,
      clearcoatRoughness: 0.18,
    }),
  );
  const darkBronzeMat = register(
    new THREE.MeshPhysicalMaterial({
      color: '#6b4e24',
      metalness: 0.9,
      roughness: 0.34,
      anisotropy: 0.65,
    }),
  );

  // 8 brass corner foot studs seated on the floor around the octagon plinth
  const studGeo = register(new THREE.CylinderGeometry(0.14, 0.18, 0.09, 20));
  const studInst = new THREE.InstancedMesh(studGeo, brassMat, 8);
  studInst.castShadow = true;
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4 + Math.PI / 8;
    _vec3A.set(Math.cos(a) * 3.18, 0.045, Math.sin(a) * 3.18);
    _quat.identity();
    _scaleVec.set(1, 1, 1);
    _mat4.compose(_vec3A, _quat, _scaleVec);
    studInst.setMatrixAt(i, _mat4);
  }
  studInst.computeBoundingSphere();
  compassRoot.add(studInst);

  // 2. Stepped Antique Brass Housing Bezel + 120 Knurled Rim Ridges + 8 Cardinal Finials
  const bezelGeo = register(createBrassBezelGeometry());
  const bezelMesh = new THREE.Mesh(bezelGeo, brassMat);
  bezelMesh.position.y = 0.36;
  bezelMesh.castShadow = true;
  bezelMesh.receiveShadow = true;
  compassRoot.add(bezelMesh);

  // 120 crisp machined knurling ribs along the outer brass rim
  const ribGeo = register(new THREE.BoxGeometry(0.035, 0.11, 0.055));
  const knurlCount = 120;
  const knurlInst = new THREE.InstancedMesh(ribGeo, darkBronzeMat, knurlCount);
  for (let i = 0; i < knurlCount; i++) {
    const a = (i * Math.PI * 2) / knurlCount;
    _vec3A.set(Math.cos(a) * 3.01, 0.455, Math.sin(a) * 3.01);
    _quat.setFromAxisAngle(_vec3B.set(0, 1, 0), -a);
    _scaleVec.set(1, 1, 1);
    _mat4.compose(_vec3A, _quat, _scaleVec);
    knurlInst.setMatrixAt(i, _mat4);
  }
  knurlInst.computeBoundingSphere();
  compassRoot.add(knurlInst);

  // 8 directional outer brass crown finials seated on the rotating dial collar
  const finialGeo = register(createCardinalFinialGeometry());
  const finialInst = new THREE.InstancedMesh(finialGeo, brassMat, 8);
  finialInst.castShadow = true;
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    _vec3A.set(Math.cos(a) * 2.66, 0.44, Math.sin(a) * 2.66);
    _quat.setFromAxisAngle(_vec3B.set(0, 1, 0), -a + Math.PI / 2);
    const sc = i % 2 === 0 ? 0.92 : 0.72;
    _scaleVec.set(sc, 1, sc);
    _mat4.compose(_vec3A, _quat, _scaleVec);
    finialInst.setMatrixAt(i, _mat4);
  }
  finialInst.computeBoundingSphere();
  dialAssembly.add(finialInst);

  // Stationary Fixed Brass "Your Direction" Lubber Index Chevron mounted on front (-Z) rim
  const lubberGroup = new THREE.Group();
  lubberGroup.position.set(0, 0.7, -2.86);
  compassRoot.add(lubberGroup);

  const lubberShape = new THREE.Shape();
  lubberShape.moveTo(-0.18, 0.16);
  lubberShape.lineTo(0.18, 0.16);
  lubberShape.lineTo(0.11, -0.05);
  lubberShape.lineTo(0, -0.34);
  lubberShape.lineTo(-0.11, -0.05);
  lubberShape.closePath();
  const lubberGeo = register(
    new THREE.ExtrudeGeometry(lubberShape, {
      depth: 0.045,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.01,
      bevelSegments: 2,
    }),
  );
  lubberGeo.rotateX(Math.PI / 2);
  const lubberMesh = new THREE.Mesh(lubberGeo, brassMat);
  lubberMesh.castShadow = true;
  lubberGroup.add(lubberMesh);

  const lubberJewelGeo = register(new THREE.OctahedronGeometry(0.055, 0));
  const lubberJewelMat = register(
    new THREE.MeshPhysicalMaterial({
      color: '#e6b84d',
      emissive: '#b57b1c',
      emissiveIntensity: 0.55,
      roughness: 0.12,
      metalness: 0.25,
      clearcoat: 1.0,
    }),
  );
  const lubberJewel = new THREE.Mesh(lubberJewelGeo, lubberJewelMat);
  lubberJewel.position.set(0, 0.03, 0.04);
  lubberGroup.add(lubberJewel);

  // 3. Engraved Travertine & Brass Dial Plate with Relief Bump Map
  const dialTex = createDialTextures(maxAniso);
  register(dialTex.map);
  register(dialTex.bumpMap);

  const dialGeo = register(new THREE.CylinderGeometry(2.67, 2.67, 0.05, 96));
  const dialMat = register(
    new THREE.MeshStandardMaterial({
      map: dialTex.map,
      bumpMap: dialTex.bumpMap,
      bumpScale: 0.018,
      roughness: 0.5,
      metalness: 0.1,
    }),
  );
  const dialMesh = new THREE.Mesh(dialGeo, dialMat);
  dialMesh.position.y = 0.4;
  dialMesh.receiveShadow = true;
  dialAssembly.add(dialMesh);

  // 8 delicate radial brass filigree divider ribs inlaid on the dial face
  const dividerGeo = register(new THREE.BoxGeometry(1.76, 0.022, 0.024));
  const dividerInst = new THREE.InstancedMesh(dividerGeo, brassMat, 8);
  dividerInst.castShadow = true;
  for (let i = 0; i < 8; i++) {
    const a = ((i * 45 + 22.5) * Math.PI) / 180;
    const midR = 1.78;
    _vec3A.set(Math.cos(a) * midR, 0.436, Math.sin(a) * midR);
    _quat.setFromAxisAngle(_vec3B.set(0, 1, 0), -a);
    _scaleVec.set(1, 1, 1);
    _mat4.compose(_vec3A, _quat, _scaleVec);
    dividerInst.setMatrixAt(i, _mat4);
  }
  dividerInst.computeBoundingSphere();
  dialAssembly.add(dividerInst);

  // 4. Interactive Beveled Sector Wedges + Claw-Set Faceted Gemstone Nodes
  interface SectorVisual {
    id: VaastuZoneId;
    group: THREE.Group;
    anchor: THREE.Object3D;
    wedgeMat: THREE.MeshPhysicalMaterial;
    gemMat: THREE.MeshPhysicalMaterial;
    gemMesh: THREE.Mesh;
    haloMat: THREE.MeshBasicMaterial;
    lift: number;
  }

  const sectorMap = new Map<VaastuZoneId, SectorVisual>();
  const clickables: THREE.Object3D[] = [];
  const wedgeGeo = register(
    createSectorWedgeGeometry(0.95, 2.28, THREE.MathUtils.degToRad(39), 0.03),
  );
  const colletGeo = register(new THREE.CylinderGeometry(0.14, 0.18, 0.05, 20));
  const prongGeo = register(new THREE.BoxGeometry(0.024, 0.11, 0.024));
  const gemGeo = register(new THREE.IcosahedronGeometry(0.115, 0));
  const haloGeo = register(new THREE.RingGeometry(0.15, 0.24, 32));
  haloGeo.rotateX(-Math.PI / 2);

  for (const zone of VAASTU_ZONES) {
    if (zone.id === 'CENTER') continue;
    const group = new THREE.Group();
    const dirRad = THREE.MathUtils.degToRad(zone.angleDeg);
    const rotY = Math.PI / 2 - dirRad;
    group.rotation.y = rotY;
    group.position.y = 0.43;

    const baseColor = new THREE.Color(zone.hex);
    const accentColor = new THREE.Color(zone.accentHex);

    const wedgeMat = register(
      new THREE.MeshPhysicalMaterial({
        color: baseColor,
        emissive: baseColor,
        emissiveIntensity: 0.1,
        roughness: 0.28,
        metalness: 0.15,
        clearcoat: 0.85,
        clearcoatRoughness: 0.12,
        transparent: true,
        opacity: 0.36,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
      }),
    );
    const wedgeMesh = new THREE.Mesh(wedgeGeo, wedgeMat);
    wedgeMesh.layers.enable(1);
    wedgeMesh.userData.zoneId = zone.id;
    wedgeMesh.receiveShadow = true;
    group.add(wedgeMesh);

    const colletMesh = new THREE.Mesh(colletGeo, brassMat);
    colletMesh.position.set(2.47, 0.03, 0);
    colletMesh.layers.enable(1);
    colletMesh.userData.zoneId = zone.id;
    colletMesh.castShadow = true;
    group.add(colletMesh);

    // 4 jewel prongs around the mineral stone
    for (let p = 0; p < 4; p++) {
      const pa = (p * Math.PI) / 2 + Math.PI / 4;
      const prong = new THREE.Mesh(prongGeo, brassMat);
      prong.position.set(2.47 + Math.cos(pa) * 0.11, 0.075, Math.sin(pa) * 0.11);
      group.add(prong);
    }

    const gemMat = register(
      new THREE.MeshPhysicalMaterial({
        color: accentColor,
        emissive: baseColor,
        emissiveIntensity: 0.35,
        roughness: 0.08,
        metalness: 0.08,
        clearcoat: 1.0,
        ior: 1.85,
        iridescence: 0.42,
      }),
    );
    const gemMesh = new THREE.Mesh(gemGeo, gemMat);
    gemMesh.position.set(2.47, 0.15, 0);
    gemMesh.layers.enable(1);
    gemMesh.userData.zoneId = zone.id;
    gemMesh.castShadow = true;
    group.add(gemMesh);

    const haloMat = register(
      new THREE.MeshBasicMaterial({
        color: accentColor,
        transparent: true,
        opacity: 0.15,
        depthWrite: false,
      }),
    );
    const haloMesh = new THREE.Mesh(haloGeo, haloMat);
    haloMesh.position.set(2.47, 0.015, 0);
    group.add(haloMesh);

    const anchor = new THREE.Object3D();
    anchor.position.set(1.9, 0.3, 0);
    group.add(anchor);

    dialAssembly.add(group);
    clickables.push(wedgeMesh, colletMesh, gemMesh);

    sectorMap.set(zone.id, {
      id: zone.id,
      group,
      anchor,
      wedgeMat,
      gemMat,
      gemMesh,
      haloMat,
      lift: zone.id === initialZone ? 1 : 0,
    });
  }

  // 5. Sacred 16-Petal Golden Lotus Collar & Interactive Brahmasthan Core
  const centerZone = VAASTU_ZONE_MAP.CENTER;
  const centerGroup = new THREE.Group();
  centerGroup.position.y = 0.435;
  dialAssembly.add(centerGroup);

  const petalGeo = register(createLotusPetalGeometry());
  const petalInst = new THREE.InstancedMesh(petalGeo, brassMat, 16);
  petalInst.castShadow = true;
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI * 2) / 16;
    _vec3A.set(Math.cos(a) * 0.56, 0.012, Math.sin(a) * 0.56);
    _quat.setFromAxisAngle(_vec3B.set(0, 1, 0), -a + Math.PI / 2);
    _scaleVec.set(0.85, 1, 0.85);
    _mat4.compose(_vec3A, _quat, _scaleVec);
    petalInst.setMatrixAt(i, _mat4);
  }
  petalInst.computeBoundingSphere();
  centerGroup.add(petalInst);

  const centerRingGeo = register(new THREE.TorusGeometry(0.62, 0.028, 18, 64));
  centerRingGeo.rotateX(Math.PI / 2);
  const centerRing = new THREE.Mesh(centerRingGeo, brassMat);
  centerRing.position.y = 0.015;
  centerGroup.add(centerRing);

  const centerPadGeo = register(new THREE.CylinderGeometry(0.59, 0.62, 0.032, 48));
  const centerWedgeMat = register(
    new THREE.MeshPhysicalMaterial({
      color: centerZone.hex,
      emissive: centerZone.hex,
      emissiveIntensity: 0.18,
      roughness: 0.25,
      metalness: 0.22,
      clearcoat: 0.85,
      transparent: true,
      opacity: 0.48,
    }),
  );
  const centerPadMesh = new THREE.Mesh(centerPadGeo, centerWedgeMat);
  centerPadMesh.layers.enable(1);
  centerPadMesh.userData.zoneId = 'CENTER';
  centerGroup.add(centerPadMesh);

  const centerGemGeo = register(new THREE.SphereGeometry(0.19, 32, 20, 0, Math.PI * 2, 0, Math.PI / 2));
  const centerGemMat = register(
    new THREE.MeshPhysicalMaterial({
      color: centerZone.accentHex,
      emissive: centerZone.hex,
      emissiveIntensity: 0.35,
      roughness: 0.08,
      metalness: 0.06,
      clearcoat: 1.0,
      ior: 1.75,
    }),
  );
  const centerDome = new THREE.Mesh(centerGemGeo, centerGemMat);
  centerDome.position.y = 0.018;
  centerDome.layers.enable(1);
  centerDome.userData.zoneId = 'CENTER';
  centerDome.castShadow = true;
  centerGroup.add(centerDome);

  const centerHaloMat = register(
    new THREE.MeshBasicMaterial({
      color: centerZone.accentHex,
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
    }),
  );
  const centerHalo = new THREE.Mesh(haloGeo, centerHaloMat);
  centerHalo.scale.set(2.2, 1, 2.2);
  centerHalo.position.y = 0.018;
  centerGroup.add(centerHalo);
  clickables.push(centerPadMesh, centerDome);

  const centerAnchor = new THREE.Object3D();
  centerAnchor.position.set(0, 0.38, 0);
  centerGroup.add(centerAnchor);

  sectorMap.set('CENTER', {
    id: 'CENTER',
    group: centerGroup,
    anchor: centerAnchor,
    wedgeMat: centerWedgeMat,
    gemMat: centerGemMat,
    gemMesh: centerDome,
    haloMat: centerHaloMat,
    lift: initialZone === 'CENTER' ? 1 : 0,
  });

  // 6. Detailed Miniature Architectural Courtyard Home Plan Overlay (Rotates with Facing Angle)
  const houseGroup = new THREE.Group();
  houseGroup.position.y = 0.47;
  compassRoot.add(houseGroup);

  const wallShape = new THREE.Shape();
  wallShape.moveTo(-1.12, -1.12);
  wallShape.lineTo(1.12, -1.12);
  wallShape.lineTo(1.12, 1.12);
  wallShape.lineTo(-1.12, 1.12);
  wallShape.closePath();

  const innerHole = new THREE.Path();
  innerHole.moveTo(-1.05, -1.05);
  innerHole.lineTo(-1.05, 1.05);
  innerHole.lineTo(1.05, 1.05);
  innerHole.lineTo(1.05, -1.05);
  innerHole.closePath();
  wallShape.holes.push(innerHole);

  const wallGeo = register(
    new THREE.ExtrudeGeometry(wallShape, {
      depth: 0.08,
      bevelEnabled: true,
      bevelThickness: 0.01,
      bevelSize: 0.008,
      bevelSegments: 2,
    }),
  );
  wallGeo.rotateX(-Math.PI / 2);
  const wallMat = register(
    new THREE.MeshPhysicalMaterial({
      color: '#f8f2e4',
      roughness: 0.28,
      metalness: 0.12,
      clearcoat: 0.5,
      transparent: true,
      opacity: 0.62,
    }),
  );
  const wallMesh = new THREE.Mesh(wallGeo, wallMat);
  wallMesh.castShadow = true;
  houseGroup.add(wallMesh);

  // Architectural 3x3 internal partition grid wireframe on top of home perimeter
  const gridPts: number[] = [];
  for (let i = -1; i <= 1; i += 2) {
    const p = i * 0.36;
    gridPts.push(p, 0.01, -1.05, p, 0.01, 1.05);
    gridPts.push(-1.05, 0.01, p, 1.05, 0.01, p);
  }
  const gridGeo = register(new THREE.BufferGeometry());
  gridGeo.setAttribute('position', new THREE.Float32BufferAttribute(gridPts, 3));
  const gridMat = register(
    new THREE.LineBasicMaterial({
      color: '#e6c57f',
      transparent: true,
      opacity: 0.52,
    }),
  );
  houseGroup.add(new THREE.LineSegments(gridGeo, gridMat));

  // Grand Portico Entrance (-Z front of house footprint) with twin brass pillars + glowing threshold sill
  const sillGeo = register(new THREE.BoxGeometry(0.64, 0.05, 0.2));
  const sillMat = register(
    new THREE.MeshStandardMaterial({
      color: '#e8bf68',
      emissive: '#c88c2b',
      emissiveIntensity: 0.5,
      roughness: 0.22,
      metalness: 0.85,
    }),
  );
  const sillMesh = new THREE.Mesh(sillGeo, sillMat);
  sillMesh.position.set(0, 0.03, -1.16);
  houseGroup.add(sillMesh);

  const pillarGeo = register(new THREE.CylinderGeometry(0.038, 0.046, 0.2, 16));
  for (const px of [-0.25, 0.25]) {
    const col = new THREE.Mesh(pillarGeo, brassMat);
    col.position.set(px, 0.11, -1.18);
    col.castShadow = true;
    houseGroup.add(col);
  }
  const lintelGeo = register(new THREE.BoxGeometry(0.66, 0.04, 0.14));
  const lintel = new THREE.Mesh(lintelGeo, brassMat);
  lintel.position.set(0, 0.22, -1.18);
  lintel.castShadow = true;
  houseGroup.add(lintel);

  // 7. Counterbalanced Skeletonized Brass & Enamel Magnetic North Needle + Ruby Pivot Cap
  const needleGroup = new THREE.Group();
  needleGroup.position.y = 0.64;
  dialAssembly.add(needleGroup);

  const needleGeo = register(createFiligreeNeedleGeometry());
  const needleBaseMat = register(
    new THREE.MeshPhysicalMaterial({
      color: '#cfa14e',
      metalness: 0.92,
      roughness: 0.2,
      clearcoat: 0.4,
    }),
  );
  const needleMesh = new THREE.Mesh(needleGeo, needleBaseMat);
  needleMesh.castShadow = true;
  needleGroup.add(needleMesh);

  // Crimson enameled North blade inlay on top of brass needle
  const tipShape = new THREE.Shape();
  tipShape.moveTo(0, 1.56);
  tipShape.lineTo(0.095, 0.16);
  tipShape.lineTo(0, 0.06);
  tipShape.lineTo(-0.095, 0.16);
  tipShape.closePath();
  const tipGeo = register(
    new THREE.ExtrudeGeometry(tipShape, {
      depth: 0.015,
      bevelEnabled: false,
    }),
  );
  tipGeo.rotateX(-Math.PI / 2);
  const tipMat = register(
    new THREE.MeshPhysicalMaterial({
      color: '#b83220',
      emissive: '#6e160c',
      emissiveIntensity: 0.25,
      roughness: 0.15,
      metalness: 0.35,
      clearcoat: 1.0,
    }),
  );
  const tipMesh = new THREE.Mesh(tipGeo, tipMat);
  tipMesh.position.y = 0.032;
  needleGroup.add(tipMesh);

  const hubCollarGeo = register(new THREE.CylinderGeometry(0.11, 0.135, 0.075, 24));
  const hubCollar = new THREE.Mesh(hubCollarGeo, brassMat);
  hubCollar.position.y = 0.022;
  needleGroup.add(hubCollar);

  const rubyGeo = register(new THREE.SphereGeometry(0.075, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2));
  const rubyMat = register(
    new THREE.MeshPhysicalMaterial({
      color: '#d94836',
      emissive: '#8f1b0d',
      emissiveIntensity: 0.4,
      roughness: 0.08,
      metalness: 0.1,
      clearcoat: 1.0,
    }),
  );
  const rubyCap = new THREE.Mesh(rubyGeo, rubyMat);
  rubyCap.position.y = 0.058;
  needleGroup.add(rubyCap);

  // Optical glass watch-crystal cover with specular rim (sorted cleanly above dial)
  const glassGeo = register(new THREE.CylinderGeometry(2.65, 2.65, 0.018, 72));
  const glassMat = register(
    new THREE.MeshPhysicalMaterial({
      color: '#ffffff',
      roughness: 0.06,
      metalness: 0,
      clearcoat: 1.0,
      reflectivity: 0.9,
      transparent: true,
      opacity: 0.11,
      depthWrite: false,
    }),
  );
  const glassMesh = new THREE.Mesh(glassGeo, glassMat);
  glassMesh.position.y = 0.72;
  glassMesh.renderOrder = 4;
  compassRoot.add(glassMesh);

  // 8. 3D Directional Pranic Energy Flow Streams + Instanced Glowing Energy Motes
  const flowGroup = new THREE.Group();
  dialAssembly.add(flowGroup);

  const flowPaths: Array<{ curve: THREE.CatmullRomCurve3; color: THREE.Color; speed: number }> = [
    // Primary Ishanya (NE) -> Center -> Nairutya (SW) Pranic Flow
    {
      curve: new THREE.CatmullRomCurve3([
        new THREE.Vector3(1.65, 0.76, -1.65),
        new THREE.Vector3(0.82, 1.16, -0.82),
        new THREE.Vector3(0, 1.24, 0),
        new THREE.Vector3(-0.82, 1.06, 0.82),
        new THREE.Vector3(-1.55, 0.74, 1.55),
      ]),
      color: new THREE.Color('#70e0d6'),
      speed: 0.25,
    },
    // Sunrise East -> Center -> Sunset West Thermal Solar Flow
    {
      curve: new THREE.CatmullRomCurve3([
        new THREE.Vector3(2.22, 0.76, 0),
        new THREE.Vector3(1.1, 1.08, 0.1),
        new THREE.Vector3(0, 1.18, 0),
        new THREE.Vector3(-1.1, 0.98, -0.08),
        new THREE.Vector3(-2.12, 0.72, 0),
      ]),
      color: new THREE.Color('#f7c768'),
      speed: 0.21,
    },
    // Geomagnetic North -> Center -> South Stream
    {
      curve: new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.76, -2.22),
        new THREE.Vector3(-0.1, 1.08, -1.1),
        new THREE.Vector3(0, 1.18, 0),
        new THREE.Vector3(0.08, 0.98, 1.1),
        new THREE.Vector3(0, 0.72, 2.12),
      ]),
      color: new THREE.Color('#6dc2df'),
      speed: 0.19,
    },
  ];

  for (const stream of flowPaths) {
    const tubeGeo = register(new THREE.TubeGeometry(stream.curve, 64, 0.015, 8, false));
    const tubeMat = register(
      new THREE.MeshBasicMaterial({
        color: stream.color,
        transparent: true,
        opacity: 0.45,
        depthWrite: false,
      }),
    );
    const tube = new THREE.Mesh(tubeGeo, tubeMat);
    tube.renderOrder = 5;
    flowGroup.add(tube);
  }

  const motesPerPath = 12;
  const totalMotes = flowPaths.length * motesPerPath;
  const moteGeo = register(new THREE.SphereGeometry(0.04, 12, 12));
  const moteMat = register(
    new THREE.MeshBasicMaterial({
      color: '#ffffff',
      transparent: true,
      opacity: 0.96,
    }),
  );
  const moteInstances = new THREE.InstancedMesh(moteGeo, moteMat, totalMotes);
  moteInstances.frustumCulled = false;
  moteInstances.renderOrder = 6;
  flowGroup.add(moteInstances);

  let mInit = 0;
  for (const stream of flowPaths) {
    for (let i = 0; i < motesPerPath; i++) {
      moteInstances.setColorAt(mInit++, stream.color);
    }
  }
  if (moteInstances.instanceColor) moteInstances.instanceColor.needsUpdate = true;

  // Ensure initial matrices are up to date for initial badge placement
  dialAssembly.updateMatrixWorld(true);

  // Floating 3D Callout Badge above active sector
  let activeZone: VaastuZoneId = initialZone;
  let activeLabelZone: VaastuZoneId | null = null;
  let calloutSprite: THREE.Sprite | null = null;

  const syncCalloutSprite = (zoneId: VaastuZoneId) => {
    if (activeLabelZone === zoneId && calloutSprite) return;
    activeLabelZone = zoneId;
    if (calloutSprite) {
      scene.remove(calloutSprite);
      (calloutSprite.userData._tex as THREE.Texture)?.dispose();
      (calloutSprite.userData._mat as THREE.Material)?.dispose();
      calloutSprite = null;
    }
    const z = VAASTU_ZONE_MAP[zoneId];
    const sec = sectorMap.get(zoneId);
    if (!z || !sec) return;
    sec.anchor.getWorldPosition(_vec3A);
    calloutSprite = createLabelSprite(`${z.name} · ${z.sanskrit}`, z.quality, z.accentHex);
    calloutSprite.position.set(_vec3A.x, _vec3A.y + 0.56, _vec3A.z);
    scene.add(calloutSprite);
    focusLight.color.set(z.accentHex);
    focusLight.position.set(_vec3A.x, 1.35, _vec3A.z);
  };

  syncCalloutSprite(activeZone);

  // Interaction & animation state
  let hoveredZone: VaastuZoneId | null = null;
  let targetHeadingDeg = ((initialHeading % 360) + 360) % 360;
  let currentHeadingDeg = targetHeadingDeg;
  let needleDragOffset = 0;
  let showFlows = true;
  let resettingCamera = false;
  let disposed = false;
  let frameId = 0;
  let inView = true;
  let lastNow = performance.now();
  let simTime = 0;

  const raycaster = new THREE.Raycaster();
  raycaster.layers.set(1);
  const pointerNdc = new THREE.Vector2();
  let lastHoverCheck = 0;
  let pointerDownPos = { x: 0, y: 0 };

  const updatePointer = (e: PointerEvent) => {
    const rect = renderer.domElement.getBoundingClientRect();
    if (!rect.width || !rect.height) return false;
    pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    return true;
  };

  const pickZone = (e: PointerEvent): VaastuZoneId | null => {
    if (!updatePointer(e)) return null;
    raycaster.setFromCamera(pointerNdc, camera);
    const hits = raycaster.intersectObjects(clickables, false);
    if (!hits.length) return null;
    return (hits[0].object.userData.zoneId as VaastuZoneId) ?? null;
  };

  const onPointerMove = (e: PointerEvent) => {
    if (e.pointerType === 'touch') return;
    const now = performance.now();
    if (now - lastHoverCheck < 45) return;
    lastHoverCheck = now;
    hoveredZone = pickZone(e);
    renderer.domElement.style.cursor = hoveredZone ? 'pointer' : 'grab';
  };

  const onPointerDown = (e: PointerEvent) => {
    pointerDownPos = { x: e.clientX, y: e.clientY };
    resettingCamera = false;
  };

  const onPointerUp = (e: PointerEvent) => {
    const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
    if (dist > 6) return;
    const hit = pickZone(e);
    if (hit) {
      activeZone = hit;
      syncCalloutSprite(hit);
      if (hit !== 'CENTER') {
        const z = VAASTU_ZONE_MAP[hit];
        if (z) {
          targetHeadingDeg = z.angleDeg;
          onChangeHeading?.(z.angleDeg);
        }
      }
      onSelectZone?.(hit);
    }
  };

  const onControlsStart = () => {
    resettingCamera = false;
    renderer.domElement.style.cursor = 'grabbing';
  };
  const onControlsEnd = () => {
    renderer.domElement.style.cursor = hoveredZone ? 'pointer' : 'grab';
  };

  renderer.domElement.addEventListener('pointermove', onPointerMove, { passive: true });
  renderer.domElement.addEventListener('pointerdown', onPointerDown, { passive: true });
  renderer.domElement.addEventListener('pointerup', onPointerUp, { passive: true });
  controls.addEventListener('start', onControlsStart);
  controls.addEventListener('end', onControlsEnd);

  function resize() {
    const w = Math.max(1, mount.clientWidth);
    const h = Math.max(1, mount.clientHeight);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(mount);
  resize();

  function stepAnimation(dt: number) {
    const reduced = motionQuery.matches;
    if (!reduced) simTime += dt;

    // Shortest-angle smooth compass dial rotation toward the user's facing heading
    const headingDelta = shortestAngleDiffDeg(currentHeadingDeg, targetHeadingDeg);
    const smoothStep = reduced ? headingDelta : headingDelta * (1 - Math.exp(-7.5 * dt));
    currentHeadingDeg += smoothStep;
    dialAssembly.rotation.y = THREE.MathUtils.degToRad(currentHeadingDeg);

    // Subtle liquid-damped magnetic inertia on the True North needle as the dial swings
    const targetInertia = reduced
      ? 0
      : THREE.MathUtils.clamp(-(smoothStep / Math.max(dt, 0.008)) * 0.0014, -0.18, 0.18);
    needleDragOffset = THREE.MathUtils.damp(needleDragOffset, targetInertia, 8, dt);
    needleGroup.rotation.y =
      needleDragOffset + (reduced ? 0 : Math.sin(simTime * 1.15) * 0.014);

    // Track active sector's rotated world coordinate for callout badge & spotlight
    const secActive = sectorMap.get(activeZone);
    if (secActive) {
      secActive.anchor.getWorldPosition(_vec3A);
      focusLight.position.set(_vec3A.x, 1.35, _vec3A.z);
      if (calloutSprite) {
        const bob = reduced ? 0 : Math.sin(simTime * 2.1) * 0.035;
        calloutSprite.position.set(_vec3A.x, _vec3A.y + 0.56 + bob, _vec3A.z);
      }
    }

    // Smooth damped elevation & faceted gemstone spin/glow for each Vaastu sector
    for (const [id, sector] of sectorMap) {
      const target = id === activeZone ? 1 : id === hoveredZone ? 0.55 : 0;
      sector.lift = THREE.MathUtils.damp(sector.lift, target, 8, dt);

      const baseY = id === 'CENTER' ? 0.435 : 0.43;
      sector.group.position.y = baseY + sector.lift * 0.055;
      sector.wedgeMat.opacity = 0.22 + sector.lift * 0.62;
      sector.wedgeMat.emissiveIntensity = 0.08 + sector.lift * 0.85;
      sector.gemMat.emissiveIntensity = 0.24 + sector.lift * 1.45;
      sector.haloMat.opacity = 0.1 + sector.lift * 0.68;
      if (id !== 'CENTER' && !reduced) {
        sector.gemMesh.rotation.y = simTime * (0.45 + sector.lift * 0.9);
      }
    }

    // Flowing Pranic motes along 3D curves
    flowGroup.visible = showFlows;
    if (showFlows) {
      let mIdx = 0;
      for (const stream of flowPaths) {
        for (let i = 0; i < motesPerPath; i++) {
          const offset = i / motesPerPath;
          const t = (offset + (reduced ? 0.25 : simTime * stream.speed)) % 1;
          stream.curve.getPointAt(t, _vec3A);
          const pulse = Math.sin(t * Math.PI);
          const s = 0.52 + pulse * 0.82;
          _scaleVec.set(s, s, s);
          _quat.identity();
          _mat4.compose(_vec3A, _quat, _scaleVec);
          moteInstances.setMatrixAt(mIdx++, _mat4);
        }
      }
      moteInstances.instanceMatrix.needsUpdate = true;
    }

    // Smooth camera preset reset
    if (resettingCamera) {
      camera.position.x = THREE.MathUtils.damp(camera.position.x, defaultCamPos.x, 6, dt);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, defaultCamPos.y, 6, dt);
      camera.position.z = THREE.MathUtils.damp(camera.position.z, defaultCamPos.z, 6, dt);
      controls.target.x = THREE.MathUtils.damp(controls.target.x, defaultTarget.x, 6, dt);
      controls.target.y = THREE.MathUtils.damp(controls.target.y, defaultTarget.y, 6, dt);
      controls.target.z = THREE.MathUtils.damp(controls.target.z, defaultTarget.z, 6, dt);
      if (camera.position.distanceTo(_vec3B.copy(defaultCamPos)) < 0.02) {
        camera.position.copy(defaultCamPos);
        controls.target.copy(defaultTarget);
        resettingCamera = false;
      }
    }

    controls.update();
  }

  function afterDraw(cb: () => void) {
    const gl = renderer.getContext() as WebGL2RenderingContext;
    if (typeof gl.fenceSync !== 'function') {
      frameId = window.setTimeout(cb, 80);
      return;
    }
    const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    const poll = () => {
      if (disposed) return;
      const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
      if (state === gl.UNSIGNALED) {
        frameId = window.setTimeout(poll, 5);
      } else {
        if (sync) gl.deleteSync(sync);
        frameId = window.setTimeout(cb, 80);
      }
    };
    frameId = window.setTimeout(poll, 5);
  }

  function tick() {
    if (disposed || document.hidden || !inView) {
      frameId = 0;
      return;
    }
    const now = performance.now();
    const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
    lastNow = now;
    stepAnimation(dt);
    renderer.render(scene, camera);

    if (isSoftwareGl) afterDraw(tick);
    else frameId = requestAnimationFrame(tick);
  }

  function startLoop() {
    if (disposed || frameId || document.hidden || !inView) return;
    lastNow = performance.now();
    tick();
  }

  const onVisibilityChange = () => {
    if (document.hidden && frameId) {
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      frameId = 0;
    } else if (!document.hidden) {
      startLoop();
    }
  };
  document.addEventListener('visibilitychange', onVisibilityChange);
  const viewObserver =
    'IntersectionObserver' in window
      ? new IntersectionObserver(
          ([entry]) => {
            inView = entry.isIntersecting;
            if (!inView && frameId) {
              cancelAnimationFrame(frameId);
              clearTimeout(frameId);
              frameId = 0;
            } else if (inView && !document.hidden) {
              startLoop();
            }
          },
          { rootMargin: '200px 0px' },
        )
      : undefined;
  viewObserver?.observe(mount);

  if (!isSoftwareGl) renderer.compile(scene, camera);
  startLoop();

  return {
    selectZone(zoneId: VaastuZoneId, rotateToZone = false) {
      activeZone = zoneId;
      syncCalloutSprite(zoneId);
      if (rotateToZone && zoneId !== 'CENTER') {
        const z = VAASTU_ZONE_MAP[zoneId];
        if (z) targetHeadingDeg = z.angleDeg;
      }
      if (!frameId) startLoop();
    },
    setHeading(deg: number) {
      targetHeadingDeg = ((deg % 360) + 360) % 360;
      if (!frameId) startLoop();
    },
    setShowFlows(visible: boolean) {
      showFlows = visible;
      if (!frameId) startLoop();
    },
    resetView() {
      resettingCamera = true;
      if (!frameId) startLoop();
    },
    dispose() {
      disposed = true;
      if (frameId) {
        cancelAnimationFrame(frameId);
        clearTimeout(frameId);
        frameId = 0;
      }
      if (calloutSprite) {
        scene.remove(calloutSprite);
        (calloutSprite.userData._tex as THREE.Texture)?.dispose();
        (calloutSprite.userData._mat as THREE.Material)?.dispose();
        calloutSprite = null;
      }
      document.removeEventListener('visibilitychange', onVisibilityChange);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      controls.removeEventListener('start', onControlsStart);
      controls.removeEventListener('end', onControlsEnd);
      resizeObserver.disconnect();
      viewObserver?.disconnect();
      controls.dispose();
      for (const item of disposables) item.dispose();
      renderer.dispose();
      mount.innerHTML = '';
    },
  };
}
