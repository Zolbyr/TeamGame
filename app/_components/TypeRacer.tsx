"use client";

import { useState, useEffect, useRef } from "react";

// ═══════════════════════════════════════
// SOURCES (maps to JSON files)
// ═══════════════════════════════════════
const SOURCES: Record<string, { file: string; label: string }> = {
  mn_proverb: { file: "/words/mn-proverbs.json", label: "🇲🇳 Зүйр үг" },
  mn_literature: { file: "/words/mn-literature.json", label: "🇲🇳 Зохиол" },
  en_classic: { file: "/words/en-classic.json", label: "🇬🇧 English" },
  programming: { file: "/words/programming.json", label: "💻 Code" },
};

const TIME_OPTS = [{ l: "1 мин", v: 60 }, { l: "2 мин", v: 120 }, { l: "3 мин", v: 180 }, { l: "5 мин", v: 300 }];

// ═══════════════════════════════════════
// WORD LOADER
// ═══════════════════════════════════════
interface WordData {
  sentences: string[];
  words: string[];
  label: string;
}

const cache: Record<string, WordData> = {};

async function loadWords(srcKey: string): Promise<WordData> {
  if (cache[srcKey]) return cache[srcKey];
  try {
    const src = SOURCES[srcKey];
    const res = await fetch(src.file);
    const data = await res.json();
    cache[srcKey] = data;
    return data;
  } catch {
    // Fallback
    return {
      label: "Fallback",
      sentences: ["the quick brown fox jumps over the lazy dog"],
      words: ["the", "quick", "brown", "fox", "jumps", "over", "lazy", "dog"],
    };
  }
}

function pickWords(data: WordData, mode: string): string[] {
  if (mode === "sentence") {
    const s = data.sentences[Math.floor(Math.random() * data.sentences.length)];
    return s.toLowerCase().split(/\s+/);
  }
  const out: string[] = [];
  for (let i = 0; i < 40; i++) out.push(data.words[Math.floor(Math.random() * data.words.length)]);
  return out;
}

// ═══════════════════════════════════════
// AVATAR
// ═══════════════════════════════════════
const SK = ["#FFDCB5","#F5C5A3","#D4A574","#C08B5C","#8D5524","#5C3A1E"];
const HR = ["#1a1a2e","#4A3120","#8B4513","#D2691E","#FFD700","#FF4500","#A855F7","#3B82F6","#EC4899","#F1F5F9"];
const OT = ["#e74c3c","#3498db","#2ecc71","#f39c12","#9b59b6","#e91e63","#00bcd4","#ff5722"];
function rAv() { return { s: Math.floor(Math.random()*6), h: Math.floor(Math.random()*10), hs: Math.floor(Math.random()*4), o: Math.floor(Math.random()*8), e: Math.floor(Math.random()*3) }; }

function Runner({ av, size = 48, wpm = 0, frame = 0 }: { av: any; size?: number; wpm?: number; frame?: number }) {
  const skin = SK[av.s]||SK[0], hair = HR[av.h]||HR[0], out = OT[av.o]||OT[0];
  const spd = wpm <= 0 ? 0 : wpm < 20 ? .15 : wpm < 40 ? .3 : .5;
  const lA = spd > 0 ? Math.sin(frame*spd)*22*(Math.min(wpm,60)/30) : 0;
  const aA = spd > 0 ? Math.sin(frame*spd+Math.PI)*18*(Math.min(wpm,60)/30) : 0;
  const bn = spd > 0 ? Math.abs(Math.sin(frame*spd))*(wpm > 40 ? 4 : 2) : 0;
  const lean = wpm > 50 ? 5 : wpm > 30 ? 2 : 0;
  return (
    <svg width={size} height={size} viewBox="0 0 48 56" style={{ flexShrink: 0 }}>
      <g transform={`translate(0,${-bn}) rotate(${lean},24,40)`}>
        <rect x="17" y="38" width="5" height="14" rx="2.5" fill={skin} transform={`rotate(${lA},19.5,38)`} />
        <rect x="26" y="38" width="5" height="14" rx="2.5" fill={skin} transform={`rotate(${-lA},28.5,38)`} />
        <rect x="14" y="26" width="20" height="14" rx="4" fill={out} />
        <rect x="8" y="28" width="6" height="12" rx="3" fill={out} opacity=".85" transform={`rotate(${aA},11,28)`} />
        <rect x="34" y="28" width="6" height="12" rx="3" fill={out} opacity=".85" transform={`rotate(${-aA},37,28)`} />
        <circle cx="24" cy="17" r="11" fill={skin} />
        <circle cx="13" cy="17" r="2" fill={skin} opacity=".8" /><circle cx="35" cy="17" r="2" fill={skin} opacity=".8" />
        {av.e===0&&<><circle cx="20" cy="16" r="1.5" fill="#1e293b"/><circle cx="28" cy="16" r="1.5" fill="#1e293b"/></>}
        {av.e===1&&<><circle cx="20" cy="16" r="2.5" fill="#fff"/><circle cx="28" cy="16" r="2.5" fill="#fff"/><circle cx="20.5" cy="16.5" r="1.2" fill="#1e293b"/><circle cx="28.5" cy="16.5" r="1.2" fill="#1e293b"/></>}
        {av.e===2&&<rect x="15" y="14.5" width="18" height="3.5" rx="1.5" fill="#1e293b"/>}
        <path d="M20 21 Q24 24 28 21" stroke="#1e293b" strokeWidth="1" fill="none" strokeLinecap="round" />
        {av.hs===0&&<path d="M13 15 Q13 5 24 4 Q35 5 35 15 L33 13 Q24 8 15 13 Z" fill={hair}/>}
        {av.hs===1&&<path d="M11 17 Q10 4 24 3 Q38 4 37 17 L37 28 L35 26 L35 13 Q24 8 13 13 L13 26 L11 28 Z" fill={hair}/>}
        {av.hs===2&&<><path d="M20 12 Q22 -1 24 -2 Q26 -1 28 12 Z" fill={hair}/><rect x="19" y="6" width="10" height="5" rx="2" fill={hair}/></>}
        {av.hs===3&&<>{[14,19,24,29,34].map((cx,i)=><circle key={i} cx={cx} cy={[9,6,4,6,9][i]} r="4" fill={hair}/>)}</>}
        {wpm>40&&<><line x1="-2" y1="22" x2="-8" y2="22" stroke="rgba(255,255,255,.25)" strokeWidth="1.5"/><line x1="-3" y1="30" x2="-9" y2="30" stroke="rgba(255,255,255,.15)" strokeWidth="1"/></>}
      </g>
    </svg>
  );
}

// ═══════════════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════════════
interface Props { onExit: () => void; }

export default function TypeRacer({ onExit }: Props) {
  const [scr, setScr] = useState<"home" | "game">("home");
  const [me, setMe] = useState({ name: "", avatar: rAv() });
  const [src, setSrc] = useState("mn_proverb");
  const [tMode, setTMode] = useState("sentence");
  const [dur, setDur] = useState(60);
  const [wordData, setWordData] = useState<WordData | null>(null);
  const [loading, setLoading] = useState(false);

  // Preload selected source
  useEffect(() => {
    setLoading(true);
    loadWords(src).then(d => { setWordData(d); setLoading(false); });
  }, [src]);

  const startGame = () => {
    if (!wordData || !me.name.trim()) return;
    setScr("game");
  };

  if (scr === "home") return (
    <TRHome me={me} setMe={setMe} src={src} setSrc={setSrc}
      tMode={tMode} setTMode={setTMode} dur={dur} setDur={setDur}
      loading={loading} onStart={startGame} onExit={onExit} />
  );

  if (!wordData) return null;
  return <TRGame me={me} wordData={wordData} src={src} tMode={tMode} dur={dur}
    onBack={() => setScr("home")} onExit={onExit} />;
}

// ═══════════════════════════════════════
// HOME
// ═══════════════════════════════════════
function TRHome({ me, setMe, src, setSrc, tMode, setTMode, dur, setDur, loading, onStart, onExit }: any) {
  const srcKeys = Object.keys(SOURCES);
  return (
    <div style={P.bg}><div style={P.center}>
      <div style={{ maxWidth: 380, width: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}>
        <button onClick={onExit} style={P.backBtn}>← ЦЭСРҮҮ</button>
        <div style={{ textAlign: "center", marginBottom: 16 }}>
          <Runner av={me.avatar} size={64} wpm={0} frame={0} />
          <h1 style={P.h1}>TYPERACER</h1>
          <p style={P.sub}>ХУРДАН БИЧЭЭД ГҮЙ</p>
        </div>

        <div style={{ display: "flex", gap: 8, width: "100%", marginBottom: 14 }}>
          <input value={me.name} onChange={(e: any) => setMe((p: any) => ({ ...p, name: e.target.value }))}
            placeholder="✏️ Нэрээ бичнэ үү..." maxLength={15} style={P.inp} />
          <button onClick={() => setMe((p: any) => ({ ...p, avatar: rAv() }))} style={P.dice}>🎲</button>
        </div>

        <div style={P.sBox}>
          <div style={P.sRow}>
            <span style={P.sLabel}>📚 Текст</span>
            <div style={P.sOpts}>{srcKeys.map(k => (
              <button key={k} onClick={() => setSrc(k)}
                style={{ ...P.chip, ...(src === k ? P.chipOn : {}) }}>{SOURCES[k].label}</button>
            ))}</div>
          </div>
          <div style={P.sRow}>
            <span style={P.sLabel}>📝 Горим</span>
            <div style={P.sOpts}>
              <button onClick={() => setTMode("sentence")} style={{ ...P.chip, ...(tMode === "sentence" ? P.chipOn : {}) }}>Өгүүлбэр</button>
              <button onClick={() => setTMode("word")} style={{ ...P.chip, ...(tMode === "word" ? P.chipOn : {}) }}>Үгс</button>
            </div>
          </div>
          <div style={P.sRow}>
            <span style={P.sLabel}>⏱️ Хугацаа</span>
            <div style={P.sOpts}>{TIME_OPTS.map(o => (
              <button key={o.v} onClick={() => setDur(o.v)}
                style={{ ...P.chip, ...(dur === o.v ? P.chipOn : {}) }}>{o.l}</button>
            ))}</div>
          </div>
        </div>

        <button style={{ ...P.mainBtn, opacity: loading || !me.name.trim() ? 0.4 : 1 }}
          onClick={onStart} disabled={loading || !me.name.trim()}>
          {loading ? "⏳ АЧААЛЛАЖ БАЙНА..." : "🎮 ТОГЛОХ"}
        </button>
      </div>
    </div></div>
  );
}

// ═══════════════════════════════════════
// GAME
// ═══════════════════════════════════════
function TRGame({ me, wordData, src, tMode, dur, onBack, onExit }: any) {
  const [words, setWords] = useState(() => pickWords(wordData, tMode));
  const [input, setInput] = useState("");
  const [wIdx, setWIdx] = useState(0);
  const [started, setStarted] = useState(false);
  const [tLeft, setTLeft] = useState(dur);
  const [done, setDone] = useState(false);
  const [frame, setFrame] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [total, setTotal] = useState(0);
  const [wDone, setWDone] = useState(0);
  const [sTime, setSTime] = useState<number | null>(null);
  const [wpm, setWpm] = useState(0);
  const [liveWpm, setLiveWpm] = useState(0);
  const [lastKeyTime, setLastKeyTime] = useState(0);
  const [recentKeys, setRecentKeys] = useState<number[]>([]);
  const iRef = useRef<HTMLInputElement>(null);
  const tRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const wcRef = useRef<HTMLDivElement>(null);

  // More words from same source
  useEffect(() => {
    if (wIdx >= words.length - 10) {
      setWords(p => [...p, ...pickWords(wordData, tMode)]);
    }
  }, [wIdx, wordData, tMode]);

  useEffect(() => {
    if (!started || done) return;
    tRef.current = setInterval(() => {
      setTLeft(p => { if (p <= 1) { clearInterval(tRef.current!); setDone(true); return 0; } return p - 1; });
    }, 1000);
    return () => { if (tRef.current) clearInterval(tRef.current); };
  }, [started, done]);

  // Frame animation + live WPM: only run when actively typing
  useEffect(() => {
    if (!started || done) return;
    const f = setInterval(() => {
      const now = Date.now();
      const timeSinceKey = now - lastKeyTime;
      // Stop running after 1.5 seconds of no typing
      if (timeSinceKey > 1500 || lastKeyTime === 0) {
        setLiveWpm(0);
      } else {
        // Calculate WPM from recent keystrokes (last 3 seconds)
        const recent = recentKeys.filter(t => now - t < 3000);
        if (recent.length >= 2) {
          const span = (now - recent[0]) / 1000 / 60; // minutes
          const chars = recent.length;
          setLiveWpm(Math.round((chars / 5) / span));
        }
        setFrame(p => p + 1);
      }
    }, 60);
    return () => clearInterval(f);
  }, [started, done, lastKeyTime, recentKeys]);

  useEffect(() => {
    if (!wcRef.current) return;
    const el = wcRef.current.querySelector('[data-active="true"]') as HTMLElement;
    if (el) { const c = wcRef.current; if (el.offsetTop > c.scrollTop + c.clientHeight - 50) c.scrollTop = el.offsetTop - 30; }
  }, [wIdx]);

  useEffect(() => { if (started) iRef.current?.focus(); }, [started, wIdx]);

  const cw = words[wIdx] || "";
  const curWpm = sTime ? Math.round((wDone / ((Date.now() - sTime) / 60000)) || 0) : 0;
  useEffect(() => { setWpm(curWpm); }, [curWpm]);
  const acc = total > 0 ? Math.round((correct / total) * 100) : 100;
  const prog = dur > 0 ? ((dur - tLeft) / dur) * 100 : 0;
  const speedText = liveWpm === 0 ? "🧍 Зогссон" : liveWpm < 20 ? "🚶 Алхаж байна" : liveWpm < 40 ? "🏃 Гүйж байна" : "🏃‍♂️💨 Нисч байна!";

  const handleKey = (e: React.KeyboardEvent) => {
    if (done) return;
    if (!started) { setStarted(true); setSTime(Date.now()); }

    const now = Date.now();
    setLastKeyTime(now);
    setRecentKeys(prev => [...prev.filter(t => now - t < 3000), now]);

    if (e.key === " ") {
      e.preventDefault();
      if (input.length > 0) {
        setTotal(p => p + cw.length);
        if (input.toLowerCase() === cw.toLowerCase()) setCorrect(p => p + cw.length);
        setWDone(p => p + 1);
        setWIdx(p => p + 1);
        setInput("");
      }
      return;
    }
    if (e.key === "Backspace") { setInput(p => p.slice(0, -1)); return; }
    if (e.key.length === 1) setInput(p => p + e.key);
  };

  // ─── RESULT ───
  if (done) {
    const fW = sTime ? Math.round((wDone / ((Date.now() - sTime) / 60000)) || 0) : 0;
    const fA = total > 0 ? Math.round((correct / total) * 100) : 100;
    return (
      <div style={P.bg}><div style={P.center}>
        <div style={{ maxWidth: 380, width: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ fontSize: 48, marginBottom: 8 }}>🏁</div>
          <h2 style={P.h1}>ДУУСЛАА!</h2>
          <div style={{ width: "100%", background: "rgba(10,22,40,.5)", border: "2px solid #1e2d4a", borderRadius: 4, padding: 16, marginBottom: 16, textAlign: "center" }}>
            <Runner av={me.avatar} size={56} wpm={0} />
            <p style={{ color: "#e2e8f0", fontSize: 15, fontWeight: 800, fontFamily: "monospace", margin: "8px 0" }}>{me.name}</p>
            <div style={{ display: "flex", gap: 8 }}>
              {[[fW, "#f39c12", "WPM"], [`${fA}%`, fA >= 90 ? "#2ecc71" : "#f39c12", "ACC"], [wDone, "#4a8ae8", "ҮГ"]].map(([v, c, l], i) => (
                <div key={i} style={P.stat}>
                  <span style={{ ...P.statN, color: c as string }}>{v}</span>
                  <span style={P.statL}>{l as string}</span>
                </div>
              ))}
            </div>
          </div>
          <button style={P.mainBtn} onClick={onBack}>🔄 ДАХИН</button>
          <div style={{ height: 8 }} />
          <button style={P.secBtn} onClick={onExit}>← ЦЭС</button>
        </div>
      </div></div>
    );
  }

  // ─── GAME ───
  return (
    <div style={P.gameBg} onClick={() => iRef.current?.focus()}>
      <div style={P.gTop}>
        <button onClick={() => { if (tRef.current) clearInterval(tRef.current); onExit(); }} style={P.backBtn}>← ЦЭС</button>
        <span style={{
          ...P.timerBig,
          color: tLeft <= 10 ? "#e74c3c" : tLeft <= 30 ? "#f39c12" : "#fff",
          animation: tLeft <= 10 ? "blink .5s infinite" : "none",
        }}>
          {Math.floor(tLeft / 60)}:{(tLeft % 60).toString().padStart(2, "0")}
        </span>
        <div style={{ display: "flex", gap: 14 }}>
          <div style={{ textAlign: "center" }}>
            <span style={{ color: "#f39c12", fontSize: 18, fontWeight: 800, display: "block", fontFamily: "monospace" }}>{wpm}</span>
            <span style={{ color: "#3e5070", fontSize: 9 }}>WPM</span>
          </div>
          <div style={{ textAlign: "center" }}>
            <span style={{ color: acc >= 90 ? "#2ecc71" : "#f39c12", fontSize: 18, fontWeight: 800, display: "block", fontFamily: "monospace" }}>{acc}%</span>
            <span style={{ color: "#3e5070", fontSize: 9 }}>ACC</span>
          </div>
        </div>
      </div>

      {/* Progress */}
      <div style={{ height: 3, background: "rgba(255,255,255,.04)", margin: "0 16px" }}>
        <div style={{ height: "100%", borderRadius: 2, background: "linear-gradient(90deg,#e8654a,#f39c12)", width: `${prog}%`, transition: "width 1s linear" }} />
      </div>

      {/* Runner */}
      <div style={P.raceBox}>
        <div style={P.lane}>
          <div style={P.laneTrack} />
          <div style={{ position: "absolute", left: `${Math.min(prog, 96)}%`, top: -6, transition: "left .3s" }}>
            <Runner av={me.avatar} size={40} wpm={liveWpm} frame={frame} />
          </div>
        </div>
        <p style={{ textAlign: "center", fontSize: 11, color: "#3e5070", fontFamily: "monospace", margin: "12px 0 0" }}>{speedText}</p>
      </div>

      {/* Words */}
      <div ref={wcRef} style={P.wordBox}>
        {!started ? (
          <div style={{ textAlign: "center", padding: "30px 0" }}>
            <p style={{ color: "#4a6a8e", fontSize: 14, fontFamily: "monospace" }}>⌨️ БИЧИЖ ЭХЛЭХЭД ТАЙМЕР АСНА</p>
          </div>
        ) : (
          <div style={{ lineHeight: 2.2 }}>
            {words.map((w, wi) => {
              const isA = wi === wIdx, isP = wi < wIdx;
              return (
                <span key={wi} data-active={isA ? "true" : "false"} style={{
                  display: "inline-block", marginRight: 8, marginBottom: 4,
                  borderBottom: isA ? "2px solid rgba(232,101,74,.4)" : "none",
                }}>
                  {w.split("").map((ch, ci) => {
                    let col = "#2a3a5c";
                    if (isP) col = "#2ecc71";
                    if (isA) {
                      if (ci < input.length) col = input[ci]?.toLowerCase() === ch.toLowerCase() ? "#2ecc71" : "#e74c3c";
                      else if (ci === input.length) col = "#f1f5f9";
                    }
                    return (
                      <span key={ci} style={{
                        color: col, fontSize: 20,
                        fontFamily: "'JetBrains Mono','Fira Code','Courier New',monospace",
                        fontWeight: isA && ci === input.length ? 800 : 400,
                        borderBottom: isA && ci === input.length ? "2px solid #e8654a" : "none",
                        letterSpacing: .5,
                      }}>{ch}</span>
                    );
                  })}
                  {isA && input.length > w.length && (
                    <span style={{ color: "#e74c3c", fontSize: 20, fontFamily: "monospace", background: "rgba(231,76,60,.1)", borderRadius: 2 }}>
                      {input.slice(w.length)}
                    </span>
                  )}
                </span>
              );
            })}
          </div>
        )}
      </div>

      {/* Input */}
      <div style={{ padding: "8px 16px 16px" }}>
        <input ref={iRef} value={input} onKeyDown={handleKey} onChange={() => {}}
          placeholder={started ? "бичнэ үү..." : "⌨️ бичиж эхлээрэй..."}
          autoFocus autoComplete="off" autoCapitalize="off" spellCheck={false}
          style={P.typeInp} />
      </div>

      <style>{`@keyframes blink{0%,100%{opacity:1}50%{opacity:.3}}`}</style>
    </div>
  );
}

// ═══════════════════════════════════════
// STYLES
// ═══════════════════════════════════════
const P: Record<string, React.CSSProperties> = {
  bg: { minHeight: "100vh", background: "linear-gradient(160deg,#0c1445,#162055 35%,#1a2a6c 55%,#0d1b2a)", fontFamily: "monospace", color: "#e2e8f0" },
  center: { display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "100vh", padding: 16 },
  h1: { fontSize: 24, fontWeight: 900, color: "#fff", letterSpacing: 4, margin: "4px 0", textShadow: "2px 2px 0 #0c1445" },
  sub: { fontSize: 11, color: "#6a8cbc", letterSpacing: 2, margin: 0 },
  backBtn: { alignSelf: "flex-start", background: "none", border: "none", color: "#6a8cbc", fontSize: 13, cursor: "pointer", fontFamily: "monospace", padding: 0, marginBottom: 8 },
  inp: { flex: 1, padding: "11px 14px", borderRadius: 4, border: "3px solid #1e2d4a", background: "rgba(10,22,40,.7)", color: "#e2e8f0", fontSize: 14, fontFamily: "monospace", outline: "none", boxSizing: "border-box" },
  dice: { width: 44, height: 44, borderRadius: 4, border: "3px solid #1e2d4a", background: "rgba(10,22,40,.7)", fontSize: 18, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" },
  sBox: { width: "100%", background: "rgba(10,22,40,.3)", border: "2px solid #1e2d4a", borderRadius: 4, padding: 12, marginBottom: 14 },
  sRow: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6, flexWrap: "wrap", gap: 4 },
  sLabel: { color: "#94a3b8", fontSize: 11, fontWeight: 600, minWidth: 60 },
  sOpts: { display: "flex", gap: 4, flexWrap: "wrap" },
  chip: { padding: "4px 10px", borderRadius: 4, border: "2px solid #1e2d4a", background: "rgba(10,22,40,.4)", color: "#6a8cbc", fontSize: 11, fontWeight: 700, cursor: "pointer", fontFamily: "monospace" },
  chipOn: { background: "rgba(232,101,74,.12)", borderColor: "#e8654a", color: "#e8654a" },
  mainBtn: { width: "100%", padding: "14px", borderRadius: 4, border: "3px solid #8a2e1f", borderBottom: "5px solid #6b2318", background: "linear-gradient(180deg,#e8654a,#b33d2b)", color: "#fff", fontSize: 16, fontWeight: 900, fontFamily: "monospace", letterSpacing: 2, cursor: "pointer", textTransform: "uppercase" as const },
  secBtn: { width: "100%", padding: "12px", borderRadius: 4, border: "3px solid #1e2d4a", borderBottom: "5px solid #0f1830", background: "linear-gradient(180deg,#2a3a5c,#162240)", color: "#94a3b8", fontSize: 14, fontWeight: 800, fontFamily: "monospace", letterSpacing: 1, cursor: "pointer", textTransform: "uppercase" as const },
  stat: { flex: 1, background: "rgba(10,22,40,.4)", borderRadius: 4, padding: "12px 4px", textAlign: "center" as const, border: "2px solid #1e2d4a" },
  statN: { display: "block", fontSize: 22, fontWeight: 900, fontFamily: "monospace" },
  statL: { display: "block", fontSize: 9, color: "#3e5070", fontFamily: "monospace", marginTop: 3 },
  gameBg: { minHeight: "100vh", background: "#0c1445", fontFamily: "monospace", color: "#e2e8f0", display: "flex", flexDirection: "column" as const, cursor: "text" },
  gTop: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 16px" },
  timerBig: { fontSize: 26, fontWeight: 900, fontFamily: "monospace" },
  raceBox: { padding: "10px 20px 4px" },
  lane: { position: "relative" as const, height: 44 },
  laneTrack: { position: "absolute" as const, top: 22, left: 0, right: 0, height: 4, background: "rgba(255,255,255,.03)", borderRadius: 2 },
  wordBox: { flex: 1, margin: "8px 16px", padding: "18px 22px", background: "rgba(10,22,40,.5)", border: "2px solid #1e2d4a", borderRadius: 4, overflow: "auto" as const, maxHeight: "42vh", minHeight: 100 },
  typeInp: { width: "100%", padding: "13px 16px", borderRadius: 4, border: "3px solid #1e2d4a", borderBottom: "5px solid #0f1830", background: "rgba(10,22,40,.7)", color: "#e2e8f0", fontSize: 18, fontFamily: "'JetBrains Mono','Courier New',monospace", letterSpacing: 1, outline: "none", boxSizing: "border-box" as const },
};