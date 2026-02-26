import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const dotRef   = useRef(null);
  const ringRef  = useRef(null);
  const trailsRef = useRef([]);
  const [hovering, setHovering] = useState(false);
  const [clicking, setClicking] = useState(false);
  const mouse = useRef({ x: window.innerWidth/2, y: window.innerHeight/2 });
  const ring  = useRef({ x: window.innerWidth/2, y: window.innerHeight/2 });

  const TRAIL_COUNT = 8;
  const trailPositions = useRef(Array(TRAIL_COUNT).fill({ x: 0, y: 0 }));

  useEffect(() => {
    const trailColors = [
      "#00e5ff","#22d3ee","#60a5fa","#818cf8",
      "#c084fc","#e879f9","#f472b6","#fb7185",
    ];

    const onMouseMove = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      if (dotRef.current) {
        dotRef.current.style.left = e.clientX + "px";
        dotRef.current.style.top  = e.clientY + "px";
      }
    };

    const onMouseDown = () => setClicking(true);
    const onMouseUp   = () => setClicking(false);

    // Detect hoverable elements
    const onEnter = (e) => {
      if (e.target.closest("a, button, [data-hover]")) setHovering(true);
    };
    const onLeave = (e) => {
      if (e.target.closest("a, button, [data-hover]")) setHovering(false);
    };

    document.addEventListener("mousemove",  onMouseMove);
    document.addEventListener("mousedown",  onMouseDown);
    document.addEventListener("mouseup",    onMouseUp);
    document.addEventListener("mouseover",  onEnter);
    document.addEventListener("mouseout",   onLeave);

    // Smooth ring follow with RAF
    let rafId;
    const animateRing = () => {
      ring.current.x += (mouse.current.x - ring.current.x) * 0.12;
      ring.current.y += (mouse.current.y - ring.current.y) * 0.12;

      if (ringRef.current) {
        ringRef.current.style.left = ring.current.x + "px";
        ringRef.current.style.top  = ring.current.y + "px";
      }

      // Update trails with delay cascade
      trailPositions.current = [
        { x: mouse.current.x, y: mouse.current.y },
        ...trailPositions.current.slice(0, TRAIL_COUNT - 1),
      ];

      trailsRef.current.forEach((el, i) => {
        if (!el) return;
        const pos = trailPositions.current[i] || mouse.current;
        el.style.left    = pos.x + "px";
        el.style.top     = pos.y + "px";
        el.style.opacity = ((TRAIL_COUNT - i) / TRAIL_COUNT) * 0.35;
        el.style.background = trailColors[i % trailColors.length];
        el.style.width  = Math.max(2, 5 - i * 0.4) + "px";
        el.style.height = Math.max(2, 5 - i * 0.4) + "px";
      });

      rafId = requestAnimationFrame(animateRing);
    };
    animateRing();

    return () => {
      document.removeEventListener("mousemove",  onMouseMove);
      document.removeEventListener("mousedown",  onMouseDown);
      document.removeEventListener("mouseup",    onMouseUp);
      document.removeEventListener("mouseover",  onEnter);
      document.removeEventListener("mouseout",   onLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      {/* Dot */}
      <div
        ref={dotRef}
        className="cursor-dot"
        style={{
          transform: `translate(-50%, -50%) scale(${clicking ? 0.5 : hovering ? 1.6 : 1})`,
          background: hovering ? "#f472b6" : "#00e5ff",
          boxShadow: hovering
            ? "0 0 12px #f472b6, 0 0 24px #f472b688"
            : "0 0 10px #00e5ff, 0 0 20px #00e5ff88",
          transition: "background 0.2s, transform 0.15s, box-shadow 0.2s",
        }}
      />

      {/* Ring */}
      <div
        ref={ringRef}
        className={`cursor-ring ${hovering ? "hovering" : ""}`}
        style={{
          borderColor: hovering ? "#f472b6aa" : "#c084fcaa",
          transform: `translate(-50%, -50%) scale(${clicking ? 0.8 : 1})`,
        }}
      />

      {/* Trails */}
      {Array.from({ length: TRAIL_COUNT }).map((_, i) => (
        <div
          key={i}
          ref={(el) => (trailsRef.current[i] = el)}
          className="cursor-trail"
        />
      ))}
    </>
  );
}
