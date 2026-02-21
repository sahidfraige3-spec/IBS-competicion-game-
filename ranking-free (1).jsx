import { useState, useEffect } from "react";

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Rajdhani:wght@400;500;600;700&display=swap');`;

const css = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Rajdhani', sans-serif; background: #050a10; color: #e0e8ff; }
  @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
  @keyframes fade-up { from{transform:translateY(24px);opacity:0} to{transform:translateY(0);opacity:1} }
  @keyframes slide-in { from{transform:translateX(50px);opacity:0} to{transform:translateX(0);opacity:1} }
  @keyframes shimmer { 0%{background-position:-200% center} 100%{background-position:200% center} }
  @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.3} }
  @keyframes pulse-green { 0%,100%{box-shadow:0 0 5px #00ff88,0 0 15px #00ff8833} 50%{box-shadow:0 0 15px #00ff88,0 0 35px #00ff8855} }
  @keyframes confetti-fall { 0%{transform:translateY(-20px) rotate(0deg);opacity:1} 100%{transform:translateY(100vh) rotate(720deg);opacity:0} }
  @keyframes level-up { 0%{transform:scale(0) rotate(-10deg);opacity:0} 50%{transform:scale(1.3) rotate(5deg);opacity:1} 80%{transform:scale(0.95)} 100%{transform:scale(1);opacity:1} }
  @keyframes lock-shake { 0%,100%{transform:translateX(0)} 20%,60%{transform:translateX(-4px)} 40%,80%{transform:translateX(4px)} }
  @keyframes bar-fill { from{width:0} to{width:var(--w)} }
`;

const TRIVIA_SOCCER = [
  { q: "¿Cuántos jugadores tiene un equipo de fútbol en el campo?", opts: ["9","10","11","12"], a: 2 },
  { q: "¿En qué país nació el fútbol moderno?", opts: ["España","Brasil","Inglaterra","Francia"], a: 2 },
  { q: "¿Cuánto dura un partido estándar de fútbol?", opts: ["80 min","90 min","100 min","120 min"], a: 1 },
  { q: "¿Cómo se llama el torneo mundial de selecciones?", opts: ["UEFA","Copa América","Mundial FIFA","Champions"], a: 2 },
  { q: "¿Qué es un 'hat-trick'?", opts: ["Pase decisivo","3 goles en un partido","Tiro libre","Penalti"], a: 1 },
];
const TRIVIA_NFL = [
  { q: "¿Cuántos jugadores por equipo hay en el campo en NFL?", opts: ["9","10","11","12"], a: 2 },
  { q: "¿Cuántos puntos vale un touchdown?", opts: ["3","4","6","7"], a: 2 },
  { q: "¿Cómo se llama el partido final de la NFL?", opts: ["NFL Final","Super Bowl","Rose Bowl","Pro Bowl"], a: 1 },
  { q: "¿Cuántos downs tiene un equipo para avanzar 10 yardas?", opts: ["3","4","5","6"], a: 1 },
  { q: "¿Cuánto vale un field goal en NFL?", opts: ["1","2","3","4"], a: 2 },
];
const SOCCER_PLAYERS = [
  { name: "Cristiano Ronaldo", clues: ["Delantero portugués","Jugó en Real Madrid y Juventus","Conocido como CR7"] },
  { name: "Lionel Messi", clues: ["Campeón del Mundo 2022","Zurdo argentino","Juega en Inter Miami"] },
  { name: "Pelé", clues: ["3 veces campeón mundial","Brasileño legendario","El Rey del Fútbol"] },
];
const NFL_TEAMS = [
  { name: "Dallas Cowboys", clues: ["America's Team","Estrella plateada en el casco","Con sede en Texas"] },
  { name: "New England Patriots", clues: ["6 Super Bowls","Tricampeones 2001-2004","De Massachusetts"] },
  { name: "Kansas City Chiefs", clues: ["QB es Patrick Mahomes","Juegan en Arrowhead Stadium","Missouri"] },
];
const RANKING_DATA = [
  { name: "ProGamer_MX", pts: 1240, level: "Leyenda", pro: true, sport: "⚽" },
  { name: "TigerFC", pts: 980, level: "MVP", pro: true, sport: "🏈" },
  { name: "SoccerKing", pts: 870, level: "MVP", pro: false, sport: "⚽" },
  { name: "NFLBoss", pts: 740, level: "Pro", pro: true, sport: "🏈" },
  { name: "GoalMaster", pts: 690, level: "Pro", pro: false, sport: "⚽" },
  { name: "GridironHero", pts: 580, level: "Pro", pro: false, sport: "🏈" },
  { name: "CrackoFC", pts: 450, level: "Rookie", pro: false, sport: "⚽" },
  { name: "BlitzKing", pts: 390, level: "Rookie", pro: true, sport: "🏈" },
  { name: "GoalieGod", pts: 280, level: "Rookie", pro: false, sport: "⚽" },
  { name: "RedZone99", pts: 210, level: "Rookie", pro: false, sport: "🏈" },
];

const getLevel = (pts) => pts >= 1000 ? "Leyenda" : pts >= 500 ? "MVP" : pts >= 200 ? "Pro" : "Rookie";
const levelColors = { Rookie:"#aaa", Pro:"#00aaff", MVP:"#ff9f00", Leyenda:"#ff4488" };
const DAILY_LIMIT = 5;
const DUEL_COOLDOWN = 86400000;

const Confetti = ({ show }) => {
  if (!show) return null;
  return (
    <div style={{ position:"fixed", inset:0, pointerEvents:"none", zIndex:9999 }}>
      {Array.from({length:25},(_,i)=>({
        id:i, left:Math.random()*100,
        delay:Math.random()*1.2,
        color:["#00ff88","#00aaff","#ffdd00","#ff4488"][Math.floor(Math.random()*4)],
        size:5+Math.random()*7, dur:2+Math.random()*2,
      })).map(p=>(
        <div key={p.id} style={{
          position:"absolute", left:`${p.left}%`, top:"-20px",
          width:p.size, height:p.size, background:p.color,
          borderRadius:Math.random()>.5?"50%":"2px",
          animation:`confetti-fall ${p.dur}s ${p.delay}s ease-in forwards`,
        }}/>
      ))}
    </div>
  );
};

const LevelUpModal = ({ level, onClose }) => (
  <div onClick={onClose} style={{
    position:"fixed", inset:0, background:"#000c", display:"flex",
    alignItems:"center", justifyContent:"center", zIndex:1000,
  }}>
    <div style={{
      animation:"level-up 0.6s ease-out",
      textAlign:"center", padding:"40px 56px",
      background:"linear-gradient(135deg,#050a10,#0a1520)",
      border:`3px solid ${levelColors[level]}`,
      borderRadius:20, boxShadow:`0 0 60px ${levelColors[level]}88`,
    }}>
      <div style={{fontSize:56, marginBottom:10}}>🏆</div>
      <div style={{fontFamily:"Orbitron", fontSize:12, color:"#778", letterSpacing:4, marginBottom:4}}>NUEVO NIVEL</div>
      <div style={{fontFamily:"Orbitron", fontWeight:900, fontSize:40, color:levelColors[level], textShadow:`0 0 30px ${levelColors[level]}`}}>{level}</div>
      <div style={{color:"#445", marginTop:14, fontSize:12}}>Toca para continuar</div>
    </div>
  </div>
);

// ---- LOCKED OVERLAY for PRO features ----
const LockedOverlay = ({ reason, onUpgrade }) => (
  <div style={{
    position:"fixed", inset:0, background:"#050a10ee",
    display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center",
    zIndex:500, padding:32,
  }}>
    <div style={{fontSize:56, animation:"lock-shake 0.5s ease", marginBottom:16}}>🔒</div>
    <div style={{fontFamily:"Orbitron", fontWeight:700, fontSize:18, color:"#e0e8ff", textAlign:"center", marginBottom:8}}>
      FUNCIÓN PRO
    </div>
    <div style={{fontFamily:"Rajdhani", fontSize:15, color:"#556", textAlign:"center", marginBottom:32, maxWidth:280}}>
      {reason}
    </div>
    <div style={{
      width:"100%", maxWidth:300, padding:"20px", borderRadius:16,
      background:"linear-gradient(135deg,#0a1a30,#061020)",
      border:"1px solid #00aaff44", marginBottom:20,
    }}>
      <div style={{fontFamily:"Orbitron", fontWeight:700, fontSize:14, color:"#00aaff", marginBottom:12, textAlign:"center"}}>
        👑 MODO PRO
      </div>
      {["Retos ilimitados","1 duelo cada 24h → Ilimitados","Perfil personalizado","Insignia VIP dorada","Color exclusivo en ranking"].map(f=>(
        <div key={f} style={{display:"flex", alignItems:"center", gap:8, marginBottom:8, fontSize:13, color:"#aac"}}>
          <span style={{color:"#00ff88"}}>✓</span> {f}
        </div>
      ))}
    </div>
    <button onClick={onUpgrade} style={{
      width:"100%", maxWidth:300, padding:"16px",
      background:"linear-gradient(135deg,#00aaff,#0066cc)",
      border:"none", borderRadius:12, color:"#fff", cursor:"pointer",
      fontFamily:"Orbitron", fontWeight:700, fontSize:14, letterSpacing:1,
      marginBottom:12,
    }}>ACTUALIZAR A PRO →</button>
    <button onClick={onUpgrade} style={{
      background:"none", border:"none", color:"#334", cursor:"pointer",
      fontFamily:"Rajdhani", fontSize:13,
    }}>Volver</button>
  </div>
);

export default function App() {
  const [screen, setScreen] = useState("home");
  const [user, setUser] = useState(null);
  const [tempName, setTempName] = useState("");
  const [tempSport, setTempSport] = useState("");
  const [ranking, setRanking] = useState(RANKING_DATA);
  const [activeTab, setActiveTab] = useState("ranking");
  const [gameMode, setGameMode] = useState(null);
  const [levelUp, setLevelUp] = useState(null);
  const [confetti, setConfetti] = useState(false);
  const [toast, setToast] = useState("");
  const [showLocked, setShowLocked] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("rde_free_user");
    if (saved) { setUser(JSON.parse(saved)); setScreen("main"); }
  }, []);

  const saveUser = (u) => { setUser(u); localStorage.setItem("rde_free_user", JSON.stringify(u)); };

  const addPoints = (pts, u = user) => {
    const newPts = u.points + pts;
    const newU = { ...u, points: newPts };
    const oldLevel = getLevel(u.points);
    const newLevel = getLevel(newPts);
    if (newLevel !== oldLevel) { setLevelUp(newLevel); setConfetti(true); setTimeout(()=>setConfetti(false),4000); }
    const newRanking = RANKING_DATA.filter(r=>r.name!==u.name);
    newRanking.push({ name:u.name, pts:newPts, level:newLevel, pro:false, sport:u.sport==="soccer"?"⚽":"🏈" });
    newRanking.sort((a,b)=>b.pts-a.pts);
    setRanking(newRanking.slice(0,10));
    saveUser(newU);
    return newU;
  };

  const showToast = (m) => { setToast(m); setTimeout(()=>setToast(""),2500); };

  const canChallenge = () => (user?.dailyChallenges || 0) < DAILY_LIMIT;
  const canDuel = () => !user?.lastDuel || Date.now() - user.lastDuel > DUEL_COOLDOWN;
  const remainingChallenges = () => DAILY_LIMIT - (user?.dailyChallenges || 0);

  // ── HOME ──
  if (screen === "home") return (
    <>
      <style>{FONTS+css}</style>
      <div style={{minHeight:"100vh", background:"#050a10", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:24, position:"relative", overflow:"hidden"}}>
        <div style={{position:"absolute", inset:0, backgroundImage:"linear-gradient(#0a1520 1px,transparent 1px),linear-gradient(90deg,#0a1520 1px,transparent 1px)", backgroundSize:"40px 40px", opacity:.4}}/>
        <div style={{position:"absolute", width:280, height:280, borderRadius:"50%", background:"radial-gradient(#00ff8818,transparent 70%)", top:"5%", left:"-15%"}}/>
        <div style={{position:"absolute", width:280, height:280, borderRadius:"50%", background:"radial-gradient(#00aaff18,transparent 70%)", bottom:"5%", right:"-15%"}}/>
        
        <div style={{position:"relative", textAlign:"center", animation:"fade-up 0.7s ease-out"}}>
          <div style={{fontSize:72, animation:"float 3s ease-in-out infinite", marginBottom:8}}>⚽</div>
          <div style={{fontFamily:"Orbitron", fontSize:11, letterSpacing:5, color:"#445", marginBottom:4}}>VERSIÓN GRATUITA</div>
          <div style={{
            fontFamily:"Orbitron", fontWeight:900, fontSize:30,
            background:"linear-gradient(90deg,#00ff88,#00aaff,#00ff88)",
            backgroundSize:"200% auto", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent",
            animation:"shimmer 3s linear infinite", lineHeight:1.1, marginBottom:4,
          }}>RANKING</div>
          <div style={{fontFamily:"Orbitron", fontWeight:900, fontSize:16, color:"#e0e8ff", letterSpacing:3, marginBottom:6}}>DEPORTIVO ESCOLAR</div>
          
          {/* FREE badge */}
          <div style={{display:"inline-block", padding:"4px 16px", background:"#0a1520", border:"1px solid #00ff8844", borderRadius:20, marginBottom:32}}>
            <span style={{fontFamily:"Orbitron", fontSize:10, color:"#00ff88", letterSpacing:2}}>FREE EDITION</span>
          </div>
          
          <button onClick={()=>setScreen("register")} style={{
            display:"block", margin:"0 auto", fontFamily:"Orbitron", fontWeight:700, fontSize:15,
            padding:"16px 56px", background:"transparent", border:"2px solid #00ff88",
            color:"#00ff88", borderRadius:50, cursor:"pointer", letterSpacing:2,
            animation:"pulse-green 2s ease-in-out infinite",
          }}>▶ ENTRAR GRATIS</button>

          {/* Limits notice */}
          <div style={{marginTop:28, padding:"16px 20px", background:"#08111a", border:"1px solid #1a2a40", borderRadius:12, maxWidth:300, margin:"28px auto 0"}}>
            <div style={{fontFamily:"Orbitron", fontSize:10, color:"#445", letterSpacing:2, marginBottom:10}}>MODO FREE INCLUYE</div>
            {[
              {icon:"✅","txt":"5 retos por día"},
              {icon:"✅","txt":"1 duelo cada 24 horas"},
              {icon:"✅","txt":"Ranking Top 10"},
              {icon:"✅","txt":"Trivia y minijuegos"},
              {icon:"🔒","txt":"Sin perfil personalizado"},
              {icon:"🔒","txt":"Sin insignia VIP"},
            ].map(f=>(
              <div key={f.txt} style={{display:"flex", gap:8, alignItems:"center", marginBottom:6, fontSize:13, color:f.icon==="✅"?"#aac":"#445"}}>
                <span>{f.icon}</span>{f.txt}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );

  // ── REGISTER ──
  if (screen === "register") return (
    <>
      <style>{FONTS+css}</style>
      <div style={{minHeight:"100vh", background:"#050a10", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:24}}>
        <div style={{width:"100%", maxWidth:380, animation:"fade-up 0.5s ease-out"}}>
          <div style={{fontFamily:"Orbitron", fontWeight:700, fontSize:22, color:"#00ff88", marginBottom:4}}>CREAR PERFIL</div>
          <div style={{fontSize:13, color:"#445", fontFamily:"Rajdhani", marginBottom:28}}>Gratis · Sin tarjeta · Sin anuncios</div>

          <label style={{display:"block", fontFamily:"Orbitron", fontSize:10, letterSpacing:2, color:"#00aaff", marginBottom:6}}>TU NOMBRE</label>
          <input value={tempName} onChange={e=>setTempName(e.target.value)} placeholder="Ej: Crack_MX"
            style={{width:"100%", padding:"13px 16px", background:"#0a1520", border:"1px solid #1a2a40", borderRadius:10, color:"#e0e8ff", fontFamily:"Rajdhani", fontSize:16, marginBottom:20, outline:"none"}}
            onFocus={e=>e.target.style.borderColor="#00aaff"} onBlur={e=>e.target.style.borderColor="#1a2a40"}
          />

          <label style={{display:"block", fontFamily:"Orbitron", fontSize:10, letterSpacing:2, color:"#00aaff", marginBottom:10}}>ELIGE TU DEPORTE</label>
          {[{id:"soccer",icon:"⚽",label:"Football (Soccer)"},{id:"american",icon:"🏈",label:"Football Americano"}].map(s=>(
            <div key={s.id} onClick={()=>setTempSport(s.id)} style={{
              padding:"14px 18px", marginBottom:10, borderRadius:12, cursor:"pointer",
              background:tempSport===s.id?"#001a10":"#080f18",
              border:`2px solid ${tempSport===s.id?"#00ff88":"#1a2a40"}`,
              display:"flex", alignItems:"center", gap:14, transition:"all 0.2s",
              boxShadow:tempSport===s.id?"0 0 20px #00ff8822":"none",
            }}>
              <span style={{fontSize:28}}>{s.icon}</span>
              <span style={{fontFamily:"Rajdhani", fontWeight:700, fontSize:16, color:tempSport===s.id?"#00ff88":"#e0e8ff"}}>{s.label}</span>
              {tempSport===s.id&&<span style={{marginLeft:"auto", color:"#00ff88"}}>✓</span>}
            </div>
          ))}

          <div style={{display:"flex", gap:10, marginTop:8}}>
            <button onClick={()=>setScreen("home")} style={{flex:1, padding:"13px", background:"transparent", border:"1px solid #1a2a40", borderRadius:10, color:"#445", cursor:"pointer", fontFamily:"Orbitron", fontSize:11}}>← VOLVER</button>
            <button onClick={()=>{
              if (!tempName.trim()||!tempSport) return showToast("¡Completa tu perfil!");
              const u = {name:tempName.trim(), sport:tempSport, points:0, streak:0, dailyChallenges:0, lastDuel:null, weekStart:Date.now()};
              saveUser(u); setScreen("main");
            }} style={{flex:2, padding:"13px", background:"linear-gradient(135deg,#00ff88,#00aaff)", border:"none", borderRadius:10, color:"#050a10", cursor:"pointer", fontFamily:"Orbitron", fontWeight:700, fontSize:13, letterSpacing:1}}>
              COMENZAR GRATIS ▶
            </button>
          </div>
        </div>
      </div>
    </>
  );

  if (!user) return null;

  const level = getLevel(user.points);
  const levelColor = levelColors[level];

  // ── GAME SCREENS ──
  if (gameMode) {
    const triviaSet = user.sport==="soccer" ? TRIVIA_SOCCER : TRIVIA_NFL;

    const TriviaGame = () => {
      const [qi, setQi] = useState(0);
      const [sel, setSel] = useState(null);
      const [score, setScore] = useState(0);
      const [done, setDone] = useState(false);
      const max = Math.min(5, triviaSet.length);
      const q = triviaSet[qi];
      const handleAns = (i) => {
        if (sel!==null) return;
        setSel(i);
        const ok = i===q.a;
        if (ok) setScore(s=>s+10);
        setTimeout(()=>{
          if (qi+1>=max){
            const newU = addPoints(ok?10:0);
            saveUser({...newU, dailyChallenges:(newU.dailyChallenges||0)+1});
            setDone(true);
          } else { setQi(i=>i+1); setSel(null); }
        },900);
      };
      if (done) return (
        <div style={{minHeight:"100vh", background:"#050a10", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", textAlign:"center", padding:24}}>
          <div style={{fontSize:72, animation:"float 2s ease-in-out infinite", marginBottom:16}}>🎯</div>
          <div style={{fontFamily:"Orbitron", fontWeight:900, fontSize:40, color:"#00ff88", marginBottom:4}}>+{score}</div>
          <div style={{fontFamily:"Orbitron", fontSize:11, color:"#445", letterSpacing:2, marginBottom:8}}>PUNTOS GANADOS</div>
          <div style={{fontFamily:"Rajdhani", fontSize:14, color:"#556", marginBottom:32}}>
            Retos restantes hoy: <span style={{color:remainingChallenges()>1?"#00ff88":"#ff4444", fontWeight:700}}>{remainingChallenges()}</span>/5
          </div>
          <button onClick={()=>setGameMode(null)} style={{padding:"14px 40px", background:"linear-gradient(135deg,#00ff88,#00aaff)", border:"none", borderRadius:50, color:"#050a10", cursor:"pointer", fontFamily:"Orbitron", fontWeight:700, fontSize:13}}>CONTINUAR</button>
        </div>
      );
      return (
        <div style={{minHeight:"100vh", background:"#050a10", display:"flex", flexDirection:"column"}}>
          <div style={{padding:"14px 18px", background:"#080f18", borderBottom:"1px solid #0d1e30", display:"flex", alignItems:"center", gap:12}}>
            <button onClick={()=>setGameMode(null)} style={{background:"none", border:"1px solid #1a2a40", borderRadius:8, color:"#445", cursor:"pointer", padding:"5px 10px", fontFamily:"Orbitron", fontSize:10}}>‹ SALIR</button>
            <span style={{fontFamily:"Orbitron", fontWeight:700, fontSize:13, color:"#00ff88"}}>TRIVIA {user.sport==="soccer"?"FÚTBOL":"NFL"}</span>
            <span style={{marginLeft:"auto", fontFamily:"Orbitron", fontSize:12, color:"#00ff88"}}>{score} PTS</span>
          </div>
          <div style={{padding:"16px 20px", flex:1}}>
            <div style={{display:"flex", justifyContent:"space-between", marginBottom:6}}>
              <span style={{fontFamily:"Orbitron", fontSize:10, color:"#445"}}>{qi+1}/{max}</span>
              <span style={{fontFamily:"Orbitron", fontSize:10, color:"#445"}}>RETO FREE {(user.dailyChallenges||0)+1}/5</span>
            </div>
            <div style={{height:4, background:"#0d1e30", borderRadius:2, marginBottom:20}}>
              <div style={{height:"100%", background:"#00ff88", borderRadius:2, width:`${(qi/max)*100}%`, transition:"width 0.3s"}}/>
            </div>
            <div style={{fontFamily:"Rajdhani", fontWeight:600, fontSize:18, lineHeight:1.4, padding:"20px", background:"#080f18", borderRadius:12, border:"1px solid #1a2a40", marginBottom:20}}>
              {q.q}
            </div>
            {q.opts.map((opt,i)=>{
              let bg="#080f18", bdr="#1a2a40", col="#e0e8ff";
              if (sel!==null){
                if (i===q.a){bg="#001a10";bdr="#00ff88";col="#00ff88";}
                else if (i===sel&&sel!==q.a){bg="#1a0510";bdr="#ff4444";col="#ff4444";}
              }
              return (
                <div key={i} onClick={()=>handleAns(i)} style={{padding:"13px 18px", marginBottom:10, borderRadius:10, cursor:"pointer", background:bg, border:`2px solid ${bdr}`, color:col, fontFamily:"Rajdhani", fontWeight:600, fontSize:16, transition:"all 0.2s"}}>
                  {opt}
                </div>
              );
            })}
          </div>
        </div>
      );
    };

    const GuessGame = () => {
      const items = user.sport==="soccer" ? SOCCER_PLAYERS : NFL_TEAMS;
      const [item] = useState(items[Math.floor(Math.random()*items.length)]);
      const [clueIdx, setClueIdx] = useState(0);
      const [guess, setGuess] = useState("");
      const [feedback, setFeedback] = useState("");
      const [done, setDone] = useState(false);
      const [score, setScore] = useState(0);
      const handleGuess = () => {
        const correct = guess.toLowerCase().includes(item.name.split(" ")[0].toLowerCase()) ||
          guess.toLowerCase().includes(item.name.split(" ").pop().toLowerCase());
        if (correct) {
          setFeedback("correct"); setScore(10);
          const newU = addPoints(10);
          saveUser({...newU, dailyChallenges:(newU.dailyChallenges||0)+1});
          setTimeout(()=>setDone(true),800);
        } else { setFeedback("wrong"); }
      };
      if (done) return (
        <div style={{minHeight:"100vh", background:"#050a10", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", textAlign:"center", padding:24}}>
          <div style={{fontSize:72, marginBottom:16}}>⭐</div>
          <div style={{fontFamily:"Orbitron", fontWeight:900, fontSize:36, color:"#00ff88", marginBottom:4}}>+10</div>
          <div style={{fontFamily:"Rajdhani", fontSize:16, color:"#778", marginBottom:8}}>Era: <strong style={{color:"#e0e8ff"}}>{item.name}</strong></div>
          <div style={{fontFamily:"Rajdhani", fontSize:13, color:"#445", marginBottom:32}}>Retos restantes: {remainingChallenges()}/5</div>
          <button onClick={()=>setGameMode(null)} style={{padding:"14px 40px", background:"linear-gradient(135deg,#00ff88,#00aaff)", border:"none", borderRadius:50, color:"#050a10", cursor:"pointer", fontFamily:"Orbitron", fontWeight:700, fontSize:13}}>CONTINUAR</button>
        </div>
      );
      return (
        <div style={{minHeight:"100vh", background:"#050a10", display:"flex", flexDirection:"column"}}>
          <div style={{padding:"14px 18px", background:"#080f18", borderBottom:"1px solid #0d1e30", display:"flex", alignItems:"center", gap:12}}>
            <button onClick={()=>setGameMode(null)} style={{background:"none", border:"1px solid #1a2a40", borderRadius:8, color:"#445", cursor:"pointer", padding:"5px 10px", fontFamily:"Orbitron", fontSize:10}}>‹ SALIR</button>
            <span style={{fontFamily:"Orbitron", fontWeight:700, fontSize:13, color:"#00ff88"}}>ADIVINA {user.sport==="soccer"?"EL JUGADOR":"EL EQUIPO"}</span>
          </div>
          <div style={{padding:"20px", flex:1}}>
            <div style={{textAlign:"center", fontSize:56, marginBottom:20}}>{user.sport==="soccer"?"⭐":"🏟️"}</div>
            <div style={{fontFamily:"Orbitron", fontSize:10, color:"#445", letterSpacing:2, marginBottom:10}}>PISTAS ({item.clues.length - clueIdx} restantes)</div>
            {item.clues.slice(0,clueIdx+1).map((c,i)=>(
              <div key={i} style={{padding:"11px 15px", marginBottom:8, background:"#080f18", border:"1px solid #1a2a40", borderRadius:10, fontFamily:"Rajdhani", fontSize:15, animation:"fade-up 0.3s ease-out"}}>
                💡 {c}
              </div>
            ))}
            {feedback&&<div style={{textAlign:"center", padding:"8px", fontFamily:"Orbitron", fontSize:12, color:feedback==="correct"?"#00ff88":"#ff4444", marginBottom:8}}>{feedback==="correct"?"✓ ¡CORRECTO! +10":"✗ Inténtalo de nuevo"}</div>}
            <input value={guess} onChange={e=>setGuess(e.target.value)} placeholder="Tu respuesta..."
              style={{width:"100%", padding:"13px", background:"#0a1520", border:"1px solid #1a2a40", borderRadius:10, color:"#e0e8ff", fontFamily:"Rajdhani", fontSize:16, marginBottom:10, outline:"none"}}/>
            <div style={{display:"flex", gap:10}}>
              {clueIdx<item.clues.length-1&&(
                <button onClick={()=>setClueIdx(i=>i+1)} style={{flex:1, padding:"12px", background:"transparent", border:"1px solid #1a2a40", borderRadius:10, color:"#445", cursor:"pointer", fontFamily:"Orbitron", fontSize:10}}>+ PISTA</button>
              )}
              <button onClick={handleGuess} style={{flex:2, padding:"12px", background:"linear-gradient(135deg,#00ff88,#00aaff)", border:"none", borderRadius:10, color:"#050a10", cursor:"pointer", fontFamily:"Orbitron", fontWeight:700, fontSize:12}}>ADIVINAR</button>
            </div>
          </div>
        </div>
      );
    };

    const DuelGame = () => {
      const triviaD = user.sport==="soccer"?TRIVIA_SOCCER:TRIVIA_NFL;
      const [qi, setQi] = useState(0);
      const [myScore, setMyScore] = useState(0);
      const [aiScore, setAiScore] = useState(0);
      const [sel, setSel] = useState(null);
      const [done, setDone] = useState(false);
      const max = 5;
      const q = triviaD[qi%triviaD.length];
      const handleAns = (i) => {
        if (sel!==null) return;
        setSel(i);
        if (i===q.a) setMyScore(s=>s+1);
        if (Math.random()>.45) setAiScore(s=>s+1);
        setTimeout(()=>{
          if (qi+1>=max) setDone(true);
          else { setQi(i=>i+1); setSel(null); }
        },900);
      };
      if (done) {
        const won = myScore>aiScore;
        const pts = won?20:0;
        addPoints(pts);
        saveUser({...user, lastDuel:Date.now(), streak:won?(user.streak||0)+1:0});
        return (
          <div style={{minHeight:"100vh", background:"#050a10", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", textAlign:"center", padding:24}}>
            <div style={{fontSize:72, marginBottom:16}}>{won?"🏆":"😤"}</div>
            <div style={{fontFamily:"Orbitron", fontWeight:900, fontSize:34, color:won?"#00ff88":"#ff4444", marginBottom:6}}>{won?"¡GANASTE!":"DERROTA"}</div>
            <div style={{fontFamily:"Orbitron", fontSize:18, color:"#e0e8ff", marginBottom:12}}>{myScore} — {aiScore}</div>
            {won&&<div style={{fontFamily:"Orbitron", fontSize:14, color:"#00ff88", marginBottom:4}}>+20 PUNTOS</div>}
            <div style={{fontFamily:"Rajdhani", fontSize:13, color:"#445", marginBottom:32}}>Próximo duelo disponible en 24 horas</div>
            <button onClick={()=>setGameMode(null)} style={{padding:"14px 40px", background:"linear-gradient(135deg,#00ff88,#00aaff)", border:"none", borderRadius:50, color:"#050a10", cursor:"pointer", fontFamily:"Orbitron", fontWeight:700, fontSize:13}}>CONTINUAR</button>
          </div>
        );
      }
      return (
        <div style={{minHeight:"100vh", background:"#050a10", display:"flex", flexDirection:"column"}}>
          <div style={{padding:"14px 18px", background:"#080f18", borderBottom:"1px solid #0d1e30", display:"flex", alignItems:"center", gap:12}}>
            <button onClick={()=>setGameMode(null)} style={{background:"none", border:"1px solid #1a2a40", borderRadius:8, color:"#445", cursor:"pointer", padding:"5px 10px", fontFamily:"Orbitron", fontSize:10}}>‹ SALIR</button>
            <span style={{fontFamily:"Orbitron", fontWeight:700, fontSize:13, color:"#00ff88"}}>⚔️ DUELO 1 VS 1</span>
          </div>
          <div style={{padding:"16px 20px", flex:1}}>
            <div style={{display:"flex", justifyContent:"space-around", marginBottom:20, padding:"16px", background:"#080f18", borderRadius:12, border:"1px solid #1a2a40"}}>
              {[{n:user.name,s:myScore,c:"#00ff88"},{n:"CPU Rival",s:aiScore,c:"#ff4444"}].map(p=>(
                <div key={p.n} style={{textAlign:"center"}}>
                  <div style={{fontFamily:"Orbitron", fontWeight:700, fontSize:28, color:p.c}}>{p.s}</div>
                  <div style={{fontSize:12, color:"#445"}}>{p.n}</div>
                </div>
              ))}
            </div>
            <div style={{textAlign:"center", fontFamily:"Orbitron", fontSize:10, color:"#334", marginBottom:14}}>{qi+1}/{max}</div>
            <div style={{fontFamily:"Rajdhani", fontWeight:600, fontSize:18, lineHeight:1.4, padding:"20px", background:"#080f18", borderRadius:12, border:"1px solid #1a2a40", marginBottom:16}}>{q.q}</div>
            {q.opts.map((opt,i)=>{
              let bg="#080f18",bdr="#1a2a40",col="#e0e8ff";
              if(sel!==null){if(i===q.a){bg="#001a10";bdr="#00ff88";col="#00ff88";}else if(i===sel&&sel!==q.a){bg="#1a0510";bdr="#ff4444";col="#ff4444";}}
              return <div key={i} onClick={()=>handleAns(i)} style={{padding:"13px 18px", marginBottom:10, borderRadius:10, cursor:"pointer", background:bg, border:`2px solid ${bdr}`, color:col, fontFamily:"Rajdhani", fontWeight:600, fontSize:16, transition:"all 0.2s"}}>{opt}</div>;
            })}
          </div>
        </div>
      );
    };

    if (gameMode==="trivia"||gameMode==="quick") return (<><style>{FONTS+css}</style><Confetti show={confetti}/>{levelUp&&<LevelUpModal level={levelUp} onClose={()=>setLevelUp(null)}/>}<TriviaGame/></>);
    if (gameMode==="player"||gameMode==="team") return (<><style>{FONTS+css}</style><Confetti show={confetti}/>{levelUp&&<LevelUpModal level={levelUp} onClose={()=>setLevelUp(null)}/>}<GuessGame/></>);
    if (gameMode==="duel") return (<><style>{FONTS+css}</style><Confetti show={confetti}/>{levelUp&&<LevelUpModal level={levelUp} onClose={()=>setLevelUp(null)}/>}<DuelGame/></>);
    if (gameMode==="score") return (<><style>{FONTS+css}</style>
      <div style={{minHeight:"100vh", background:"#050a10", display:"flex", flexDirection:"column"}}>
        <div style={{padding:"14px 18px", background:"#080f18", borderBottom:"1px solid #0d1e30", display:"flex", gap:12, alignItems:"center"}}>
          <button onClick={()=>setGameMode(null)} style={{background:"none", border:"1px solid #1a2a40", borderRadius:8, color:"#445", cursor:"pointer", padding:"5px 10px", fontFamily:"Orbitron", fontSize:10}}>‹ SALIR</button>
          <span style={{fontFamily:"Orbitron", fontWeight:700, fontSize:13, color:"#00ff88"}}>PREDICCIÓN DE MARCADOR</span>
        </div>
        <ScoreGame/>
      </div>
    </>);
  }

  const ScoreGame = () => {
    const [h,setH]=useState(""); const [a,setA]=useState(""); const [done,setDone]=useState(false); const [pts,setPts]=useState(0);
    if (done) return (
      <div style={{flex:1, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", textAlign:"center", padding:24}}>
        <div style={{fontSize:72, marginBottom:16}}>📊</div>
        <div style={{fontFamily:"Orbitron", fontWeight:900, fontSize:36, color:pts>0?"#00ff88":"#e0e8ff", marginBottom:4}}>{pts>0?`+${pts}`:"Sin puntos"}</div>
        <div style={{fontFamily:"Rajdhani", fontSize:14, color:"#556", marginBottom:32}}>{pts>0?"¡Predicción correcta!":"Mejor suerte la próxima"}</div>
        <button onClick={()=>setGameMode(null)} style={{padding:"14px 40px", background:"linear-gradient(135deg,#00ff88,#00aaff)", border:"none", borderRadius:50, color:"#050a10", cursor:"pointer", fontFamily:"Orbitron", fontWeight:700, fontSize:13}}>CONTINUAR</button>
      </div>
    );
    return (
      <div style={{padding:20, flex:1}}>
        <div style={{textAlign:"center", marginBottom:24}}>
          <div style={{fontSize:13, color:"#445", fontFamily:"Rajdhani"}}>Próximo partido</div>
          <div style={{fontFamily:"Orbitron", fontWeight:700, fontSize:18, color:"#e0e8ff", marginTop:4}}>España vs Brasil</div>
        </div>
        <div style={{display:"flex", gap:12, marginBottom:24, alignItems:"center"}}>
          <div style={{flex:1, textAlign:"center"}}>
            <div style={{fontSize:32, marginBottom:8}}>🇪🇸</div>
            <input value={h} onChange={e=>setH(e.target.value)} type="number" min="0" max="20" placeholder="0"
              style={{width:"100%", padding:"16px", background:"#080f18", border:"2px solid #1a2a40", borderRadius:10, color:"#e0e8ff", fontFamily:"Orbitron", fontWeight:700, fontSize:28, textAlign:"center", outline:"none"}}/>
          </div>
          <div style={{fontFamily:"Orbitron", fontWeight:700, fontSize:22, color:"#223"}}>VS</div>
          <div style={{flex:1, textAlign:"center"}}>
            <div style={{fontSize:32, marginBottom:8}}>🇧🇷</div>
            <input value={a} onChange={e=>setA(e.target.value)} type="number" min="0" max="20" placeholder="0"
              style={{width:"100%", padding:"16px", background:"#080f18", border:"2px solid #1a2a40", borderRadius:10, color:"#e0e8ff", fontFamily:"Orbitron", fontWeight:700, fontSize:28, textAlign:"center", outline:"none"}}/>
          </div>
        </div>
        <button onClick={()=>{
          if(!h||!a) return;
          const p = Math.random()>.5?10:0; setPts(p);
          const newU = addPoints(p);
          saveUser({...newU, dailyChallenges:(newU.dailyChallenges||0)+1});
          setDone(true);
        }} style={{width:"100%", padding:"16px", background:"linear-gradient(135deg,#00ff88,#00aaff)", border:"none", borderRadius:12, color:"#050a10", cursor:"pointer", fontFamily:"Orbitron", fontWeight:700, fontSize:14}}>
          CONFIRMAR PREDICCIÓN
        </button>
      </div>
    );
  };

  // ── MAIN ──
  const userRank = (() => {
    const all = [...RANKING_DATA.filter(r=>r.name!==user.name), {name:user.name,pts:user.points,level,pro:false,sport:user.sport==="soccer"?"⚽":"🏈"}];
    all.sort((a,b)=>b.pts-a.pts);
    return all.findIndex(r=>r.name===user.name)+1;
  })();

  const isSoccer = user.sport==="soccer";
  const challenges = isSoccer
    ? [{id:"trivia",icon:"🧠",label:"Trivia Rápida",duel:false},{id:"player",icon:"⭐",label:"Adivina el Jugador",duel:false},{id:"score",icon:"📊",label:"Predicción de Marcador",duel:false},{id:"duel",icon:"⚔️",label:"Duelo 1 vs 1",duel:true}]
    : [{id:"trivia",icon:"🧠",label:"Trivia NFL",duel:false},{id:"team",icon:"🏟️",label:"Adivina el Equipo",duel:false},{id:"quick",icon:"⚡",label:"Preguntas Rápidas",duel:false},{id:"duel",icon:"⚔️",label:"Duelo 1 vs 1",duel:true}];

  return (
    <>
      <style>{FONTS+css}</style>
      <Confetti show={confetti}/>
      {levelUp&&<LevelUpModal level={levelUp} onClose={()=>setLevelUp(null)}/>}
      {showLocked&&<LockedOverlay reason={showLocked} onUpgrade={()=>setShowLocked(null)}/>}
      {toast&&<div style={{position:"fixed", top:20, left:"50%", transform:"translateX(-50%)", background:"#0a1520", border:"1px solid #00aaff44", borderRadius:10, padding:"10px 20px", fontFamily:"Rajdhani", fontWeight:600, fontSize:14, color:"#00aaff", zIndex:9000, whiteSpace:"nowrap", animation:"fade-up 0.3s ease-out"}}>{toast}</div>}

      <div style={{minHeight:"100vh", background:"#050a10", display:"flex", flexDirection:"column"}}>
        {/* Header */}
        <div style={{padding:"14px 18px", background:"#080f18", borderBottom:"1px solid #0d1e30", display:"flex", alignItems:"center", justifyContent:"space-between"}}>
          <div>
            <div style={{fontFamily:"Orbitron", fontWeight:900, fontSize:15, color:"#00ff88"}}>RDE <span style={{fontSize:9, background:"#0a1520", border:"1px solid #00ff8833", borderRadius:4, padding:"1px 5px", color:"#00ff8888"}}>FREE</span></div>
            <div style={{fontSize:10, color:"#223", letterSpacing:1}}>RANKING DEPORTIVO</div>
          </div>
          <div style={{textAlign:"right"}}>
            <div style={{fontFamily:"Orbitron", fontWeight:700, fontSize:17, color:levelColor}}>{user.points} <span style={{fontSize:9, color:"#445"}}>PTS</span></div>
            <div style={{fontSize:10, color:levelColor, letterSpacing:1}}>{level}</div>
          </div>
        </div>

        {/* Content */}
        <div style={{flex:1, overflowY:"auto", padding:16}}>
          {/* Daily limit bar */}
          {activeTab==="play"&&(
            <div style={{padding:"12px 16px", background:"#080f18", border:"1px solid #1a2a40", borderRadius:10, marginBottom:14, display:"flex", alignItems:"center", gap:12}}>
              <div style={{flex:1}}>
                <div style={{display:"flex", justifyContent:"space-between", marginBottom:5}}>
                  <span style={{fontFamily:"Orbitron", fontSize:10, color:"#445"}}>RETOS HOY</span>
                  <span style={{fontFamily:"Orbitron", fontSize:11, color:remainingChallenges()>1?"#00ff88":"#ff4444", fontWeight:700}}>{user.dailyChallenges||0}/{DAILY_LIMIT}</span>
                </div>
                <div style={{height:5, background:"#0d1e30", borderRadius:3}}>
                  <div style={{height:"100%", background:`linear-gradient(90deg,#00ff88,#00aaff)`, borderRadius:3, width:`${((user.dailyChallenges||0)/DAILY_LIMIT)*100}%`, transition:"width 0.4s"}}/>
                </div>
              </div>
            </div>
          )}

          {activeTab==="ranking"&&(
            <div style={{animation:"fade-up 0.4s ease-out"}}>
              <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14}}>
                <div style={{fontFamily:"Orbitron", fontWeight:700, fontSize:17}}>TOP 10 GLOBAL</div>
                <div style={{fontSize:10, color:"#00ff88", fontFamily:"Orbitron", display:"flex", alignItems:"center", gap:4}}>
                  <span style={{width:5, height:5, background:"#00ff88", borderRadius:"50%", display:"inline-block", animation:"blink 1s infinite"}}/>EN VIVO
                </div>
              </div>
              <div style={{padding:"11px 15px", background:"#001a10", border:"1px solid #00ff8833", borderRadius:10, marginBottom:14, display:"flex", alignItems:"center", gap:10}}>
                <div style={{fontFamily:"Orbitron", fontWeight:900, fontSize:18, color:"#00ff88", width:28, textAlign:"center"}}>#{userRank}</div>
                <div style={{flex:1}}>
                  <div style={{fontFamily:"Rajdhani", fontWeight:700, fontSize:14}}>{user.name}</div>
                  <div style={{fontSize:11, color:"#445"}}>Tu posición</div>
                </div>
                <div style={{fontFamily:"Orbitron", fontWeight:700, fontSize:14, color:"#00ff88"}}>{user.points}</div>
              </div>
              {ranking.map((r,i)=>{
                const medals=["🥇","🥈","🥉"]; const isMe=r.name===user.name;
                return (
                  <div key={r.name} style={{display:"flex", alignItems:"center", gap:10, padding:"11px 15px", marginBottom:7, borderRadius:10, background:isMe?"#001a10":"#080f18", border:`1px solid ${isMe?"#00ff8833":"#0d1e30"}`, animation:`slide-in 0.3s ease-out ${i*0.05}s both`}}>
                    <div style={{width:26, textAlign:"center", fontFamily:"Orbitron", fontWeight:700, fontSize:i<3?16:11, color:"#445"}}>{i<3?medals[i]:`${i+1}`}</div>
                    <span style={{fontSize:14}}>{r.sport}</span>
                    <div style={{flex:1}}>
                      <div style={{fontFamily:"Rajdhani", fontWeight:700, fontSize:13, color:r.pro?"#00aaff":"#e0e8ff"}}>
                        {r.name}
                        {r.pro&&<span style={{fontSize:8, marginLeft:5, background:"#00aaff22", border:"1px solid #00aaff44", borderRadius:3, padding:"1px 4px", color:"#00aaff", fontFamily:"Orbitron"}}>VIP</span>}
                      </div>
                      <div style={{fontSize:10, color:levelColors[r.level]}}>{r.level}</div>
                    </div>
                    <div style={{fontFamily:"Orbitron", fontWeight:700, fontSize:13, color:i===0?"#ffdd00":i===1?"#aaa":i===2?"#cd7f32":"#e0e8ff"}}>{r.pts}</div>
                  </div>
                );
              })}
              <div style={{textAlign:"center", marginTop:14, fontSize:10, color:"#223", fontFamily:"Orbitron", letterSpacing:1}}>REINICIO SEMANAL · LUNES 00:00</div>
            </div>
          )}

          {activeTab==="play"&&(
            <div style={{animation:"fade-up 0.4s ease-out"}}>
              {/* PRO upsell */}
              <div onClick={()=>setShowLocked("Actualiza a PRO para desbloquear retos ilimitados, duelos sin límite y perfil personalizado.")} style={{
                padding:"13px 18px", marginBottom:14, borderRadius:12, cursor:"pointer",
                background:"linear-gradient(135deg,#0a1a30,#061020)", border:"1px solid #00aaff33",
                display:"flex", alignItems:"center", gap:12,
              }}>
                <span style={{fontSize:24}}>👑</span>
                <div style={{flex:1}}>
                  <div style={{fontFamily:"Orbitron", fontWeight:700, fontSize:12, color:"#00aaff"}}>ACTUALIZAR A PRO</div>
                  <div style={{fontSize:11, color:"#334"}}>Retos ilimitados · Duelos sin espera · VIP</div>
                </div>
                <span style={{color:"#00aaff", fontSize:16}}>›</span>
              </div>

              <div style={{fontFamily:"Orbitron", fontWeight:700, fontSize:13, color:"#e0e8ff", marginBottom:10}}>
                {isSoccer?"⚽ FÚTBOL":"🏈 NFL"} — MINIJUEGOS
              </div>
              {challenges.map((c,i)=>{
                const locked = c.duel ? !canDuel() : !canChallenge();
                return (
                  <div key={c.id} onClick={()=>{
                    if (!canChallenge()&&!c.duel) return setShowLocked("Has usado tus 5 retos de hoy. ¡Actualiza a PRO para retos ilimitados!");
                    if (!canDuel()&&c.duel) return setShowLocked("Ya usaste tu duelo de hoy. En modo PRO puedes duelos ilimitados.");
                    setGameMode(c.id);
                  }} style={{
                    padding:"14px 18px", marginBottom:9, borderRadius:12, cursor:"pointer",
                    background:locked?"#06090e":"#080f18", border:`1px solid ${locked?"#0d1520":"#1a2a40"}`,
                    display:"flex", alignItems:"center", gap:12, opacity:locked?.55:1, transition:"all 0.2s",
                    animation:`slide-in 0.3s ease-out ${i*0.07}s both`,
                  }}
                    onMouseEnter={e=>!locked&&(e.currentTarget.style.borderColor="#00ff8844")}
                    onMouseLeave={e=>!locked&&(e.currentTarget.style.borderColor="#1a2a40")}
                  >
                    <span style={{fontSize:28}}>{c.icon}</span>
                    <div style={{flex:1}}>
                      <div style={{fontFamily:"Rajdhani", fontWeight:700, fontSize:15}}>{c.label}</div>
                      <div style={{fontSize:11, color:"#445"}}>
                        {c.duel
                          ? (!canDuel()?"Disponible en 24h":"Duelo disponible ✓")
                          : (`${user.dailyChallenges||0}/5 usados hoy`)
                        }
                      </div>
                    </div>
                    {locked?<span style={{fontSize:16}}>🔒</span>:<span style={{color:"#00ff88", fontSize:16}}>›</span>}
                  </div>
                );
              })}
              <div style={{padding:"12px 15px", background:"#080f18", border:"1px solid #1a2a40", borderRadius:10, marginTop:10, display:"flex", alignItems:"center", gap:10}}>
                <span style={{fontSize:20}}>🔥</span>
                <div style={{flex:1}}><div style={{fontFamily:"Rajdhani", fontWeight:700}}>Racha de victorias</div><div style={{fontSize:11, color:"#445"}}>+5 puntos bonus por racha</div></div>
                <div style={{fontFamily:"Orbitron", fontWeight:700, fontSize:18, color:user.streak>0?"#ff9f00":"#223"}}>{user.streak||0}x</div>
              </div>
            </div>
          )}

          {activeTab==="profile"&&(
            <div style={{animation:"fade-up 0.4s ease-out"}}>
              {/* Profile locked notice */}
              <div onClick={()=>setShowLocked("El perfil personalizado, foto, colores y nombre customizado son exclusivos del modo PRO.")} style={{
                padding:"14px 18px", marginBottom:16, borderRadius:12, cursor:"pointer",
                background:"#06090e", border:"2px dashed #1a2a40",
                display:"flex", alignItems:"center", gap:12,
              }}>
                <div style={{width:56, height:56, borderRadius:"50%", background:"#0d1e30", display:"flex", alignItems:"center", justifyContent:"center", fontSize:24, border:"2px dashed #1a2a40"}}>🔒</div>
                <div>
                  <div style={{fontFamily:"Orbitron", fontWeight:700, fontSize:12, color:"#334"}}>PERFIL BLOQUEADO</div>
                  <div style={{fontSize:12, color:"#223"}}>Actualiza a PRO para personalizar</div>
                </div>
              </div>

              <div style={{textAlign:"center", marginBottom:20}}>
                <div style={{width:70, height:70, borderRadius:"50%", margin:"0 auto 10px", background:`${levelColor}22`, border:`2px solid ${levelColor}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:30}}>{isSoccer?"⚽":"🏈"}</div>
                <div style={{fontFamily:"Orbitron", fontWeight:700, fontSize:18}}>{user.name}</div>
                <div style={{color:levelColor, fontFamily:"Orbitron", fontSize:12, marginTop:3}}>{level}</div>
              </div>

              {[{l:"Puntos totales",v:user.points,i:"⭐"},{l:"Posición global",v:`#${userRank}`,i:"🏆"},{l:"Racha actual",v:`${user.streak||0}x`,i:"🔥"},{l:"Modo",v:"FREE",i:"🎮"}].map(s=>(
                <div key={s.l} style={{display:"flex", alignItems:"center", padding:"13px 15px", marginBottom:7, background:"#080f18", border:"1px solid #0d1e30", borderRadius:10}}>
                  <span style={{fontSize:18, marginRight:10}}>{s.i}</span>
                  <span style={{flex:1, color:"#445", fontFamily:"Rajdhani", fontWeight:600}}>{s.l}</span>
                  <span style={{fontFamily:"Orbitron", fontWeight:700, color:"#e0e8ff"}}>{s.v}</span>
                </div>
              ))}

              <div style={{marginTop:14, padding:"14px", background:"#080f18", border:"1px solid #0d1e30", borderRadius:12}}>
                <div style={{display:"flex", justifyContent:"space-between", marginBottom:7}}>
                  <span style={{fontFamily:"Orbitron", fontSize:10, color:levelColor}}>{level}</span>
                  <span style={{fontFamily:"Orbitron", fontSize:10, color:"#334"}}>{user.points}/{level==="Rookie"?200:level==="Pro"?500:level==="MVP"?1000:"MAX"}</span>
                </div>
                <div style={{height:5, background:"#0d1e30", borderRadius:3}}>
                  <div style={{height:"100%", background:`linear-gradient(90deg,${levelColor},${levelColor}88)`, borderRadius:3, width:`${Math.min(100,level==="Rookie"?(user.points/200)*100:level==="Pro"?((user.points-200)/300)*100:level==="MVP"?((user.points-500)/500)*100:100)}%`}}/>
                </div>
              </div>

              <button onClick={()=>{localStorage.removeItem("rde_free_user");setUser(null);setScreen("home");}} style={{width:"100%", marginTop:14, padding:"11px", background:"transparent", border:"1px solid #1a2a40", borderRadius:10, color:"#334", cursor:"pointer", fontFamily:"Orbitron", fontSize:10, letterSpacing:1}}>CERRAR SESIÓN</button>
            </div>
          )}
        </div>

        {/* Bottom nav */}
        <div style={{display:"flex", background:"#080f18", borderTop:"1px solid #0d1e30", padding:"7px 0 9px"}}>
          {[{id:"ranking",icon:"🏆",l:"Ranking"},{id:"play",icon:isSoccer?"⚽":"🏈",l:"Jugar"},{id:"profile",icon:"👤",l:"Perfil"}].map(t=>(
            <button key={t.id} onClick={()=>setActiveTab(t.id)} style={{flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:3, background:"none", border:"none", cursor:"pointer", padding:"7px 0"}}>
              <span style={{fontSize:20}}>{t.icon}</span>
              <span style={{fontFamily:"Orbitron", fontSize:8, letterSpacing:1, color:activeTab===t.id?"#00ff88":"#223"}}>{t.l}</span>
              {activeTab===t.id&&<div style={{width:18, height:2, background:"#00ff88", borderRadius:1, boxShadow:"0 0 6px #00ff88"}}/>}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
