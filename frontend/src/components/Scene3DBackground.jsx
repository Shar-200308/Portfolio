import { useEffect, useRef } from "react";
import * as THREE from "three";
import "./Scene3DBackground.css";

const MODE_TARGETS = {
  welcome: {
    desktopPos: [0, 0.15, -2.4],
    mobilePos: [0, 0.35, -3.4],
    scale: 1.05,
    gridY: -3.6,
    gridOpacity: 0.2,
    coreSpeed: 0.45,
    accentHex: 0xa78bfa,
  },
  home: {
    desktopPos: [2.35, 0.1, -1.6],
    mobilePos: [0, 1.4, -3.4],
    scale: 1.0,
    gridY: -3.3,
    gridOpacity: 0.22,
    coreSpeed: 0.38,
    accentHex: 0x818cf8,
  },
  about: {
    desktopPos: [-4.4, 1.5, -5.6],
    mobilePos: [0, 2.5, -6.2],
    scale: 0.72,
    gridY: -4.1,
    gridOpacity: 0.1,
    coreSpeed: 0.25,
    accentHex: 0xa78bfa,
  },
  skills: {
    desktopPos: [4.5, 1.6, -5.8],
    mobilePos: [0, 2.5, -6.4],
    scale: 0.68,
    gridY: -4.2,
    gridOpacity: 0.11,
    coreSpeed: 0.3,
    accentHex: 0x60a5fa,
  },
  projects: {
    desktopPos: [4.4, -1.3, -5.4],
    mobilePos: [0, 2.6, -6.2],
    scale: 0.72,
    gridY: -4.0,
    gridOpacity: 0.11,
    coreSpeed: 0.28,
    accentHex: 0x7c3aed,
  },
  certificate: {
    desktopPos: [-4.3, -1.2, -5.6],
    mobilePos: [0, 2.5, -6.2],
    scale: 0.7,
    gridY: -4.1,
    gridOpacity: 0.1,
    coreSpeed: 0.24,
    accentHex: 0x38bdf8,
  },
  contact: {
    desktopPos: [4.4, 1.3, -5.5],
    mobilePos: [0, 2.5, -6.2],
    scale: 0.7,
    gridY: -4.0,
    gridOpacity: 0.12,
    coreSpeed: 0.26,
    accentHex: 0x6366f1,
  },
};

function createStarSpriteTexture() {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const gradient = ctx.createRadialGradient(
    size / 2,
    size / 2,
    2,
    size / 2,
    size / 2,
    size / 2
  );
  gradient.addColorStop(0, "rgba(255, 255, 255, 1)");
  gradient.addColorStop(0.35, "rgba(196, 181, 253, 0.85)");
  gradient.addColorStop(0.7, "rgba(96, 165, 250, 0.25)");
  gradient.addColorStop(1, "rgba(0, 0, 0, 0)");

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function Scene3DBackground({ mode = "home", warping = false }) {
  const containerRef = useRef(null);
  const modeRef = useRef(mode);
  const warpingRef = useRef(warping);
  const renderOnceRef = useRef(null);

  useEffect(() => {
    modeRef.current = mode;
    renderOnceRef.current?.();
  }, [mode]);

  useEffect(() => {
    warpingRef.current = warping;
  }, [warping]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReducedMotion = motionQuery.matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return undefined;
    }

    const getBounds = () => ({
      width: Math.max(window.innerWidth, 1),
      height: Math.max(window.innerHeight, 1),
    });

    const { width: initW, height: initH } = getBounds();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(initW, initH);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.className = "scene3d-canvas";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x080912, 0.036);

    const camera = new THREE.PerspectiveCamera(48, initW / initH, 0.1, 100);
    camera.position.set(0, 0.2, 7.6);

    // Studio lighting for crisp tactile matte & metallic 3D surfaces (no glass)
    const ambientLight = new THREE.AmbientLight(0xdbeafe, 0.75);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xc4b5fd, 2.2);
    keyLight.position.set(5, 6, 7);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x60a5fa, 18, 30, 1.5);
    rimLight.position.set(-5, -2.5, 4);
    scene.add(rimLight);

    const accentPoint = new THREE.PointLight(0x7c3aed, 22, 28, 1.4);
    accentPoint.position.set(4, 3, 4);
    scene.add(accentPoint);

    // Sculpted 3D core assembly
    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    const coreGeom = new THREE.IcosahedronGeometry(1.38, 0);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x161936,
      metalness: 0.78,
      roughness: 0.3,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeom, coreMat);
    coreGroup.add(coreMesh);

    const cageBaseGeom = new THREE.IcosahedronGeometry(1.74, 1);
    const cageEdgesGeom = new THREE.EdgesGeometry(cageBaseGeom);
    cageBaseGeom.dispose();
    const cageMat = new THREE.LineBasicMaterial({
      color: 0xa78bfa,
      transparent: true,
      opacity: 0.45,
    });
    const cageMesh = new THREE.LineSegments(cageEdgesGeom, cageMat);
    coreGroup.add(cageMesh);

    const innerBaseGeom = new THREE.OctahedronGeometry(1.98, 0);
    const innerEdgesGeom = new THREE.EdgesGeometry(innerBaseGeom);
    innerBaseGeom.dispose();
    const innerMat = new THREE.LineBasicMaterial({
      color: 0x60a5fa,
      transparent: true,
      opacity: 0.35,
    });
    const innerCage = new THREE.LineSegments(innerEdgesGeom, innerMat);
    coreGroup.add(innerCage);

    // Three solid metallic gyro rings
    const ringConfigs = [
      { radius: 2.3, tube: 0.045, color: 0x282c56, emissive: 0x5b21b6, rotX: 1.05, rotY: 0.4 },
      { radius: 2.75, tube: 0.036, color: 0x1e2b4a, emissive: 0x2563eb, rotX: -0.75, rotY: 1.1 },
      { radius: 3.18, tube: 0.026, color: 0x2c295c, emissive: 0x7c3aed, rotX: 0.35, rotY: -0.9 },
    ];

    const ringGeometries = [];
    const ringMaterials = [];
    const ringMeshes = ringConfigs.map((cfg) => {
      const geom = new THREE.TorusGeometry(cfg.radius, cfg.tube, 16, 84);
      const mat = new THREE.MeshStandardMaterial({
        color: cfg.color,
        emissive: cfg.emissive,
        emissiveIntensity: 0.32,
        metalness: 0.86,
        roughness: 0.24,
      });
      const mesh = new THREE.Mesh(geom, mat);
      mesh.rotation.set(cfg.rotX, cfg.rotY, 0);
      coreGroup.add(mesh);
      ringGeometries.push(geom);
      ringMaterials.push(mat);
      return mesh;
    });

    // Orbiting solid geometric satellite nodes
    const satOctGeom = new THREE.OctahedronGeometry(0.16, 0);
    const satBoxGeom = new THREE.BoxGeometry(0.22, 0.22, 0.22);
    const satMatViolet = new THREE.MeshStandardMaterial({
      color: 0xa78bfa,
      emissive: 0x6d28d9,
      emissiveIntensity: 0.45,
      metalness: 0.7,
      roughness: 0.25,
      flatShading: true,
    });
    const satMatCyan = new THREE.MeshStandardMaterial({
      color: 0x60a5fa,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.4,
      metalness: 0.72,
      roughness: 0.25,
      flatShading: true,
    });

    const satellites = Array.from({ length: 6 }, (_, index) => {
      const mesh = new THREE.Mesh(
        index % 2 === 0 ? satOctGeom : satBoxGeom,
        index % 2 === 0 ? satMatViolet : satMatCyan
      );
      coreGroup.add(mesh);
      return {
        mesh,
        radius: 2.35 + (index % 3) * 0.45,
        speed: 0.35 + index * 0.08,
        phase: (index * Math.PI * 2) / 6,
        tilt: (index % 2 === 0 ? 1 : -1) * (0.45 + index * 0.14),
      };
    });

    // 3D wireframe horizon terrain grid
    const gridGeom = new THREE.PlaneGeometry(46, 46, 38, 38);
    gridGeom.rotateX(-Math.PI / 2);
    const gridBasePositions = new Float32Array(gridGeom.attributes.position.array);
    const gridMat = new THREE.MeshBasicMaterial({
      color: 0x4f46e5,
      wireframe: true,
      transparent: true,
      opacity: 0.18,
    });
    const gridMesh = new THREE.Mesh(gridGeom, gridMat);
    gridMesh.position.set(0, -3.5, -8);
    scene.add(gridMesh);

    // Deep-space 3D particle starfield
    const starCount = 720;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i += 1) {
      starPositions[i * 3] = (Math.random() - 0.5) * 44;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 28;
      starPositions[i * 3 + 2] = Math.random() * 40 - 32;
    }
    const starGeom = new THREE.BufferGeometry();
    starGeom.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    const starTexture = createStarSpriteTexture();
    const starMat = new THREE.PointsMaterial({
      color: 0xdbeafe,
      size: 0.17,
      map: starTexture,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const starField = new THREE.Points(starGeom, starMat);
    scene.add(starField);

    const pointerTarget = { x: 0, y: 0 };
    const pointerSmooth = { x: 0, y: 0 };
    const dragState = {
      active: false,
      lastX: 0,
      lastY: 0,
      velX: 0,
      velY: 0,
      rotX: 0,
      rotY: 0,
    };

    const handlePointerMove = (event) => {
      const { width, height } = getBounds();
      pointerTarget.x = (event.clientX / width) * 2 - 1;
      pointerTarget.y = -((event.clientY / height) * 2 - 1);

      if (dragState.active) {
        const dx = event.clientX - dragState.lastX;
        const dy = event.clientY - dragState.lastY;
        dragState.velY = dx * 0.008;
        dragState.velX = dy * 0.008;
        dragState.rotY += dragState.velY;
        dragState.rotX += dragState.velX;
        dragState.lastX = event.clientX;
        dragState.lastY = event.clientY;
      }
    };

    const handlePointerDown = (event) => {
      if (event.button !== 0 || event.pointerType === "touch") return;
      const targetEl = event.target;
      if (
        targetEl instanceof Element &&
        targetEl.closest(
          "a, button, input, textarea, select, label, p, h1, h2, h3, span, .tilt3d-card, .contact-form, .navbar, .skills-view-toggle, .skill-orbit-stage"
        )
      ) {
        return;
      }
      dragState.active = true;
      dragState.lastX = event.clientX;
      dragState.lastY = event.clientY;
    };

    const handlePointerUp = () => {
      dragState.active = false;
    };

    let rafId = 0;
    let prevTime = performance.now();
    let elapsed = 0;
    let contextLost = false;
    const targetAccent = new THREE.Color();

    const applyStaticState = () => {
      const cfg = MODE_TARGETS[modeRef.current] || MODE_TARGETS.home;
      const isDesktop = window.innerWidth >= 900;
      const targetPos = isDesktop ? cfg.desktopPos : cfg.mobilePos;
      coreGroup.position.set(targetPos[0], targetPos[1], targetPos[2]);
      coreGroup.scale.setScalar(cfg.scale);
      gridMesh.position.y = cfg.gridY;
      gridMat.opacity = cfg.gridOpacity;
      accentPoint.color.setHex(cfg.accentHex);

      for (const sat of satellites) {
        const angle = sat.phase;
        sat.mesh.position.x = Math.cos(angle) * sat.radius;
        sat.mesh.position.y = Math.sin(angle * 1.2) * Math.sin(sat.tilt) * sat.radius * 0.65;
        sat.mesh.position.z = Math.sin(angle) * sat.radius;
      }
    };

    const renderStatic = () => {
      if (contextLost) return;
      applyStaticState();
      camera.lookAt(0, 0, -2);
      renderer.render(scene, camera);
    };

    const handleResize = () => {
      const { width, height } = getBounds();
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      if (prefersReducedMotion) {
        renderStatic();
      }
    };

    const handleMotionChange = (event) => {
      prefersReducedMotion = event.matches;
      window.cancelAnimationFrame(rafId);
      if (prefersReducedMotion) {
        renderStatic();
      } else {
        prevTime = performance.now();
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const handleContextLost = (event) => {
      event.preventDefault();
      contextLost = true;
      window.cancelAnimationFrame(rafId);
    };

    const handleContextRestored = () => {
      contextLost = false;
      prevTime = performance.now();
      if (prefersReducedMotion) {
        renderStatic();
      } else {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderOnceRef.current = () => {
      if (prefersReducedMotion) {
        renderStatic();
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    window.addEventListener("pointercancel", handlePointerUp, { passive: true });
    window.addEventListener("blur", handlePointerUp);
    window.addEventListener("resize", handleResize);
    motionQuery.addEventListener?.("change", handleMotionChange);
    renderer.domElement.addEventListener("webglcontextlost", handleContextLost);
    renderer.domElement.addEventListener("webglcontextrestored", handleContextRestored);

    applyStaticState();

    function renderFrame(now) {
      if (contextLost) return;
      const dt = Math.max(0, Math.min((now - prevTime) / 1000, 0.05));
      prevTime = now;
      elapsed += dt;

      const cfg = MODE_TARGETS[modeRef.current] || MODE_TARGETS.home;
      const isWarp = warpingRef.current;
      const isDesktop = window.innerWidth >= 900;
      const targetPos = isDesktop ? cfg.desktopPos : cfg.mobilePos;

      pointerSmooth.x += (pointerTarget.x - pointerSmooth.x) * 0.06;
      pointerSmooth.y += (pointerTarget.y - pointerSmooth.y) * 0.06;

      if (!dragState.active) {
        dragState.rotY += dragState.velY;
        dragState.rotX += dragState.velX;
        dragState.velX *= 0.92;
        dragState.velY *= 0.92;
      }

      const targetScale = isWarp ? cfg.scale * 1.45 : cfg.scale;
      const targetZ = isWarp ? targetPos[2] + 4.5 : targetPos[2];
      coreGroup.position.x += (targetPos[0] - coreGroup.position.x) * 0.05;
      coreGroup.position.y +=
        (targetPos[1] + Math.sin(elapsed * 1.1) * 0.12 - coreGroup.position.y) * 0.05;
      coreGroup.position.z += (targetZ - coreGroup.position.z) * 0.06;

      const nextScale = coreGroup.scale.x + (targetScale - coreGroup.scale.x) * 0.06;
      coreGroup.scale.setScalar(nextScale);

      targetAccent.setHex(cfg.accentHex);
      accentPoint.color.lerp(targetAccent, 0.05);
      accentPoint.position.x = 4 + pointerSmooth.x * 2.5;
      accentPoint.position.y = 2.5 + pointerSmooth.y * 2.0;

      const speedMult = isWarp ? 3.2 : cfg.coreSpeed;
      coreMesh.rotation.x = elapsed * 0.35 * speedMult + dragState.rotX + pointerSmooth.y * 0.3;
      coreMesh.rotation.y = elapsed * 0.52 * speedMult + dragState.rotY + pointerSmooth.x * 0.4;
      cageMesh.rotation.x = -elapsed * 0.22 * speedMult + dragState.rotX * 0.8;
      cageMesh.rotation.y = -elapsed * 0.35 * speedMult + dragState.rotY * 0.8;
      innerCage.rotation.z = elapsed * 0.26 * speedMult;
      innerCage.rotation.y = elapsed * 0.2 * speedMult + dragState.rotY * 0.6;

      ringMeshes[0].rotation.z += dt * 0.45 * speedMult;
      ringMeshes[0].rotation.x += dt * 0.14 * speedMult;
      ringMeshes[1].rotation.z -= dt * 0.36 * speedMult;
      ringMeshes[1].rotation.y += dt * 0.2 * speedMult;
      ringMeshes[2].rotation.x -= dt * 0.25 * speedMult;
      ringMeshes[2].rotation.z += dt * 0.22 * speedMult;

      for (const sat of satellites) {
        const angle = elapsed * sat.speed + sat.phase;
        sat.mesh.position.x = Math.cos(angle) * sat.radius;
        sat.mesh.position.y = Math.sin(angle * 1.2) * Math.sin(sat.tilt) * sat.radius * 0.65;
        sat.mesh.position.z = Math.sin(angle) * sat.radius;
        sat.mesh.rotation.x = elapsed * 1.3;
        sat.mesh.rotation.y = elapsed * 1.6;
      }

      gridMesh.position.y += (cfg.gridY - gridMesh.position.y) * 0.05;
      gridMat.opacity += (cfg.gridOpacity - gridMat.opacity) * 0.05;
      const posAttr = gridGeom.attributes.position;
      for (let i = 0; i < posAttr.count; i += 1) {
        const bx = gridBasePositions[i * 3];
        const bz = gridBasePositions[i * 3 + 2];
        const wave =
          Math.sin(bx * 0.22 + elapsed * 0.85) * 0.42 +
          Math.cos(bz * 0.24 + elapsed * 0.7) * 0.38;
        posAttr.setY(i, wave);
      }
      posAttr.needsUpdate = true;

      const starPosAttr = starGeom.attributes.position;
      const starSpeed = isWarp ? 26 : 1.15;
      for (let i = 0; i < starCount; i += 1) {
        let z = starPosAttr.getZ(i) + dt * starSpeed;
        if (z > 8) {
          z = -32;
        }
        starPosAttr.setZ(i, z);
      }
      starPosAttr.needsUpdate = true;

      camera.position.x += (pointerSmooth.x * 0.55 - camera.position.x) * 0.05;
      camera.position.y += (0.2 + pointerSmooth.y * 0.35 - camera.position.y) * 0.05;
      camera.lookAt(0, 0, -2);

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(renderFrame);
    }

    if (prefersReducedMotion) {
      renderStatic();
    } else {
      rafId = window.requestAnimationFrame(renderFrame);
    }

    return () => {
      renderOnceRef.current = null;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
      window.removeEventListener("blur", handlePointerUp);
      window.removeEventListener("resize", handleResize);
      motionQuery.removeEventListener?.("change", handleMotionChange);
      renderer.domElement.removeEventListener("webglcontextlost", handleContextLost);
      renderer.domElement.removeEventListener("webglcontextrestored", handleContextRestored);

      coreGeom.dispose();
      coreMat.dispose();
      cageEdgesGeom.dispose();
      cageMat.dispose();
      innerEdgesGeom.dispose();
      innerMat.dispose();
      ringGeometries.forEach((g) => g.dispose());
      ringMaterials.forEach((m) => m.dispose());
      satOctGeom.dispose();
      satBoxGeom.dispose();
      satMatViolet.dispose();
      satMatCyan.dispose();
      gridGeom.dispose();
      gridMat.dispose();
      starGeom.dispose();
      starMat.dispose();
      if (starTexture) starTexture.dispose();

      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div ref={containerRef} className="scene3d-backdrop" aria-hidden="true">
      <div className="scene3d-vignette" />
    </div>
  );
}

export default Scene3DBackground;
