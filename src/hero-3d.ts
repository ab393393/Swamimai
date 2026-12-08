import * as THREE from 'three';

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

function createMoteTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255, 249, 234, 1)');
  grad.addColorStop(0.35, 'rgba(244, 224, 178, 0.52)');
  grad.addColorStop(1, 'rgba(244, 224, 178, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function mountHero3D(root: HTMLElement): () => void {
  const host = root.closest<HTMLElement>('.practice-hero') || root;
  const canvas = root.querySelector<HTMLCanvasElement>('canvas');
  const photoImg = root.querySelector<HTMLImageElement>('.hero-photo img');
  const toggle = host.querySelector<HTMLButtonElement>('.aura-toggle');
  const motionQuery = matchMedia('(prefers-reduced-motion: reduce)');

  if (!canvas) return () => {};

  const isSoftwareGl = detectSoftwareGl();
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch {
    return () => {};
  }

  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 1.5));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 30);
  camera.position.set(0, 0, 6);

  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const textures: THREE.Texture[] = [];

  // 1. Soft sunlit diagonal shafts filtering from the right window
  const beamUniforms = {
    uTime: { value: 0 },
    uPointer: { value: new THREE.Vector2(0, 0) },
  };
  const beamGeo = new THREE.PlaneGeometry(14, 9);
  const beamMat = new THREE.ShaderMaterial({
    uniforms: beamUniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec2 uPointer;
      varying vec2 vUv;

      void main() {
        vec2 uv = vUv;
        // Diagonal shaft coordinate slanted from upper-right window toward lower-left
        float diag = (uv.x - 0.85) * 0.8 + (uv.y - 0.95) * -0.55;
        float sway = sin(uTime * 0.28) * 0.04 + uPointer.x * 0.03;

        float shaft1 = exp(-pow((diag + 0.18 + sway) * 5.2, 2.0));
        float shaft2 = exp(-pow((diag + 0.46 - sway * 0.7) * 4.4, 2.0));
        float shaft3 = exp(-pow((diag + 0.74 + sway * 0.5) * 3.8, 2.0));

        float shimmer = 0.82 + 0.18 * sin(uv.x * 8.0 + uTime * 0.45 + sin(uv.y * 5.0 - uTime * 0.3));
        float verticalFade = smoothstep(0.05, 0.55, uv.y) * smoothstep(1.0, 0.65, uv.y);
        float rightBias = smoothstep(0.05, 0.85, uv.x);

        float intensity = (shaft1 * 0.52 + shaft2 * 0.38 + shaft3 * 0.25) * shimmer * verticalFade * rightBias;
        vec3 warmSun = vec3(1.0, 0.94, 0.82);

        gl_FragColor = vec4(warmSun, intensity * 0.22);
      }
    `,
  });
  geometries.push(beamGeo);
  materials.push(beamMat);
  const beamMesh = new THREE.Mesh(beamGeo, beamMat);
  beamMesh.position.set(0.3, 0.1, 0);
  scene.add(beamMesh);

  // 2. Drifting 3D golden sunlight motes across room depth
  const moteCount = 68;
  const motePositions = new Float32Array(moteCount * 3);
  const moteBase = new Float32Array(moteCount * 3);
  const moteSeeds = new Float32Array(moteCount);

  for (let i = 0; i < moteCount; i++) {
    const x = (Math.random() - 0.42) * 8.5;
    const y = (Math.random() - 0.5) * 5.2;
    const z = (Math.random() - 0.5) * 3.2;
    motePositions[i * 3] = x;
    motePositions[i * 3 + 1] = y;
    motePositions[i * 3 + 2] = z;
    moteBase[i * 3] = x;
    moteBase[i * 3 + 1] = y;
    moteBase[i * 3 + 2] = z;
    moteSeeds[i] = Math.random() * Math.PI * 2;
  }

  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePositions, 3));
  const moteTexture = createMoteTexture();
  textures.push(moteTexture);
  const moteMat = new THREE.PointsMaterial({
    map: moteTexture,
    size: 0.11,
    transparent: true,
    opacity: 0.62,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  geometries.push(moteGeo);
  materials.push(moteMat);
  const motes = new THREE.Points(moteGeo, moteMat);
  scene.add(motes);

  // 3. Subtle expanding warm light ripple on click
  const rippleUniforms = {
    uTime: { value: 0 },
    uCenter: { value: new THREE.Vector2(0, 0) },
    uStart: { value: -100 },
  };
  const rippleGeo = new THREE.PlaneGeometry(14, 9);
  const rippleMat = new THREE.ShaderMaterial({
    uniforms: rippleUniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      varying vec2 vPos;
      void main() {
        vPos = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec2 uCenter;
      uniform float uStart;
      varying vec2 vPos;

      void main() {
        float age = uTime - uStart;
        if (age < 0.0 || age > 2.4) discard;
        float dist = length(vPos - uCenter);
        float radius = age * 1.9;
        float ring = exp(-pow((dist - radius) * 5.2, 2.0));
        float fade = exp(-age * 1.35) * smoothstep(0.0, 0.12, age);
        gl_FragColor = vec4(1.0, 0.92, 0.76, ring * fade * 0.28);
      }
    `,
  });
  geometries.push(rippleGeo);
  materials.push(rippleMat);
  const rippleMesh = new THREE.Mesh(rippleGeo, rippleMat);
  rippleMesh.position.z = 0.5;
  scene.add(rippleMesh);

  const pointer = new THREE.Vector2(0, 0);
  const smoothPointer = new THREE.Vector2(0, 0);
  const raycaster = new THREE.Raycaster();
  const zPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -0.5);
  const hitPoint = new THREE.Vector3();

  let paused = false;
  let inView = true;
  let disposed = false;
  let simTime = 0;
  let lastNow = performance.now();
  let frameId = 0;

  function resize() {
    const w = Math.max(1, root.clientWidth);
    const h = Math.max(1, root.clientHeight);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  const onPointerMove = (e: PointerEvent) => {
    if (e.pointerType === 'touch') return;
    const rect = root.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  };

  const onPointerLeave = () => {
    pointer.set(0, 0);
  };

  const onPointerDown = (e: PointerEvent) => {
    const target = e.target as HTMLElement | null;
    if (target && target.closest('a, button')) return;
    const rect = root.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const ndc = new THREE.Vector2(
      ((e.clientX - rect.left) / rect.width) * 2 - 1,
      -((e.clientY - rect.top) / rect.height) * 2 + 1,
    );
    raycaster.setFromCamera(ndc, camera);
    if (raycaster.ray.intersectPlane(zPlane, hitPoint)) {
      rippleUniforms.uCenter.value.set(hitPoint.x, hitPoint.y);
      rippleUniforms.uStart.value = simTime;
    }
  };

  host.addEventListener('pointermove', onPointerMove, { passive: true });
  host.addEventListener('pointerleave', onPointerLeave, { passive: true });
  host.addEventListener('pointerdown', onPointerDown, { passive: true });

  const resizer = new ResizeObserver(resize);
  resizer.observe(root);
  resize();

  function stepScene(dt: number) {
    const active = !motionQuery.matches && !paused;
    if (active) simTime += dt;

    const damp = 1 - Math.exp(-dt * 4.0);
    smoothPointer.lerp(motionQuery.matches ? new THREE.Vector2(0, 0) : pointer, damp);

    beamUniforms.uTime.value = simTime;
    beamUniforms.uPointer.value.copy(smoothPointer);
    rippleUniforms.uTime.value = simTime;

    // Gentle parallax depth on background architectural photo
    if (photoImg) {
      if (motionQuery.matches || paused) {
        photoImg.style.transform = '';
      } else {
        const px = (-smoothPointer.x * 12).toFixed(2);
        const py = (smoothPointer.y * 8).toFixed(2);
        photoImg.style.transform = `scale(1.045) translate3d(${px}px, ${py}px, 0)`;
      }
    }

    // Drifting golden dust motes in 3D space
    const attr = moteGeo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < moteCount; i++) {
      const seed = moteSeeds[i];
      const bx = moteBase[i * 3];
      const by = moteBase[i * 3 + 1];
      const bz = moteBase[i * 3 + 2];

      const driftY = ((by + 2.6 + simTime * 0.085 + seed * 0.2) % 5.2) - 2.6;
      const swayX = bx + Math.sin(simTime * 0.35 + seed) * 0.24 - smoothPointer.x * (0.12 + bz * 0.04);
      const swayZ = bz + Math.cos(simTime * 0.28 + seed) * 0.16;
      attr.setXYZ(i, swayX, driftY, swayZ);
    }
    attr.needsUpdate = true;

    camera.position.x = smoothPointer.x * 0.22;
    camera.position.y = smoothPointer.y * 0.14;
    camera.lookAt(0, 0, 0);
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

  function renderFrame() {
    if (disposed) return;
    const now = performance.now();
    const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
    lastNow = now;
    stepScene(dt);
    renderer.render(scene, camera);

    if (motionQuery.matches || paused || document.hidden || !inView) {
      frameId = 0;
      return;
    }
    if (isSoftwareGl) afterDraw(renderFrame);
    else frameId = requestAnimationFrame(renderFrame);
  }

  function syncLoop() {
    if (disposed) return;
    if (toggle) toggle.hidden = motionQuery.matches;
    if (frameId) {
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      frameId = 0;
    }
    lastNow = performance.now();
    if (motionQuery.matches || paused || document.hidden || !inView) {
      stepScene(0.016);
      renderer.render(scene, camera);
      return;
    }
    renderFrame();
  }

  const onToggleClick = () => {
    paused = !paused;
    if (toggle) {
      const label = paused ? 'Resume background motion' : 'Pause background motion';
      toggle.setAttribute('aria-label', label);
      toggle.title = label;
      toggle.toggleAttribute('data-paused', paused);
    }
    syncLoop();
  };

  toggle?.addEventListener('click', onToggleClick);
  motionQuery.addEventListener('change', syncLoop);
  document.addEventListener('visibilitychange', syncLoop);

  const onContextLost = (e: Event) => {
    e.preventDefault();
    if (frameId) {
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      frameId = 0;
    }
  };
  const onContextRestored = () => syncLoop();
  canvas.addEventListener('webglcontextlost', onContextLost);
  canvas.addEventListener('webglcontextrestored', onContextRestored);
  const viewObserver =
      'IntersectionObserver' in window
      ? new IntersectionObserver(
            ([entry]) => {
              inView = entry.isIntersecting;
              syncLoop();
              },
                  { rootMargin: '150px 0px' },
        )
    : undefined;
  viewObserver?.observe(host);
  syncLoop();

  return () => {
    disposed = true;
    if (frameId) {
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
    }
    if (photoImg) photoImg.style.transform = '';
    resizer.disconnect();
    viewObserver?.disconnect();
    host.removeEventListener('pointermove', onPointerMove);
    host.removeEventListener('pointerleave', onPointerLeave);
    host.removeEventListener('pointerdown', onPointerDown);
    toggle?.removeEventListener('click', onToggleClick);
    motionQuery.removeEventListener('change', syncLoop);
    document.removeEventListener('visibilitychange', syncLoop);
    canvas.removeEventListener('webglcontextlost', onContextLost);
    canvas.removeEventListener('webglcontextrestored', onContextRestored);
    for (const g of geometries) g.dispose();
    for (const m of materials) m.dispose();
    for (const t of textures) t.dispose();
    renderer.dispose();
  };
}
