import { useState, useEffect } from "react";
import { C, socialLinks } from "../data";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const downloadResume = () => {
    const content = `SAI REVU
MERN Stack Developer | Associate Software Engineer
========================================
Email: yourmail@gmail.com | Location: India

LinkedIn: https://www.linkedin.com/in/sai-revu/
GitHub:   https://github.com/SaiAkhil145
LeetCode: https://leetcode.com/sairevu03

EXPERIENCE
----------
Associate Software Engineer — Busitron IT Solutions Pvt Ltd
Aug 2024 – Apr 2025
• Developed reusable React components using Hooks
• Optimized state management with Redux Toolkit
• Built dynamic validated forms for admin dashboards
• Integrated REST APIs for real-time data updates
• Delivered feature enhancements in Agile sprint cycles

SKILLS
------
React, Node.js, Express.js, MongoDB, JavaScript, HTML, CSS,
Redux Toolkit, Firebase, Java, MySQL, Next.js, System Design, DSA

PROJECTS
--------
Prescripto — Doctor Booking Platform
https://prescripto-fullstack-ten.vercel.app/

Forever — ECommerce Platform
https://forever-fullstack-xvrc.vercel.app/

CryptoPalace — Crypto Market App
https://virtualcryptopalace.netlify.app/
`;
    const blob = new Blob([content], { type: "text/plain" });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement("a");
    a.href = url;
    a.download = "Sai_Revu_Resume.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
      padding: "16px 48px",
      background: scrolled ? "rgba(6,6,26,0.88)" : "transparent",
      backdropFilter: scrolled ? "blur(28px)" : "none",
      borderBottom: scrolled ? `1px solid ${C.border}` : "none",
      transition: "all 0.35s ease",
      display: "flex", alignItems: "center", justifyContent: "space-between",
    }}>
      {/* Logo */}
      <button onClick={() => scrollTo("hero")} style={{ background:"none", border:"none", cursor:"none", padding:0 }}>
        <span style={{ fontFamily:"'Syncopate', sans-serif", fontWeight:700, fontSize:"18px", letterSpacing:"0.12em" }}>
          <span style={{ color: C.cyan }}>S</span>
          <span style={{ color: C.violet }}>R</span>
          <span style={{ color: C.pink }}>.</span>
        </span>
      </button>

      {/* Links */}
      <div style={{ display:"flex", gap:"32px" }}>
        {[["hero","Home"],["projects","Work"],["skills","Skills"],["experience","Exp"],["contact","Contact"]].map(([id, label]) => (
          <NavLink key={id} onClick={() => scrollTo(id)}>{label}</NavLink>
        ))}
      </div>

      {/* Resume */}
      <button
        onClick={downloadResume}
        data-hover
        style={{
          background: `linear-gradient(135deg, ${C.cyan}, ${C.violet})`,
          border: "none", borderRadius: "8px", padding: "9px 22px",
          color: "#000", fontFamily: "'Syncopate', sans-serif", fontSize: "10px",
          fontWeight: 700, cursor: "none", letterSpacing: "0.09em",
          boxShadow: `0 0 22px ${C.cyan}44`,
          transition: "box-shadow 0.2s",
        }}
        onMouseEnter={(e) => e.currentTarget.style.boxShadow = `0 0 32px ${C.cyan}88`}
        onMouseLeave={(e) => e.currentTarget.style.boxShadow = `0 0 22px ${C.cyan}44`}
      >
        RESUME ↓
      </button>
    </nav>
  );
}

function NavLink({ children, onClick }) {
  const [hov, setHov] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      data-hover
      style={{
        background: "none", border: "none",
        color: hov ? "#00e5ff" : "#5a5a7a",
        cursor: "none",
        fontFamily: "'Space Mono', monospace", fontSize: "11px", letterSpacing: "0.12em",
        textTransform: "uppercase", transition: "color 0.2s", padding: "4px 0",
      }}
    >
      {children}
    </button>
  );
}
