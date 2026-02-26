import { useEffect, useRef } from "react";

/* ─────────────────────────────────────────────────────────────────────────
   Pure CSS/Canvas space background:
   • Layered star field (3 layers, different sizes & twinkle speeds)
   • Large central nebula blobs (very low opacity, drift slowly)
   • A big ringed gas planet (top-right)
   • A smaller ice planet (bottom-left)
   • A tiny moon orbiting the gas planet
   • A comet that sweeps across periodically
   • Asteroid belt particles around the gas planet
   All done with CSS + canvas for stars — zero Three.js overhead here,
   keeping the hero scene canvas lighter.
───────────────────────────────────────────────────────────────────────── */
export default function SpaceBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx    = canvas.getContext("2d");

    let W = window.innerWidth;
    let H = window.innerHeight * 3; // tall enough to cover full page

    const resize = () => {
      W = window.innerWidth;
      H = Math.max(document.body.scrollHeight, window.innerHeight * 3);
      canvas.width  = W;
      canvas.height = H;
      drawStars();
    };

    // ── Star field ────────────────────────────────────────────────
    const stars = [];
    const STAR_COUNT = 400;

    const initStars = () => {
      stars.length = 0;
      for (let i = 0; i < STAR_COUNT; i++) {
        stars.push({
          x:     Math.random() * W,
          y:     Math.random() * H,
          r:     Math.random() * 1.4 + 0.2,
          alpha: Math.random(),
          speed: Math.random() * 0.008 + 0.002,
          phase: Math.random() * Math.PI * 2,
          color: ["#ffffff","#c0e8ff","#ffe8c0","#ffd0f0"][Math.floor(Math.random()*4)],
        });
      }
    };

    let t = 0;
    const drawStars = () => {
      canvas.width  = W;
      canvas.height = H;

      // Deep space base gradient
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0,    "#04030e");
      bg.addColorStop(0.15, "#06061a");
      bg.addColorStop(0.4,  "#080820");
      bg.addColorStop(0.7,  "#060618");
      bg.addColorStop(1,    "#04030e");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Nebula clouds
      const nebulas = [
        { x: W*0.65, y: H*0.08, rx: 340, ry: 220, c1: "#1a0a3a", c2: "#0a0520" },
        { x: W*0.15, y: H*0.28, rx: 260, ry: 180, c1: "#0a1a30", c2: "#050e1c" },
        { x: W*0.55, y: H*0.52, rx: 300, ry: 200, c1: "#160828", c2: "#0a0518" },
        { x: W*0.25, y: H*0.72, rx: 280, ry: 160, c1: "#0a1e38", c2: "#050e1c" },
        { x: W*0.75, y: H*0.88, rx: 320, ry: 200, c1: "#18082e", c2: "#0a0420" },
      ];
      nebulas.forEach(({ x, y, rx, ry, c1, c2 }) => {
        const g = ctx.createRadialGradient(x, y, 0, x, y, Math.max(rx, ry));
        g.addColorStop(0,   c1 + "cc");
        g.addColorStop(0.5, c1 + "44");
        g.addColorStop(1,   "transparent");
        ctx.save();
        ctx.scale(rx / Math.max(rx,ry), ry / Math.max(rx,ry));
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(
          x / (rx / Math.max(rx,ry)),
          y / (ry / Math.max(rx,ry)),
          Math.max(rx,ry), 0, Math.PI*2
        );
        ctx.fill();
        ctx.restore();
      });

      // Stars
      initStars();
      stars.forEach((s) => {
        const a = 0.3 + 0.7 * ((Math.sin(t * s.speed * 60 + s.phase) + 1) / 2);
        ctx.save();
        ctx.globalAlpha = a * s.alpha;
        ctx.fillStyle   = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI*2);
        ctx.fill();
        // Glow for brighter stars
        if (s.r > 1.1) {
          const glow = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r*5);
          glow.addColorStop(0, s.color + "88");
          glow.addColorStop(1, "transparent");
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r*5, 0, Math.PI*2);
          ctx.fill();
        }
        ctx.restore();
      });
    };

    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  return (
    <>
      {/* Canvas for stars + nebula */}
      <canvas
        ref={canvasRef}
        style={{
          position: "fixed",
          top: 0, left: 0,
          width: "100vw",
          height: "100%",
          zIndex: 0,
          pointerEvents: "none",
          opacity: 0.9,
        }}
      />

      {/* ── CSS Planets (fixed, so they stay while scrolling) ─────── */}

      {/* Giant gas planet — top right */}
      <div style={{
        position: "fixed",
        top: "-60px",
        right: "-80px",
        width: "380px",
        height: "380px",
        borderRadius: "50%",
        background: "radial-gradient(ellipse at 35% 35%, #3a1a6a, #1a0830 50%, #0a0420)",
        boxShadow: "inset -30px -20px 60px rgba(0,0,0,0.8), inset 20px 15px 40px rgba(192,132,252,0.15), 0 0 80px rgba(192,132,252,0.12), 0 0 160px rgba(192,132,252,0.06)",
        zIndex: 1,
        pointerEvents: "none",
        overflow: "visible",
      }}>
        {/* Planet surface bands */}
        {[
          { top:"22%", h:"6%",  bg:"rgba(255,255,255,0.04)" },
          { top:"38%", h:"4%",  bg:"rgba(192,132,252,0.08)" },
          { top:"50%", h:"8%",  bg:"rgba(255,255,255,0.03)" },
          { top:"65%", h:"5%",  bg:"rgba(192,132,252,0.06)" },
        ].map((b, i) => (
          <div key={i} style={{
            position:"absolute", left:"5%", right:"5%",
            top: b.top, height: b.h,
            background: b.bg,
            borderRadius: "50%",
            filter: "blur(4px)",
          }} />
        ))}

        {/* Ring system */}
        <div style={{
          position:"absolute",
          top:"50%", left:"50%",
          width:"600px", height:"120px",
          transform:"translate(-50%, -50%) rotateX(75deg)",
          borderRadius:"50%",
          border:"18px solid transparent",
          borderTopColor:  "rgba(192,132,252,0.18)",
          borderBottomColor:"rgba(192,132,252,0.18)",
          boxSizing:"border-box",
          pointerEvents:"none",
        }} />
        <div style={{
          position:"absolute",
          top:"50%", left:"50%",
          width:"520px", height:"90px",
          transform:"translate(-50%, -50%) rotateX(75deg)",
          borderRadius:"50%",
          border:"8px solid transparent",
          borderTopColor:  "rgba(0,229,255,0.12)",
          borderBottomColor:"rgba(0,229,255,0.12)",
          boxSizing:"border-box",
          pointerEvents:"none",
        }} />

        {/* Orbiting moon */}
        <div style={{
          position:"absolute",
          top:"50%", left:"50%",
          width:"0", height:"0",
          animation:"orbitMoon 8s linear infinite",
          zIndex:2,
        }}>
          <div style={{
            position:"absolute",
            width:"20px", height:"20px",
            borderRadius:"50%",
            background:"radial-gradient(circle at 35% 35%, #c8c8e8, #606078)",
            boxShadow:"0 0 12px rgba(200,200,232,0.4)",
            transform:"translate(-50%,-50%)",
          }} />
        </div>
      </div>

      {/* Glow behind planet */}
      <div style={{
        position:"fixed",
        top:"-120px", right:"-140px",
        width:"600px", height:"600px",
        borderRadius:"50%",
        background:"radial-gradient(circle, rgba(192,132,252,0.07) 0%, transparent 70%)",
        zIndex:0,
        pointerEvents:"none",
      }} />

      {/* Small ice planet — bottom left */}
      <div style={{
        position: "fixed",
        bottom: "5vh",
        left: "-50px",
        width: "180px",
        height: "180px",
        borderRadius: "50%",
        background: "radial-gradient(ellipse at 40% 30%, #1a4a6a, #0a1e3a 50%, #040e1e)",
        boxShadow: "inset -15px -10px 30px rgba(0,0,0,0.7), inset 10px 8px 20px rgba(0,229,255,0.12), 0 0 40px rgba(0,229,255,0.1)",
        zIndex: 1,
        pointerEvents: "none",
        animation: "floatYSlow 14s ease-in-out infinite",
      }}>
        {/* Ice surface details */}
        <div style={{ position:"absolute", top:"20%", left:"10%", right:"10%", height:"3px", background:"rgba(0,229,255,0.15)", borderRadius:"50%", filter:"blur(3px)" }} />
        <div style={{ position:"absolute", top:"45%", left:"5%",  right:"5%",  height:"2px", background:"rgba(0,229,255,0.1)",  borderRadius:"50%", filter:"blur(2px)" }} />
        <div style={{ position:"absolute", top:"65%", left:"15%", right:"15%", height:"2px", background:"rgba(255,255,255,0.06)",borderRadius:"50%", filter:"blur(3px)" }} />
      </div>

      {/* Ice planet glow */}
      <div style={{
        position:"fixed",
        bottom:"0", left:"-80px",
        width:"320px", height:"320px",
        borderRadius:"50%",
        background:"radial-gradient(circle, rgba(0,229,255,0.06) 0%, transparent 70%)",
        zIndex:0,
        pointerEvents:"none",
      }} />

      {/* Mid-page small rocky planet */}
      <div style={{
        position: "absolute",
        top: "140vh",
        right: "4vw",
        width: "90px",
        height: "90px",
        borderRadius: "50%",
        background: "radial-gradient(ellipse at 40% 35%, #2a1a0a, #120a04 60%, #080402)",
        boxShadow: "inset -8px -6px 16px rgba(0,0,0,0.8), inset 5px 4px 10px rgba(251,191,36,0.1), 0 0 25px rgba(251,191,36,0.08)",
        zIndex: 1,
        pointerEvents: "none",
        animation: "floatY 10s ease-in-out infinite",
      }} />

      {/* Comet streaks — CSS pseudo animation via keyframe divs */}
      <div style={{
        position:"fixed",
        top:"25vh", left:"-200px",
        width:"180px", height:"2px",
        background:"linear-gradient(90deg, transparent, rgba(0,229,255,0.7), rgba(255,255,255,0.9), transparent)",
        borderRadius:"2px",
        transform:"rotate(-12deg)",
        animation:"cometFly 12s ease-in-out infinite 3s",
        zIndex:2,
        pointerEvents:"none",
        filter:"blur(0.5px)",
      }} />

      {/* Distant galaxy smear */}
      <div style={{
        position:"absolute",
        top:"60vh", left:"8vw",
        width:"120px", height:"30px",
        background:"radial-gradient(ellipse, rgba(192,132,252,0.08) 0%, transparent 80%)",
        borderRadius:"50%",
        transform:"rotate(-20deg)",
        zIndex:0,
        pointerEvents:"none",
        filter:"blur(4px)",
      }} />

      <style>{`
        @keyframes cometFly {
          0%   { left: -200px; opacity: 0; }
          10%  { opacity: 1; }
          90%  { opacity: 1; }
          100% { left: 110vw; opacity: 0; }
        }
        @keyframes orbitMoon {
          from { transform: rotate(0deg) translateX(80px) rotate(0deg); }
          to   { transform: rotate(360deg) translateX(80px) rotate(-360deg); }
        }
        @keyframes floatYSlow {
          0%,100% { transform: translateY(0px); }
          50%     { transform: translateY(-18px); }
        }
      `}</style>
    </>
  );
}
