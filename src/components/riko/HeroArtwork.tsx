import { useEffect, useRef, useState } from "react";

/**
 * Floating liquid-metal form for the hero, drawn with Three.js. Loaded in the browser
 * only; falls back to a soft CSS shape when WebGL is unavailable.
 */
export function HeroArtwork() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    let disposed = false;
    let cleanup = () => {};
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    void (async () => {
      try {
        const THREE = await import("three");
        const { RoomEnvironment } = await import(
          "three/examples/jsm/environments/RoomEnvironment.js"
        );
        const { mergeVertices } = await import("three/examples/jsm/utils/BufferGeometryUtils.js");
        if (disposed) return;

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.15;
        mount.appendChild(renderer.domElement);
        renderer.domElement.style.width = "100%";
        renderer.domElement.style.height = "100%";

        const scene = new THREE.Scene();
        const pmrem = new THREE.PMREMGenerator(renderer);
        const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
        scene.environment = envTexture;

        const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
        camera.position.set(0, 0, 9);

        const group = new THREE.Group();
        scene.add(group);

        const raw = new THREE.IcosahedronGeometry(0.98, 28);
        raw.deleteAttribute("uv");
        raw.deleteAttribute("normal");
        const geometry = mergeVertices(raw);
        raw.dispose();
        const position = geometry.getAttribute("position");
        const base = Float32Array.from(position.array as ArrayLike<number>);

        const material = new THREE.MeshPhysicalMaterial({
          color: 0xd9d6cf,
          metalness: 1,
          roughness: 0.12,
          clearcoat: 1,
          clearcoatRoughness: 0.1,
          envMapIntensity: 1.25,
        });
        const blob = new THREE.Mesh(geometry, material);
        group.add(blob);

        const ringMaterial = new THREE.MeshStandardMaterial({
          color: 0x8a8a86,
          metalness: 0.2,
          roughness: 0.6,
        });
        const ring = new THREE.Mesh(new THREE.TorusGeometry(1.8, 0.01, 12, 160), ringMaterial);
        ring.rotation.set(1.25, 0.25, 0);
        group.add(ring);

        const dotMaterial = new THREE.MeshStandardMaterial({
          color: 0xf26b1d,
          roughness: 0.3,
          metalness: 0.1,
        });
        const dot = new THREE.Mesh(new THREE.SphereGeometry(0.11, 32, 32), dotMaterial);
        ring.add(dot);

        const warm = new THREE.PointLight(0xf26b1d, 30, 12);
        warm.position.set(-3, -2, 3);
        scene.add(warm);
        const cool = new THREE.PointLight(0x3b6fe0, 34, 12);
        cool.position.set(3.2, 2.2, 3);
        scene.add(cool);
        const pink = new THREE.PointLight(0xec6a8c, 22, 12);
        pink.position.set(0.5, -3.2, 2.5);
        scene.add(pink);

        const deform = (t: number) => {
          for (let i = 0; i < position.count; i++) {
            const x = base[i * 3] ?? 0;
            const y = base[i * 3 + 1] ?? 0;
            const z = base[i * 3 + 2] ?? 0;
            const n =
              Math.sin(x * 1.9 + t * 0.9) * 0.5 +
              Math.sin(y * 2.3 + t * 0.7 + 1.3) * 0.5 +
              Math.sin(z * 2.1 + t * 0.8 + 2.1) * 0.5 +
              Math.sin((x + y + z) * 3.1 + t * 1.1) * 0.25;
            const s = 1 + n * 0.14;
            position.setXYZ(i, x * s, y * s, z * s);
          }
          position.needsUpdate = true;
          geometry.computeVertexNormals();
        };

        const resize = () => {
          const size = mount.clientWidth;
          if (size === 0) return;
          renderer.setSize(size, size, false);
          camera.updateProjectionMatrix();
        };
        resize();
        const observer = new ResizeObserver(resize);
        observer.observe(mount);

        const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
        const onPointer = (e: PointerEvent) => {
          pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
          pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
        };
        window.addEventListener("pointermove", onPointer, { passive: true });

        let visible = true;
        const viewObserver = new IntersectionObserver((entries) => {
          visible = entries[0]?.isIntersecting ?? true;
        });
        viewObserver.observe(mount);

        const start = performance.now();
        let frame = 0;
        const render = () => {
          const t = (performance.now() - start) / 1000;
          if (visible) {
            pointer.x += (pointer.tx - pointer.x) * 0.05;
            pointer.y += (pointer.ty - pointer.y) * 0.05;
            deform(t);
            blob.rotation.y = t * 0.18;
            blob.rotation.x = Math.sin(t * 0.3) * 0.2;
            dot.position.set(Math.cos(t * 0.6) * 1.8, Math.sin(t * 0.6) * 1.8, 0);
            group.rotation.y = pointer.x * 0.45;
            group.rotation.x = pointer.y * 0.3;
            group.position.y = Math.sin(t * 0.8) * 0.08;
            renderer.render(scene, camera);
          }
          frame = requestAnimationFrame(render);
        };

        if (reduce) {
          deform(1.4);
          dot.position.set(1.27, 1.27, 0);
          renderer.render(scene, camera);
        } else {
          frame = requestAnimationFrame(render);
        }

        cleanup = () => {
          cancelAnimationFrame(frame);
          observer.disconnect();
          viewObserver.disconnect();
          window.removeEventListener("pointermove", onPointer);
          geometry.dispose();
          material.dispose();
          ring.geometry.dispose();
          ringMaterial.dispose();
          dot.geometry.dispose();
          dotMaterial.dispose();
          envTexture.dispose();
          pmrem.dispose();
          renderer.dispose();
          renderer.domElement.remove();
        };
      } catch (error) {
        console.warn("Hero artwork fell back to the static version", error);
        if (!disposed) setFailed(true);
      }
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return (
    <div ref={mountRef} className="relative aspect-square w-full" aria-hidden="true">
      {failed && (
        <div className="absolute inset-[30%]">
          <div className="blob-morph size-full bg-linear-to-br from-soft via-sand to-foreground shadow-float" />
          <div className="absolute -top-2 right-2 size-6 rounded-full bg-brand" />
        </div>
      )}
    </div>
  );
}
