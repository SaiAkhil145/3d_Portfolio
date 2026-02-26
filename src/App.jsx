import { useState } from "react";
import CustomCursor    from "./components/CustomCursor";
import SpaceBackground from "./components/SpaceBackground";
import HeroCanvas      from "./components/HeroCanvas";
import Nav             from "./components/Nav";
import ProjectCard     from "./components/ProjectCard";
import SkillsSection   from "./components/SkillsSection";
import { Section, SectionLabel, SectionTitle, GradientText, Divider } from "./components/UI";
import { C, heroData, projects, experience, socialLinks } from "./data";

// ── Animated gradient keyframes injected once ─────────────────────────────
const extraStyles = `
  @keyframes gradientShift {
    0%   { background-position: 0% 50%; }
    50%  { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }
`;

export default function App() {
  const [formData, setFormData] = useState({ name:"", email:"", message:"" });
  const [formSent, setFormSent] = useState(false);
  const [hovSocial, setHovSocial] = useState(null);

  const handleSubmit = () => {
    if (formData.name && formData.email && formData.message) {
      setFormSent(true);
      setTimeout(() => setFormSent(false), 3000);
      setFormData({ name:"", email:"", message:"" });
    }
  };

  return (
    <>
      <style>{extraStyles}</style>

      {/* Custom cursor */}
      <CustomCursor />

      {/* Space background — fixed stars, planets, nebula */}
      <SpaceBackground />

      {/* All page content sits above background (z-index > 0) */}
      <div style={{ position:"relative", zIndex:2, minHeight:"100vh" }}>
        <Nav />

        {/* ── HERO ─────────────────────────────────────────────────── */}
        <section id="hero" style={{ position:"relative", height:"100vh", display:"flex", alignItems:"center", overflow:"hidden" }}>
          {/* Three.js torus knot — subtle, alpha background */}
          <HeroCanvas />

          {/* Scan line */}
          <div style={{
            position:"absolute", left:0, right:0, height:"2px",
            background:`linear-gradient(90deg, transparent, ${C.cyan}50, ${C.violet}50, transparent)`,
            animation:"scan 6s linear infinite", pointerEvents:"none",
          }} />

          {/* Soft glow halos */}
          <div style={{ position:"absolute", top:"8%",  right:"8%",  width:"460px", height:"460px", borderRadius:"50%", background:`radial-gradient(circle, ${C.cyan}06,   transparent 70%)`, pointerEvents:"none" }} />
          <div style={{ position:"absolute", bottom:"12%",right:"18%", width:"340px", height:"340px", borderRadius:"50%", background:`radial-gradient(circle, ${C.violet}07, transparent 70%)`, pointerEvents:"none" }} />

          <div style={{ position:"relative", zIndex:10, maxWidth:"1200px", margin:"0 auto", padding:"0 44px", width:"100%" }}>
            <div style={{ maxWidth:"660px" }}>

              {/* "Available" badge */}
              <div style={{
                display:"inline-flex", alignItems:"center", gap:"8px",
                padding:"7px 18px", borderRadius:"24px",
                border:`1px solid ${C.emerald}44`, background:`${C.emerald}0b`,
                marginBottom:"28px", animation:"fadeUp 0.6s ease forwards",
              }}>
                <div style={{ width:"7px", height:"7px", borderRadius:"50%", background:C.emerald, boxShadow:`0 0 8px ${C.emerald}`, animation:"glowPulse 2s ease infinite" }} />
                <span style={{ fontSize:"11px", color:C.emerald, letterSpacing:"0.16em", fontFamily:"'Space Mono', monospace" }}>AVAILABLE FOR WORK</span>
              </div>

              {/* Name */}
              <h1 style={{
                fontFamily:"'Syncopate', sans-serif", fontWeight:700,
                fontSize:"clamp(44px, 6.5vw, 88px)", lineHeight:1.0,
                marginBottom:"22px", animation:"fadeUp 0.7s 0.1s ease both",
              }}>
                <span style={{ color:C.white }}>SAI</span>
                <br />
                <span style={{
                  background:`linear-gradient(135deg, ${C.cyan}, ${C.violet}, ${C.pink})`,
                  backgroundSize:"200%",
                  WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent",
                  animation:"gradientShift 4s ease infinite",
                }}>REVU</span>
              </h1>

              {/* Role */}
              <div style={{ display:"flex", alignItems:"center", gap:"14px", marginBottom:"22px", animation:"fadeUp 0.7s 0.2s ease both" }}>
                <div style={{ width:"28px", height:"2px", background:`linear-gradient(90deg, ${C.cyan}, ${C.violet})`, borderRadius:"2px" }} />
                <span style={{ fontFamily:"'Space Mono', monospace", fontSize:"13px", color:C.cyan, letterSpacing:"0.13em" }}>MERN STACK DEVELOPER</span>
              </div>

              <p style={{ color:C.mutedHi, fontSize:"15px", lineHeight:1.88, marginBottom:"40px", animation:"fadeUp 0.7s 0.3s ease both", maxWidth:"520px" }}>
                {heroData.description}
              </p>

              {/* CTA Buttons */}
              <div style={{ display:"flex", gap:"14px", flexWrap:"wrap", animation:"fadeUp 0.7s 0.4s ease both" }}>
                <button
                  onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior:"smooth" })}
                  data-hover
                  style={{
                    padding:"14px 30px", borderRadius:"10px", border:"none",
                    background:`linear-gradient(135deg, ${C.cyan}, ${C.violet}, ${C.pink})`,
                    backgroundSize:"200%",
                    color:"#000", fontFamily:"'Syncopate', sans-serif", fontSize:"11px",
                    fontWeight:700, cursor:"none", letterSpacing:"0.09em",
                    boxShadow:`0 0 28px ${C.cyan}50`,
                    animation:"gradientShift 3s ease infinite",
                  }}
                >VIEW WORK ↓</button>
                <button
                  onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior:"smooth" })}
                  data-hover
                  style={{
                    padding:"14px 30px", borderRadius:"10px",
                    border:`1.5px solid ${C.borderHi}`, background:"transparent",
                    color:C.white, fontFamily:"'Syncopate', sans-serif", fontSize:"11px",
                    fontWeight:700, cursor:"none", letterSpacing:"0.09em",
                    transition:"border-color 0.2s, box-shadow 0.2s",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor=C.violet; e.currentTarget.style.boxShadow=`0 0 20px ${C.violet}30`; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor=C.borderHi; e.currentTarget.style.boxShadow="none"; }}
                >CONTACT ME</button>
              </div>

              {/* Social links */}
              <div style={{ display:"flex", gap:"20px", marginTop:"44px", animation:"fadeUp 0.7s 0.5s ease both" }}>
                {socialLinks.map((s) => (
                  <a
                    key={s.name} href={s.url} target="_blank" rel="noopener noreferrer"
                    data-hover
                    style={{
                      color: hovSocial===s.name ? s.color : C.muted,
                      fontSize:"11px", textDecoration:"none",
                      fontFamily:"'Space Mono', monospace",
                      transition:"color 0.2s", letterSpacing:"0.05em",
                      cursor:"none",
                    }}
                    onMouseEnter={() => setHovSocial(s.name)}
                    onMouseLeave={() => setHovSocial(null)}
                  >{s.name}</a>
                ))}
              </div>

            </div>
          </div>

          {/* Scroll indicator */}
          <div style={{ position:"absolute", bottom:"28px", left:"50%", transform:"translateX(-50%)", display:"flex", flexDirection:"column", alignItems:"center", gap:"8px" }}>
            <span style={{ fontSize:"10px", color:"#333", fontFamily:"'Space Mono', monospace", letterSpacing:"0.22em" }}>SCROLL</span>
            <div style={{ width:"1px", height:"44px", background:`linear-gradient(to bottom, ${C.cyan}, ${C.violet}, transparent)`, animation:"glowPulse 2.2s ease infinite" }} />
          </div>
        </section>

        <Divider c1={C.cyan} c2={C.violet} />

        {/* ── PROJECTS ──────────────────────────────────────────────── */}
        <Section id="projects">
          <SectionLabel color={C.cyan}>02 — Featured Work</SectionLabel>
          <SectionTitle>
            PROJECTS<br />
            <GradientText from={C.violet} to={C.pink}>THAT SHIP.</GradientText>
          </SectionTitle>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(320px, 1fr))", gap:"26px" }}>
            {projects.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
          </div>
        </Section>

        <Divider c1={C.violet} c2={C.pink} />

        {/* ── SKILLS ─────────────────────────────────────────────────── */}
        <Section id="skills">
          <SectionLabel color={C.violet}>03 — Toolkit</SectionLabel>
          <SectionTitle>
            SKILLS &<br />
            <GradientText from={C.pink} to={C.amber}>STACK.</GradientText>
          </SectionTitle>
          <SkillsSection />
        </Section>

        <Divider c1={C.pink} c2={C.amber} />

        {/* ── EXPERIENCE ────────────────────────────────────────────── */}
        <Section id="experience">
          <SectionLabel color={C.pink}>04 — Background</SectionLabel>
          <SectionTitle>
            WORK<br />
            <GradientText from={C.amber} to={C.emerald}>HISTORY.</GradientText>
          </SectionTitle>

          {experience.map((e, i) => (
            <div key={i} style={{
              position:"relative",
              background:`linear-gradient(135deg, ${C.bgCard}, ${C.bg})`,
              border:`1px solid ${C.border}`,
              borderRadius:"20px", padding:"44px 48px", overflow:"hidden",
            }}>
              {/* Coloured left bar */}
              <div style={{ position:"absolute", left:0, top:0, bottom:0, width:"4px", background:`linear-gradient(to bottom, ${C.cyan}, ${C.violet}, ${C.pink})`, borderRadius:"4px 0 0 4px" }} />
              {/* Corner glows */}
              <div style={{ position:"absolute", top:0, right:0, width:"240px", height:"240px", background:`radial-gradient(circle at top right, ${C.violet}0a, transparent 70%)`, pointerEvents:"none" }} />
              <div style={{ position:"absolute", bottom:0, left:"60px", width:"180px", height:"180px", background:`radial-gradient(circle at bottom left, ${C.cyan}06, transparent 70%)`, pointerEvents:"none" }} />

              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", flexWrap:"wrap", gap:"14px", marginBottom:"30px" }}>
                <div>
                  <h3 style={{ fontFamily:"'Syncopate', sans-serif", fontSize:"18px", fontWeight:700, color:C.white, marginBottom:"8px" }}>{e.role}</h3>
                  <span style={{
                    fontFamily:"'Space Mono', monospace", fontSize:"13px",
                    background:`linear-gradient(90deg, ${C.cyan}, ${C.violet})`,
                    WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent",
                  }}>{e.company}</span>
                </div>
                <span style={{
                  padding:"7px 18px", borderRadius:"24px", fontSize:"11px",
                  background:`${C.amber}12`, color:C.amber,
                  border:`1px solid ${C.amber}44`,
                  fontFamily:"'Space Mono', monospace", whiteSpace:"nowrap",
                }}>{e.duration}</span>
              </div>

              <div style={{ display:"flex", flexDirection:"column", gap:"14px" }}>
                {e.points.map((pt, j) => (
                  <div key={j} style={{ display:"flex", gap:"14px", alignItems:"flex-start" }}>
                    <span style={{ color:[C.cyan,C.violet,C.pink,C.amber,C.emerald][j%5], fontSize:"12px", lineHeight:1.6, flexShrink:0 }}>◆</span>
                    <span style={{ color:C.mutedHi, fontSize:"14px", lineHeight:1.65 }}>{pt}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </Section>

        <Divider c1={C.amber} c2={C.emerald} />

        {/* ── CONTACT ───────────────────────────────────────────────── */}
        <Section id="contact">
          <SectionLabel color={C.emerald}>05 — Let's Connect</SectionLabel>
          <SectionTitle>
            GET IN<br />
            <GradientText from={C.cyan} to={C.emerald}>TOUCH.</GradientText>
          </SectionTitle>

          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"40px" }}>
            {/* Left — info */}
            <div>
              <p style={{ color:C.mutedHi, fontSize:"15px", lineHeight:1.88, marginBottom:"36px" }}>
                I'm currently open to new opportunities. Whether you have a project in mind or just want to say hi — my inbox is always open.
              </p>

              <div style={{ display:"flex", flexDirection:"column", gap:"18px", marginBottom:"36px" }}>
                {[
                  { icon:"📧", text:"yourmail@gmail.com", color:C.cyan   },
                  { icon:"📍", text:"India",              color:C.violet },
                ].map(({ icon, text, color }) => (
                  <div key={text} style={{ display:"flex", gap:"14px", alignItems:"center" }}>
                    <div style={{ width:"38px", height:"38px", borderRadius:"10px", background:`${color}14`, border:`1px solid ${color}30`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"18px", flexShrink:0 }}>
                      {icon}
                    </div>
                    <span style={{ fontFamily:"'Space Mono', monospace", color:C.mutedHi, fontSize:"13px" }}>{text}</span>
                  </div>
                ))}
              </div>

              <div style={{ display:"flex", gap:"10px", flexWrap:"wrap" }}>
                {socialLinks.map((s) => (
                  <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" data-hover style={{
                    padding:"10px 18px", borderRadius:"10px", textDecoration:"none",
                    border:`1px solid ${C.border}`, background:C.bgCard,
                    color:C.muted, fontSize:"12px", fontFamily:"'Space Mono', monospace",
                    transition:"all 0.2s", cursor:"none",
                  }}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor=s.color; e.currentTarget.style.color=s.color; e.currentTarget.style.boxShadow=`0 0 14px ${s.color}2e`; }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor=C.border; e.currentTarget.style.color=C.muted; e.currentTarget.style.boxShadow="none"; }}
                  >{s.name}</a>
                ))}
              </div>
            </div>

            {/* Right — Form */}
            <div style={{
              background:`linear-gradient(135deg, ${C.bgCard2}, ${C.bg})`,
              border:`1px solid ${C.border}`, borderRadius:"20px", padding:"34px",
              position:"relative", overflow:"hidden",
            }}>
              <div style={{ position:"absolute", top:0, right:0, width:"150px", height:"150px", background:`radial-gradient(circle at top right, ${C.cyan}09, transparent 70%)`, pointerEvents:"none" }} />
              <div style={{ position:"absolute", bottom:0, left:0, width:"150px", height:"150px", background:`radial-gradient(circle at bottom left, ${C.violet}09, transparent 70%)`, pointerEvents:"none" }} />

              {formSent ? (
                <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"44px 0", gap:"16px" }}>
                  <span style={{ fontSize:"52px", animation:"floatY 2s ease infinite" }}>🚀</span>
                  <span style={{
                    fontFamily:"'Syncopate', sans-serif", fontSize:"14px", letterSpacing:"0.1em",
                    background:`linear-gradient(90deg, ${C.emerald}, ${C.cyan})`,
                    WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent",
                  }}>MESSAGE SENT!</span>
                </div>
              ) : (
                <div style={{ display:"flex", flexDirection:"column", gap:"16px" }}>
                  {[{ k:"name",  l:"Your Name",  t:"text"  },
                    { k:"email", l:"Your Email", t:"email" }].map(({ k, l, t }) => (
                    <div key={k}>
                      <label style={{ fontSize:"10px", color:C.violet, fontFamily:"'Space Mono', monospace", letterSpacing:"0.16em", display:"block", marginBottom:"7px" }}>{l.toUpperCase()}</label>
                      <input type={t} value={formData[k]}
                        onChange={(e) => setFormData((f) => ({ ...f, [k]: e.target.value }))}
                        style={{ width:"100%", padding:"12px 16px", background:"#050515", border:`1px solid ${C.border}`, borderRadius:"10px", color:C.white, fontSize:"14px", fontFamily:"'Space Mono', monospace", outline:"none", transition:"border-color 0.2s" }}
                        onFocus={(e) => e.target.style.borderColor = C.cyan}
                        onBlur={(e)  => e.target.style.borderColor = C.border}
                      />
                    </div>
                  ))}
                  <div>
                    <label style={{ fontSize:"10px", color:C.violet, fontFamily:"'Space Mono', monospace", letterSpacing:"0.16em", display:"block", marginBottom:"7px" }}>MESSAGE</label>
                    <textarea rows={4} value={formData.message}
                      onChange={(e) => setFormData((f) => ({ ...f, message: e.target.value }))}
                      style={{ width:"100%", padding:"12px 16px", background:"#050515", border:`1px solid ${C.border}`, borderRadius:"10px", color:C.white, fontSize:"14px", fontFamily:"'Space Mono', monospace", outline:"none", resize:"vertical", transition:"border-color 0.2s" }}
                      onFocus={(e) => e.target.style.borderColor = C.violet}
                      onBlur={(e)  => e.target.style.borderColor = C.border}
                    />
                  </div>
                  <button onClick={handleSubmit} data-hover style={{
                    padding:"14px", borderRadius:"10px", border:"none",
                    background:`linear-gradient(135deg, ${C.cyan}, ${C.violet}, ${C.pink})`,
                    backgroundSize:"200%",
                    color:"#000", fontFamily:"'Syncopate', sans-serif", fontSize:"11px",
                    fontWeight:700, cursor:"none", letterSpacing:"0.1em",
                    boxShadow:`0 4px 22px ${C.violet}40`,
                    animation:"gradientShift 3s ease infinite",
                  }}>SEND MESSAGE ↗</button>
                </div>
              )}
            </div>
          </div>
        </Section>

        {/* ── FOOTER ────────────────────────────────────────────────── */}
        <footer style={{
          borderTop:`1px solid ${C.border}`,
          padding:"36px 44px",
          display:"flex", justifyContent:"space-between", alignItems:"center",
          flexWrap:"wrap", gap:"16px",
          background:"#030310",
          position:"relative", overflow:"hidden",
        }}>
          <div style={{ position:"absolute", inset:0, background:`linear-gradient(90deg, ${C.cyan}04, transparent 40%, ${C.violet}04 70%, ${C.pink}04)`, pointerEvents:"none" }} />

          <div style={{ fontFamily:"'Syncopate', sans-serif", fontSize:"20px", fontWeight:700 }}>
            <span style={{ color:C.cyan }}>S</span>
            <span style={{ color:C.violet }}>R</span>
            <span style={{ color:C.pink }}>.</span>
          </div>

          <div style={{ fontFamily:"'Space Mono', monospace", fontSize:"11px", color:"#2a2a50", letterSpacing:"0.1em" }}>
            DESIGNED & BUILT BY{" "}
            <span style={{ background:`linear-gradient(90deg, ${C.cyan}, ${C.violet})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>
              SAI REVU
            </span>
            {" "}• 2025
          </div>

          <div style={{ display:"flex", gap:"18px" }}>
            {socialLinks.map((s) => (
              <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" data-hover style={{
                color:"#2a2a50", fontSize:"11px", textDecoration:"none",
                fontFamily:"'Space Mono', monospace", transition:"color 0.2s", cursor:"none",
              }}
                onMouseEnter={(e) => e.target.style.color = s.color}
                onMouseLeave={(e) => e.target.style.color = "#2a2a50"}
              >{s.name}</a>
            ))}
          </div>
        </footer>
      </div>
    </>
  );
}
