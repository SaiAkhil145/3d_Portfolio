import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { C } from "../data";

export default function ProjectCard({ project, index }) {
  const canvasRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const cw = canvas.clientWidth  || 320;
    const ch = canvas.clientHeight || 190;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setSize(cw, ch);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const scene  = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, cw/ch, 0.1, 100);
    camera.position.z = 3.2;

    scene.add(new THREE.AmbientLight(0xffffff, 0.55));
    const col  = new THREE.Color(project.color);
    const pl   = new THREE.PointLight(col, 50, 12); pl.position.set(2, 2, 2);   scene.add(pl);
    const pl2  = new THREE.PointLight(0xffffff, 8, 8); pl2.position.set(-2,-1,1); scene.add(pl2);

    const geos = [
      new THREE.OctahedronGeometry(0.72, 0),
      new THREE.DodecahedronGeometry(0.68, 0),
      new THREE.TetrahedronGeometry(0.78, 0),
    ];
    const mat = new THREE.MeshPhysicalMaterial({
      color: col, metalness: 0.75, roughness: 0.18,
      emissive: col, emissiveIntensity: 0.3,
    });
    const mesh = new THREE.Mesh(geos[index % 3], mat);
    scene.add(mesh);

    const rMat  = new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.42 });
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.022, 8, 64), rMat);
    ring1.rotation.x = Math.PI/2;
    scene.add(ring1);

    const rMat2 = new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.18 });
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.38, 0.012, 8, 64), rMat2);
    ring2.rotation.x = Math.PI/3;
    scene.add(ring2);

    let t = index * 1.5, rafId;
    const anim = () => {
      rafId = requestAnimationFrame(anim);
      t += 0.016;
      mesh.rotation.x = t * 0.4;
      mesh.rotation.y = t * 0.62;
      ring1.rotation.z = t * 0.34;
      ring2.rotation.y = t * 0.18;
      mat.emissiveIntensity = 0.22 + Math.sin(t * 1.4) * 0.12;
      renderer.render(scene, camera);
    };
    anim();

    return () => { cancelAnimationFrame(rafId); renderer.dispose(); };
  }, [project, index]);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-hover
      style={{
        position: "relative",
        background: hovered ? project.gradient : `linear-gradient(135deg, ${C.bgCard}, ${C.bg})`,
        border: `1px solid ${hovered ? project.color : C.border}`,
        borderRadius: "20px",
        overflow: "hidden",
        transition: "all 0.4s cubic-bezier(0.23, 1, 0.32, 1)",
        transform: hovered ? "translateY(-10px) scale(1.018)" : "translateY(0) scale(1)",
        boxShadow: hovered
          ? `0 24px 60px ${project.color}38, 0 0 0 1px ${project.color}28`
          : "0 4px 24px rgba(0,0,0,0.55)",
        cursor: "none",
      }}
    >
      {/* Top accent bar */}
      <div style={{ height: "3px", background: `linear-gradient(90deg, ${project.color}, ${project.color}44, transparent)` }} />

      {/* 3D Canvas area */}
      <div style={{ height: "190px", position: "relative", background: `radial-gradient(ellipse at 60% 40%, ${project.color}10, transparent 65%)` }}>
        <canvas ref={canvasRef} style={{ width: "100%", height: "100%", display: "block" }} />
        <div style={{
          position: "absolute", top: "50%", left: "50%",
          transform: "translate(-50%,-50%)",
          fontSize: "50px", pointerEvents: "none", opacity: 0.1,
          filter: `drop-shadow(0 0 16px ${project.color})`,
        }}>{project.icon}</div>
      </div>

      {/* Content */}
      <div style={{ padding: "20px 24px 26px" }}>
        <div style={{ display: "flex", gap: "12px", alignItems: "flex-start", marginBottom: "10px" }}>
          <span style={{ fontSize: "26px", filter: `drop-shadow(0 0 8px ${project.color}77)` }}>{project.icon}</span>
          <div>
            <h3 style={{ fontFamily:"'Syncopate', sans-serif", fontSize:"14px", fontWeight:700, color:C.white, letterSpacing:"0.05em" }}>{project.title}</h3>
            <p style={{ color:project.color, fontSize:"11px", marginTop:"3px", fontFamily:"'Space Mono', monospace", opacity:0.82 }}>{project.subtitle}</p>
          </div>
        </div>

        <p style={{ color:C.mutedHi, fontSize:"13px", lineHeight:1.65, margin:"12px 0 16px" }}>{project.description}</p>

        <div style={{ display:"flex", flexWrap:"wrap", gap:"6px", marginBottom:"18px" }}>
          {project.tech.map((t) => (
            <span key={t} style={{
              padding:"3px 11px", borderRadius:"20px", fontSize:"10px",
              background:`${project.color}14`, color:project.color,
              border:`1px solid ${project.color}48`, fontFamily:"'Space Mono', monospace",
            }}>{t}</span>
          ))}
        </div>

        <div style={{ display:"flex", gap:"10px" }}>
          <a href={project.live} target="_blank" rel="noopener noreferrer" data-hover style={{
            flex:1, textAlign:"center", padding:"10px", borderRadius:"10px",
            background:`linear-gradient(135deg, ${project.color}, ${project.color}aa)`,
            color:"#000", fontSize:"11px", fontWeight:700,
            fontFamily:"'Syncopate', sans-serif", textDecoration:"none", letterSpacing:"0.06em",
            boxShadow:`0 4px 18px ${project.color}3a`,
          }}>LIVE ↗</a>
          <a href={project.github} target="_blank" rel="noopener noreferrer" data-hover style={{
            flex:1, textAlign:"center", padding:"10px", borderRadius:"10px",
            background:"transparent", color:C.mutedHi, fontSize:"11px", fontWeight:700,
            fontFamily:"'Syncopate', sans-serif", textDecoration:"none", letterSpacing:"0.06em",
            border:`1px solid ${C.borderHi}`, transition:"all 0.2s",
          }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor=project.color; e.currentTarget.style.color=project.color; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor=C.borderHi; e.currentTarget.style.color=C.mutedHi; }}
          >CODE ↗</a>
        </div>
      </div>
    </div>
  );
}
