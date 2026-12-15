import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/** A lightweight campus illustration made from Three.js primitives. */
export default function CampusScene({ className = 'campus-scene' }) {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    let renderer;
    let frameId = 0;
    let observer;
    let handlePointerMove;
    let handlePointerLeave;
    let handleVisibility;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    try {
      const scene = new THREE.Scene();
      scene.background = new THREE.Color('#e8eddf');
      scene.fog = new THREE.Fog('#e8eddf', 12, 25);

      const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 60);
      camera.position.set(7.5, 6.6, 9.8);
      camera.lookAt(0, 1.1, 0);

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFShadowMap;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.18;
      renderer.domElement.setAttribute('aria-hidden', 'true');
      renderer.domElement.className = 'campus-canvas';
      host.replaceChildren(renderer.domElement);

      scene.add(new THREE.HemisphereLight('#fffaf0', '#789277', 2.1));
      const sun = new THREE.DirectionalLight('#fff0d8', 3.1);
      sun.position.set(-5, 10, 7);
      sun.castShadow = true;
      sun.shadow.mapSize.set(1024, 1024);
      sun.shadow.camera.left = -8;
      sun.shadow.camera.right = 8;
      sun.shadow.camera.top = 8;
      sun.shadow.camera.bottom = -8;
      scene.add(sun);

      const campus = new THREE.Group();
      scene.add(campus);

      const mat = (color, roughness = 0.9) => new THREE.MeshStandardMaterial({ color, roughness });
      const groundMat = mat('#d7e0c9');
      const grassMat = mat('#91aa83');
      const hillMat = mat('#b9c9a8');
      const wallMat = mat('#eee4cf');
      const roofMat = mat('#b87d54');
      const darkRoofMat = mat('#936d4b');
      const windowMat = new THREE.MeshStandardMaterial({ color: '#91b5a3', roughness: 0.36, metalness: 0.08 });
      const trimMat = mat('#fffaf0');
      const trunkMat = mat('#83674f');
      const leafMats = [mat('#47785d'), mat('#628c65'), mat('#73966a')];

      function box(parent, size, position, material, options = {}) {
        const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), material);
        mesh.position.set(...position);
        mesh.castShadow = options.castShadow ?? true;
        mesh.receiveShadow = true;
        parent.add(mesh);
        return mesh;
      }

      const base = box(campus, [8, 0.34, 6], [0, -0.12, 0], groundMat);
      base.castShadow = false;
      const raisedGreen = box(campus, [5.2, 0.08, 3.8], [0, 0.08, -0.25], grassMat);
      raisedGreen.castShadow = false;

      // Main building, front entrance, and a pitched roof.
      box(campus, [3.2, 2.45, 2.2], [0, 1.32, -0.55], wallMat);
      const roof = new THREE.Mesh(new THREE.ConeGeometry(2.48, 1.08, 4), roofMat);
      roof.rotation.y = Math.PI / 4;
      roof.scale.set(1.12, 0.55, 0.92);
      roof.position.set(0, 3.05, -0.55);
      roof.castShadow = true;
      campus.add(roof);
      box(campus, [0.95, 1.68, 0.12], [0, 0.88, 0.59], darkRoofMat);
      box(campus, [1.22, 0.12, 0.2], [0, 1.77, 0.64], trimMat);
      box(campus, [1.45, 0.12, 0.34], [0, 0.08, 0.84], trimMat);
      box(campus, [1.2, 0.12, 0.28], [0, -0.01, 0.94], wallMat);

      // Symmetrical windows with pale frames.
      [-1, 1].forEach((x) => {
        [0.84, 1.8].forEach((y) => {
          box(campus, [0.58, 0.65, 0.1], [x, y, 0.58], trimMat);
          box(campus, [0.42, 0.48, 0.11], [x, y, 0.64], windowMat);
          box(campus, [0.045, 0.5, 0.025], [x, y, 0.71], trimMat, { castShadow: false });
        });
      });

      // Small side wing gives the model a more campus-like silhouette.
      box(campus, [1.45, 1.48, 1.55], [2.13, 0.84, -0.5], mat('#e7ddc8'));
      const wingRoof = new THREE.Mesh(new THREE.ConeGeometry(1.26, 0.66, 4), darkRoofMat);
      wingRoof.rotation.y = Math.PI / 4;
      wingRoof.scale.set(1.06, 0.5, 0.8);
      wingRoof.position.set(2.13, 1.9, -0.5);
      wingRoof.castShadow = true;
      campus.add(wingRoof);
      [-0.4, 0.4].forEach((x) => box(campus, [0.34, 0.48, 0.1], [2.13 + x, 0.92, 0.31], windowMat));

      // Courtyard path and stepping stones.
      box(campus, [1.08, 0.035, 2.55], [0, 0.12, 2.12], mat('#d2c8b2'), { castShadow: false });
      [-0.3, 0.3].forEach((x) => {
        for (let i = 0; i < 4; i += 1) box(campus, [0.15, 0.04, 0.16], [x, 0.15, 1.2 + i * 0.5], trimMat, { castShadow: false });
      });

      function tree(x, z, scale = 1, colorIndex = 0) {
        const group = new THREE.Group();
        group.position.set(x, 0.14, z);
        group.scale.setScalar(scale);
        campus.add(group);
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 0.75, 7), trunkMat);
        trunk.position.y = 0.36;
        trunk.castShadow = true;
        group.add(trunk);
        [
          [0.73, 0.7, 0.38],
          [1.08, 0.56, 0.31],
          [1.35, 0.4, 0.25],
        ].forEach(([y, height, radius], index) => {
          const crown = new THREE.Mesh(new THREE.ConeGeometry(radius, height, 8), leafMats[(colorIndex + index) % leafMats.length]);
          crown.position.y = y;
          crown.castShadow = true;
          group.add(crown);
        });
      }
      tree(-2.55, 0.15, 1.12, 0);
      tree(2.93, 0.55, 0.92, 1);
      tree(-2.85, -1.8, 0.76, 2);
      tree(2.9, -1.8, 0.72, 0);

      // A few low shrubs soften the model without adding external assets.
      [-1.55, -1.18, 1.18, 1.55].forEach((x, index) => {
        const shrub = new THREE.Mesh(new THREE.IcosahedronGeometry(0.23, 1), leafMats[index % leafMats.length]);
        shrub.position.set(x, 0.28, 1.06);
        shrub.scale.y = 0.8;
        shrub.castShadow = true;
        campus.add(shrub);
      });

      const resize = () => {
        const { width, height } = host.getBoundingClientRect();
        if (!width || !height) return;
        camera.aspect = width / height;
        camera.position.x = width < 520 ? 8.3 : 7.5;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height, false);
        renderer.render(scene, camera);
      };
      observer = new ResizeObserver(resize);
      observer.observe(host);
      resize();

      let targetX = 0;
      let targetY = 0;
      handlePointerMove = (event) => {
        const bounds = host.getBoundingClientRect();
        targetY = ((event.clientX - bounds.left) / bounds.width - 0.5) * 0.12;
        targetX = ((event.clientY - bounds.top) / bounds.height - 0.5) * 0.035;
      };
      handlePointerLeave = () => { targetX = 0; targetY = 0; };
      handleVisibility = () => {
        if (document.hidden) cancelAnimationFrame(frameId);
        else if (!reducedMotion) frameId = requestAnimationFrame(animate);
      };
      host.addEventListener('pointermove', handlePointerMove, { passive: true });
      host.addEventListener('pointerleave', handlePointerLeave);
      document.addEventListener('visibilitychange', handleVisibility);

      function animate() {
        frameId = requestAnimationFrame(animate);
        campus.rotation.y += (targetY - campus.rotation.y) * 0.025;
        campus.rotation.x += (targetX - campus.rotation.x) * 0.025;
        renderer.render(scene, camera);
      }
      if (!reducedMotion) frameId = requestAnimationFrame(animate);

      return () => {
        cancelAnimationFrame(frameId);
        observer?.disconnect();
        host.removeEventListener('pointermove', handlePointerMove);
        host.removeEventListener('pointerleave', handlePointerLeave);
        document.removeEventListener('visibilitychange', handleVisibility);
        scene.traverse((object) => {
          if (object.geometry) object.geometry.dispose();
          if (object.material) {
            const materials = Array.isArray(object.material) ? object.material : [object.material];
            materials.forEach((material) => material.dispose());
          }
        });
        renderer.dispose();
        renderer.domElement.remove();
      };
    } catch (error) {
      console.error('Campus 3D scene could not be initialized.', error);
      if (renderer) renderer.dispose();
      host.dataset.sceneFallback = 'true';
    }

    return () => {
      observer?.disconnect();
      if (renderer) renderer.dispose();
    };
  }, []);

  return <div ref={hostRef} className={className} role="img" aria-label="Miniatur tiga dimensi gedung kampus di tengah taman" />;
}
