import { C } from "../data";

export function Section({ id, children }) {
  return (
    <section
      id={id}
      style={{ maxWidth: "1200px", margin: "0 auto", padding: "110px 44px" }}
    >
      {children}
    </section>
  );
}

export function SectionLabel({ children, color = C.cyan }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "10px" }}>
      <div style={{
        width: "36px", height: "2px",
        background: `linear-gradient(90deg, ${color}, transparent)`,
        borderRadius: "2px",
      }} />
      <span style={{
        fontFamily: "'Space Mono', monospace", fontSize: "11px",
        color, letterSpacing: "0.22em", textTransform: "uppercase",
      }}>
        {children}
      </span>
    </div>
  );
}

export function SectionTitle({ children }) {
  return (
    <h2 style={{
      fontFamily: "'Syncopate', sans-serif",
      fontSize: "clamp(28px, 4vw, 50px)",
      fontWeight: 700, color: C.white,
      margin: "0 0 56px",
      lineHeight: 1.08, letterSpacing: "0.03em",
    }}>
      {children}
    </h2>
  );
}

export function GradientText({ children, from, to, via }) {
  const gradient = via
    ? `linear-gradient(135deg, ${from}55, ${via}55, ${to}55)`
    : `linear-gradient(135deg, ${from}55, ${to}55)`;
  return (
    <span style={{
      background: gradient,
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
    }}>
      {children}
    </span>
  );
}

export function Divider({ c1 = C.cyan, c2 = C.violet }) {
  return (
    <div style={{
      height: "1px",
      background: `linear-gradient(90deg, transparent, ${c1}44, ${c2}44, transparent)`,
      margin: "0 44px",
    }} />
  );
}
