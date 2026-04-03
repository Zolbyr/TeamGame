"use client";

import { useState } from "react";
import FlappyPixel from "./_components/FlappyPixel";
import TypeRacer from "./_components/TypeRacer";

export default function Home() {
  const [screen, setScreen] = useState<"menu" | "flappy" | "typeracer">("menu");

  if (screen === "flappy") return <FlappyPixel onExit={() => setScreen("menu")} />;
  if (screen === "typeracer") return <TypeRacer onExit={() => setScreen("menu")} />;

  return (
    <div style={styles.page}>
      <div style={styles.stars}>
        {[[5,3],[12,8],[25,4],[38,6],[52,2],[65,9],[78,5],[90,7],[15,15],[45,12],[70,3],[85,14],[30,10],[60,8],[20,6],[55,14],[42,9],[75,4],[33,16],[88,8],[18,12],[62,6],[95,10],[48,5]].map(([x,y],i)=>(
          <div key={i} style={{position:"absolute",left:`${x}%`,top:`${y}%`,width:i%3===0?3:2,height:i%3===0?3:2,background:"#fff",opacity:.1+Math.random()*.25,borderRadius:1}}/>
        ))}
      </div>

      <svg style={styles.clouds} viewBox="0 0 400 120" preserveAspectRatio="none">
        <g opacity=".25" fill="#4a80b4">
          <rect x="40" y="30" width="12" height="8"/><rect x="48" y="22" width="16" height="16"/><rect x="60" y="26" width="20" height="12"/><rect x="76" y="30" width="12" height="8"/><rect x="52" y="18" width="8" height="8"/>
        </g>
        <g opacity=".2" fill="#5a90c4">
          <rect x="220" y="40" width="14" height="8"/><rect x="230" y="32" width="20" height="16"/><rect x="246" y="36" width="16" height="12"/><rect x="258" y="40" width="10" height="8"/>
        </g>
        <g opacity=".15" fill="#6aa0d4">
          <rect x="330" y="20" width="10" height="6"/><rect x="336" y="14" width="14" height="12"/><rect x="346" y="16" width="12" height="10"/><rect x="354" y="20" width="8" height="6"/>
        </g>
      </svg>

      <svg style={styles.forest} viewBox="0 0 400 100" preserveAspectRatio="none">
        <defs><linearGradient id="fg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0a1628"/><stop offset="1" stopColor="#060d1a"/></linearGradient></defs>
        <path d="M0,100 L0,55 L8,50 L12,55 L16,42 L20,55 L24,48 L28,55 L32,38 L36,55 L40,50 L44,55 L48,35 L52,55 L56,48 L60,55 L64,40 L68,55 L72,50 L76,55 L80,32 L84,55 L88,45 L92,55 L96,38 L100,55 L104,50 L108,55 L112,42 L116,55 L120,35 L124,55 L128,48 L132,55 L136,30 L140,55 L144,50 L148,55 L152,40 L156,55 L160,45 L164,55 L168,35 L172,55 L176,50 L180,55 L184,28 L188,55 L192,48 L196,55 L200,38 L204,55 L208,50 L212,55 L216,42 L220,55 L224,45 L228,55 L232,32 L236,55 L240,50 L244,55 L248,36 L252,55 L256,48 L260,55 L264,40 L268,55 L272,50 L276,55 L280,30 L284,55 L288,48 L292,55 L296,42 L300,55 L304,50 L308,55 L312,35 L316,55 L320,45 L324,55 L328,38 L332,55 L336,50 L340,55 L344,28 L348,55 L352,48 L356,55 L360,40 L364,55 L368,50 L372,55 L376,34 L380,55 L384,48 L388,55 L392,42 L396,55 L400,50 L400,100 Z" fill="url(#fg)"/>
      </svg>

      <div style={styles.content}>
        {/* Title */}
        <div style={styles.titleWrap}>
          <div style={styles.titleIcon}>🎮</div>
          <h1 style={styles.title}>TEAM GAMES</h1>
          <p style={styles.subtitle}>ТОГЛООМ СОНГООРОЙ</p>
        </div>

        <div style={styles.btnList}>
          <button
            style={styles.gameBtn}
            onClick={() => setScreen("flappy")}
            onMouseEnter={e => {
              e.currentTarget.style.borderBottomWidth = "3px";
              e.currentTarget.style.transform = "translateY(2px)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderBottomWidth = "6px";
              e.currentTarget.style.transform = "";
            }}
          >
            <span style={styles.gameBtnIcon}>🐦</span>
            <span style={styles.gameBtnText}>FLAPPY BIRD</span>
          </button>

          <button
            style={{ ...styles.gameBtn, background: "linear-gradient(180deg,#4a8ae8,#3570c9,#2b5db3)", borderColor: "#1f4a8a", borderBottomColor: "#18396b" }}
            onClick={() => setScreen("typeracer")}
            onMouseEnter={e => {
              e.currentTarget.style.borderBottomWidth = "3px";
              e.currentTarget.style.transform = "translateY(2px)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderBottomWidth = "6px";
              e.currentTarget.style.transform = "";
            }}
          >
            <span style={styles.gameBtnIcon}>⌨️</span>
            <span style={styles.gameBtnText}>TYPERACER</span>
          </button>
        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh",
    position: "relative",
    overflow: "hidden",
    background: "linear-gradient(180deg, #0c1445 0%, #162055 30%, #1a2a6c 50%, #1d3461 70%, #0d1b2a 100%)",
    fontFamily: "'Courier New', monospace",
  },
  stars: { position: "absolute", inset: 0, pointerEvents: "none" },
  clouds: { position: "absolute", top: 0, left: 0, width: "100%", height: "35%", pointerEvents: "none" },
  forest: { position: "absolute", bottom: 0, left: 0, width: "100%", height: "28%", pointerEvents: "none" },
  content: {
    position: "relative", zIndex: 1,
    display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
    minHeight: "100vh", padding: 24,
  },
  titleWrap: { textAlign: "center", marginBottom: 40 },
  titleIcon: { fontSize: 56, marginBottom: 12, filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.4))" },
  title: {
    fontSize: 32, fontWeight: 900, color: "#fff", letterSpacing: 6, margin: "0 0 8px",
    textShadow: "3px 3px 0 #0c1445, 5px 5px 0 rgba(0,0,0,0.3)",
  },
  subtitle: { fontSize: 13, color: "#6a8cbc", letterSpacing: 3, margin: 0 },
  btnList: {
    display: "flex", flexDirection: "column", gap: 14,
    width: "100%", maxWidth: 320, alignItems: "center",
  },
  gameBtn: {
    width: "100%",
    padding: "18px 28px",
    background: "linear-gradient(180deg, #e8654a, #c94a35, #b33d2b)",
    border: "3px solid #8a2e1f",
    borderBottom: "6px solid #6b2318",
    borderRadius: 6,
    color: "#fff",
    fontSize: 18,
    fontWeight: 900,
    fontFamily: "'Courier New', monospace",
    letterSpacing: 3,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    transition: "all 0.1s",
    textTransform: "uppercase",
  },
  gameBtnIcon: { fontSize: 26 },
  gameBtnText: {},
};