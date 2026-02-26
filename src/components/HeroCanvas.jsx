import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function HeroCanvas() {
  const mountRef = useRef(null);

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;
    const w = el.clientWidth;
    const h = el.clientHeight;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0); // fully transparent
    el.appendChild(renderer.domElement);

    const scene  = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, w/h, 0.1, 100);
    camera.position.set(0, 0, 5);

    // Lights — subtle, not overwhelming
    scene.add(new THREE.AmbientLight(0x080820, 4));
    const pl1 = new THREE.PointLight(0x00e5ff, 60, 25); pl1.position.set(3,  3,  3); scene.add(pl1);
    const pl2 = new THREE.PointLight(0xc084fc, 40, 20); pl2.position.set(-3,-2,  2); scene.add(pl2);
    const pl3 = new THREE.PointLight(0xf472b6, 30, 15); pl3.position.set(0, -3,  1); scene.add(pl3);

    // Central torus knot — the hero 3D object
    const torusKnotGeo = new THREE.TorusKnotGeometry(0.9, 0.25, 150, 28);
    const torusKnotMat = new THREE.MeshPhysicalMaterial({
      color: 0x00e5ff, metalness: 0.95, roughness: 0.05,
      emissive: 0x001122, emissiveIntensity: 0.6,
      transparent: true, opacity: 0.92,
    });
    const torusKnot = new THREE.Mesh(torusKnotGeo, torusKnotMat);
    torusKnot.position.set(2.2, 0.2, 0);
    scene.add(torusKnot);

    // Wireframe shell around it
    const shellMat = new THREE.MeshBasicMaterial({ color: 0xc084fc, transparent: true, opacity: 0.18, wireframe: true });
    const shell = new THREE.Mesh(new THREE.TorusKnotGeometry(1.1, 0.08, 80, 16), shellMat);
    shell.position.copy(torusKnot.position);
    scene.add(shell);

    // Small floating icosahedra — just 6, lighter than before
    const palette = [0x00e5ff, 0xc084fc, 0xf472b6, 0x34d399, 0xfbbf24, 0x818cf8];
    const floaters = [];
    for (let i = 0; i < 6; i++) {
      const geo = new THREE.IcosahedronGeometry(0.1 + Math.random() * 0.2, 0);
      const mat = new THREE.MeshPhysicalMaterial({
        color: palette[i], metalness: 0.8, roughness: 0.2,
        transparent: true, opacity: 0.8,
        emissive: palette[i], emissiveIntensity: 0.25,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(
        (Math.random() - 0.5) * 7,
        (Math.random() - 0.5) * 4,
        (Math.random() - 0.5) * 2.5
      );
      mesh.userData = {
        speed:  0.2 + Math.random() * 0.4,
        offset: Math.random() * Math.PI * 2,
        rx: (Math.random() - 0.5) * 0.02,
        ry: (Math.random() - 0.5) * 0.02,
      };
      floaters.push(mesh);
      scene.add(mesh);
    }

    // Sparse particle field — fewer, so background breathes
    const pc   = 300;
    const pPos = new Float32Array(pc * 3);
    for (let i = 0; i < pc; i++) {
      pPos[i*3]   = (Math.random()-0.5)*18;
      pPos[i*3+1] = (Math.random()-0.5)*12;
      pPos[i*3+2] = (Math.random()-0.5)*8;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({ color: 0x00e5ff, size: 0.03, transparent: true, opacity: 0.35 });
    scene.add(new THREE.Points(pGeo, pMat));

    const mouse = { x: 0, y: 0 };
    const onMM  = (e) => {
      mouse.x = (e.clientX / window.innerWidth)  *  2 - 1;
      mouse.y = (e.clientY / window.innerHeight) * -2 + 1;
    };
    window.addEventListener("mousemove", onMM);

    let t = 0, rafId;
    const animate = () => {
      t += 0.01;
      rafId = requestAnimationFrame(animate);

      torusKnot.rotation.x = t * 0.3;
      torusKnot.rotation.y = t * 0.5;
      shell.rotation.x     = -t * 0.18;
      shell.rotation.y     =  t * 0.38;

      const em = (Math.sin(t * 0.7) + 1) / 2;
      torusKnotMat.emissive.setRGB(0, em * 0.25 + 0.05, em * 0.35 + 0.1);

      floaters.forEach((m) => {
        const d = m.userData;
        m.position.y += Math.sin(t * d.speed + d.offset) * 0.004;
        m.rotation.x += d.rx;
        m.rotation.y += d.ry;
      });

      camera.position.x += (mouse.x * 0.4 - camera.position.x) * 0.04;
      camera.position.y += (mouse.y * 0.25 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      if (!el) return;
      const nw = el.clientWidth, nh = el.clientHeight;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMM);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      if (el.contains(renderer.domElement)) el.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    />
  );
}
