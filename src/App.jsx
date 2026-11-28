import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, Shield, Flame, Gauge, Gem, Eye, ChevronDown, Menu, X } from "lucide-react";

const aliens = [
  {
    name: "HEATBLAST", species: "Pyronite", home: "Pyros",
    color: "#ff642f", accent: "#ffb12d", icon: Flame, number: "01",
    power: "Pyrokinesis", ability: "Living fire. Heatblasts can ignite, launch fireballs, and fly on jets of flame.",
    stats: { power: 96, speed: 72, defense: 78 },
    description: "A blazing powerhouse from a world of living magma. Heatblast controls fire and heat with devastating precision."
  },
  {
    name: "FOUR ARMS", species: "Tetramand", home: "Khoros",
    color: "#f03e65", accent: "#ff8291", icon: Shield, number: "02",
    power: "Super strength", ability: "Four powerful arms deliver crushing blows and create shockwaves.",
    stats: { power: 99, speed: 55, defense: 94 },
    description: "A titan of strength. Four Arms combines incredible muscle, endurance, and battle instincts."
  },
  {
    name: "XLR8", species: "Kineceleran", home: "Kinet",
    color: "#32d7f2", accent: "#9af4ff", icon: Gauge, number: "03",
    power: "Super speed", ability: "Moves at extreme velocity, turning split seconds into entire battles.",
    stats: { power: 76, speed: 100, defense: 61 },
    description: "The ultimate speedster. XLR8 can race through environments before enemies can even react."
  },
  {
    name: "DIAMONDHEAD", species: "Petrosapien", home: "Petropia",
    color: "#61e0a7", accent: "#b5ffdd", icon: Gem, number: "04",
    power: "Crystal control", ability: "Creates razor-sharp crystals, shields, spikes, and reflective armor.",
    stats: { power: 88, speed: 67, defense: 98 },
    description: "A living crystal weapon with near-impenetrable armor and versatile crystal manipulation."
  },
  {
    name: "GHOSTFREAK", species: "Ectonurite", home: "Anur Phaetos",
    color: "#b28cff", accent: "#e4d8ff", icon: Eye, number: "05",
    power: "Intangibility", ability: "Can phase through solid matter, turn invisible, and strike from the shadows.",
    stats: { power: 83, speed: 81, defense: 84 },
    description: "A mysterious alien that slips through walls and vanishes into darkness, leaving enemies guessing."
  }
];

function Omnitrix() {
  return <div className="omni"><div className="omni-inner"><div className="omni-core" /></div></div>;
}

function AlienVisual({ alien, large = false }) {
  return (
    <div className={`alien-visual ${large ? "large" : ""}`} style={{ "--alien": alien.color, "--accent": alien.accent }}>
      <div className="orbital orbit-one" />
      <div className="orbital orbit-two" />
      <div className="visual-glow" />
      <div className="alien-symbol">{alien.number}</div>
      <div className={`alien-silhouette silhouette-${alien.number}`}>
        <div className="head" />
        <div className="torso" />
        <div className="arm left" />
        <div className="arm right" />
        <div className="leg left" />
        <div className="leg right" />
      </div>
      <div className="visual-caption">SPECIMEN // {alien.species.toUpperCase()}</div>
    </div>
  );
}

function Stat({ label, value, color }) {
  return <div className="stat">
    <div className="stat-top"><span>{label}</span><b>{value}%</b></div>
    <div className="stat-track"><motion.div initial={{ width: 0 }} animate={{ width: `${value}%` }} transition={{ duration: .65 }} style={{ background: color }} /></div>
  </div>;
}

export default function App() {
  const [selected, setSelected] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const alien = aliens[selected];
  const Icon = alien.icon;

  return (
    <div className="app">
      <div className="scanline" />
      <header className="header">
        <a className="brand" href="#home" aria-label="Omnitrix home"><Omnitrix /><span>ALIEN<span className="brand-light"> DATABASE</span></span></a>
        <nav className={menuOpen ? "nav open" : "nav"}>
          <a href="#database" onClick={() => setMenuOpen(false)}>DATABASE</a>
          <a href="#powers" onClick={() => setMenuOpen(false)}>ABILITIES</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>ABOUT</a>
        </nav>
        <div className="status"><span className="live-dot" /> SYSTEM ONLINE</div>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <main id="home">
        <section className="hero">
          <div className="hero-left">
            <motion.div className="eyebrow" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
              <span className="eyebrow-line" /> GALVAN-CLASS TECHNOLOGY <span className="eyebrow-line" />
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .1 }}>
              UNLOCK<br /><span>THE UNKNOWN.</span>
            </motion.h1>
            <p className="hero-copy">One device. Infinite possibilities. Access the ultimate alien archive and explore extraordinary powers beyond human limits.</p>
            <a className="cta" href="#database"><span>EXPLORE ALIENS</span><ChevronDown size={16} /></a>
            <div className="hero-meta"><span>01 / 05</span><span className="meta-line" /><span>ALIEN PROFILES</span></div>
          </div>
          <div className="hero-right">
            <div className="hero-grid" />
            <Omnitrix />
            <motion.div className="hero-ring ring-a" animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }} />
            <motion.div className="hero-ring ring-b" animate={{ rotate: -360 }} transition={{ duration: 28, repeat: Infinity, ease: "linear" }} />
            <div className="hero-tag tag-top">OMNITRIX <b>V.10</b></div>
            <div className="hero-tag tag-bottom">DNA SEQUENCE <b>STABLE</b></div>
            <div className="hero-coordinates">45.8° / 09.2°<br />GALVAN PRIME NETWORK</div>
          </div>
        </section>

        <section className="database-section" id="database">
          <div className="section-heading">
            <div><div className="eyebrow"><span className="eyebrow-line" /> OMNITRIX ARCHIVE</div><h2>ALIEN <span>DATABASE</span></h2></div>
            <p>SELECT A DNA PROFILE<br />TO ACCESS ITS POWER.</p>
          </div>
          <div className="alien-grid">
            {aliens.map((item, i) => (
              <button className={`alien-card ${selected === i ? "active" : ""}`} key={item.name} onClick={() => setSelected(i)} style={{ "--alien": item.color, "--accent": item.accent }}>
                <div className="card-top"><span>{item.number} / DNA</span><span className="card-dot" /></div>
                <AlienVisual alien={item} />
                <div className="card-bottom"><div><h3>{item.name}</h3><span>{item.species}</span></div><span className="card-arrow">↗</span></div>
              </button>
            ))}
          </div>
        </section>

        <section className="detail-section" id="powers">
          <AnimatePresence mode="wait">
            <motion.div className="detail-visual" key={alien.name} initial={{ opacity: 0, x: -15 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }} transition={{ duration: .25 }}>
              <AlienVisual alien={alien} large />
              <div className="detail-index">DNA INDEX / {alien.number}</div>
            </motion.div>
          </AnimatePresence>
          <div className="detail-info">
            <div className="eyebrow"><span className="eyebrow-line" /> SPECIES PROFILE / {alien.home.toUpperCase()}</div>
            <AnimatePresence mode="wait">
              <motion.div key={alien.name + "info"} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}>
                <h2>{alien.name}</h2>
                <div className="power-label"><Icon size={16} /> {alien.power}</div>
                <p className="description">{alien.description}</p>
                <div className="ability-box"><span>CORE ABILITY</span><p>{alien.ability}</p></div>
                <div className="stats">
                  <Stat label="POWER" value={alien.stats.power} color={alien.color} />
                  <Stat label="SPEED" value={alien.stats.speed} color={alien.color} />
                  <Stat label="DEFENSE" value={alien.stats.defense} color={alien.color} />
                </div>
              </motion.div>
            </AnimatePresence>
            <div className="detail-controls">
              <button onClick={() => setSelected((selected + aliens.length - 1) % aliens.length)}>← PREVIOUS</button>
              <span>{String(selected + 1).padStart(2, "0")} — 05</span>
              <button onClick={() => setSelected((selected + 1) % aliens.length)}>NEXT →</button>
            </div>
          </div>
        </section>
      </main>

      <footer id="about"><div className="footer-brand"><Omnitrix /> <span>ALIEN DATABASE</span></div><span>UNIVERSE ACCESS // CLASSIFIED</span><span>© OMNITRIX ARCHIVE · FAN CONCEPT</span></footer>
    </div>
  );
}