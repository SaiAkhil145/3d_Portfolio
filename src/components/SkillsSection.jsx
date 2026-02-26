import { useEffect, useRef, useState, useCallback } from "react";
import { C, skills, tools, toolColors } from "../data";

function DraggableSkillChip({ skill, id, position, onDragStart, onDrag, onDragEnd, zIndex, combined }) {
  const dragging = useRef(false);
  const offset   = useRef({ x: 0, y: 0 });

  const handleMouseDown = (e) => {
    dragging.current = true;
    offset.current = { x: e.clientX - position.x, y: e.clientY - position.y };
    onDragStart(id);
    e.preventDefault();
  };

  useEffect(() => {
    const onMove = (e) => {
      if (!dragging.current) return;
      onDrag(id, { x: e.clientX - offset.current.x, y: e.clientY - offset.current.y });
    };
    const onUp = () => {
      if (!dragging.current) return;
      dragging.current = false;
      onDragEnd(id);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup",   onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup",   onUp);
    };
  }, [id, onDrag, onDragEnd]);

  return (
    <div
      onMouseDown={handleMouseDown}
      data-hover
      style={{
        position: "absolute",
        left: position.x,
        top:  position.y,
        zIndex,
        userSelect: "none",
        cursor: "none",
        padding: combined ? "6px 14px" : "8px 18px",
        borderRadius: "40px",
        background: combined
          ? `linear-gradient(135deg, ${skill.color}55, ${skill.color}28)`
          : `linear-gradient(135deg, ${skill.color}18, #080818)`,
        border: `1.5px solid ${combined ? skill.color : skill.color + "88"}`,
        color: "#fff",
        fontSize: combined ? "11px" : "12.5px",
        fontWeight: 600,
        fontFamily: "'Space Mono', monospace",
        boxShadow: combined
          ? `0 0 18px ${skill.color}88, 0 0 36px ${skill.color}44, inset 0 0 10px ${skill.color}18`
          : `0 3px 12px ${skill.color}22`,
        transform: combined ? "scale(1.1)" : "scale(1)",
        transition: "box-shadow 0.25s, transform 0.25s",
        display: "flex", alignItems: "center", gap: "6px",
        whiteSpace: "nowrap",
      }}
    >
      <span style={{ filter: combined ? `drop-shadow(0 0 5px ${skill.color})` : "none" }}>
        {skill.emoji}
      </span>
      <span style={{ color: combined ? skill.color : "#c8c8e0" }}>{skill.name}</span>
      {combined && <span style={{ color: skill.color, fontSize: "10px" }}>✦</span>}
    </div>
  );
}

export default function SkillsSection() {
  const containerRef = useRef(null);
  const [positions,  setPositions]  = useState({});
  const [combined,   setCombined]   = useState(new Set());
  const [zIndices,   setZIndices]   = useState({});
  const topZ = useRef(10);

  useEffect(() => {
    if (!containerRef.current) return;
    const w    = containerRef.current.clientWidth;
    const cols = Math.max(3, Math.floor(w / 172));
    const init = {}, zi = {};
    skills.forEach((_, i) => {
      const col = i % cols, row = Math.floor(i / cols);
      init[i] = { x: col*172 + 22 + (row%2)*30, y: row*74 + 22 };
      zi[i] = 10;
    });
    setPositions(init);
    setZIndices(zi);
  }, []);

  const onDragStart = useCallback((id) => {
    topZ.current += 1;
    setZIndices((z) => ({ ...z, [id]: topZ.current }));
  }, []);

  const onDrag = useCallback((id, pos) => {
    setPositions((p) => ({ ...p, [id]: pos }));
  }, []);

  const onDragEnd = useCallback((id) => {
    setPositions((pos) => {
      const me = pos[id];
      for (let j = 0; j < skills.length; j++) {
        if (j === id) continue;
        const other = pos[j]; if (!other) continue;
        const dx = me.x - other.x, dy = me.y - other.y;
        if (Math.sqrt(dx*dx + dy*dy) < 82) {
          setCombined((c) => { const n = new Set(c); n.add(id); n.add(j); return n; });
          setTimeout(() => {
            setCombined((c) => { const n = new Set(c); n.delete(id); n.delete(j); return n; });
          }, 2200);
          return { ...pos, [id]: { x: other.x + 4, y: other.y + 4 } };
        }
      }
      return pos;
    });
  }, []);

  return (
    <div>
      <p style={{ color: C.violet, fontFamily:"'Space Mono', monospace", fontSize:"12px", marginBottom:"14px", opacity:0.65 }}>
        ✦ Drag skills onto each other to combine them ✦
      </p>

      {/* Draggable arena */}
      <div ref={containerRef} style={{
        position: "relative",
        minHeight: "340px",
        background: "linear-gradient(135deg, #07071a 0%, #0c0c22 100%)",
        borderRadius: "20px",
        border: `1px solid ${C.border}`,
        overflow: "hidden",
      }}>
        {/* Corner glows */}
        <div style={{ position:"absolute", top:0, left:0, width:"220px", height:"220px", background:`radial-gradient(circle, ${C.cyan}08, transparent 70%)`, pointerEvents:"none" }} />
        <div style={{ position:"absolute", bottom:0, right:0, width:"220px", height:"220px", background:`radial-gradient(circle, ${C.violet}08, transparent 70%)`, pointerEvents:"none" }} />
        {/* Dot grid */}
        <div style={{ position:"absolute", inset:0, backgroundImage:`radial-gradient(${C.violet}20 1px, transparent 1px)`, backgroundSize:"32px 32px", opacity:0.5, pointerEvents:"none" }} />

        {Object.keys(positions).length > 0 && skills.map((skill, i) => (
          <DraggableSkillChip
            key={i} id={i} skill={skill}
            position={positions[i] || { x:0, y:0 }}
            onDragStart={onDragStart} onDrag={onDrag} onDragEnd={onDragEnd}
            zIndex={zIndices[i] || 10}
            combined={combined.has(i)}
          />
        ))}
      </div>

      {/* Tools */}
      <div style={{ marginTop:"52px" }}>
        <p style={{ fontFamily:"'Syncopate', sans-serif", fontSize:"11px", color:C.pink, letterSpacing:"0.16em", marginBottom:"20px", opacity:0.85 }}>
          TOOLS I USE DAILY
        </p>
        <div style={{ display:"flex", flexWrap:"wrap", gap:"10px" }}>
          {tools.map((t, i) => (
            <ToolChip key={t} label={t} color={toolColors[i]} />
          ))}
        </div>
      </div>
    </div>
  );
}

function ToolChip({ label, color }) {
  const [hov, setHov] = useState(false);
  return (
    <span
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      data-hover
      style={{
        padding: "9px 18px", borderRadius: "8px",
        background: hov ? `${color}22` : `${color}0d`,
        border: `1px solid ${hov ? color : color+"44"}`,
        color: color, fontSize: "12px",
        fontFamily: "'Space Mono', monospace",
        boxShadow: hov ? `0 0 16px ${color}30` : "none",
        transition: "all 0.22s", cursor: "none",
      }}
    >
      {label}
    </span>
  );
}
