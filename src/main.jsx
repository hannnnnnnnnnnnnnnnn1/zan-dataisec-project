import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const preloadLines = [
  ['ZAN × DATAISEC', '產學合作專案'],
  ['WE BEGIN', 'WITH A REAL BRIEF'],
  ['WE BUILD', 'TOGETHER'],
];

function Intro({ onDone }) {
  const [phase, setPhase] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  useEffect(() => {
    if (reduced) { onDone(); return; }
    const timers = [
      setTimeout(() => setPhase(1), 1050),
      setTimeout(() => setPhase(2), 2100),
      setTimeout(() => setLeaving(true), 3250),
      setTimeout(onDone, 3800),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onDone, reduced]);
  const skip = () => { setLeaving(true); setTimeout(onDone, 540); };
  return <section className={`intro is-leaving-${leaving}`} aria-label="專案開場動畫">
    <div className="preload-wash"/><button className="skip" onClick={skip}>SKIP INTRO <span>↗</span></button>
    <div className="preload-logo">ZAN <i>×</i> DATAISEC</div>
    <div className="intro-phase">
      {preloadLines.map((item, i) => <div className={`phase ${phase === i ? 'is-active' : ''} ${phase > i ? 'is-past' : ''}`} key={item[0]}>
        <p className="eyebrow">{String(i + 1).padStart(2, '0')} / DAM+ CLOUD JOURNEY</p><h1><span>{item[0]}</span><span>{item[1]}</span></h1>
      </div>)}
    </div>
  </section>;
}

function Header(){ return <header className="header journey-header"><nav><a href="#about">ABOUT</a><a href="#journey">THE JOURNEY</a><a href="#about">OUTCOMES</a></nav><a className="brand" href="#top" aria-label="ZAN × DATAISEC 首頁">ZAN <i>×</i> DATAISEC</a><nav className="header-right"><span>DAM+ CLOUD JOURNEY</span><a href="#about">PROJECT ↘</a></nav></header> }
function JourneyHero(){ const ref=useRef(null); const [p,setP]=useState(0); useEffect(()=>{const update=()=>{const r=ref.current?.getBoundingClientRect();if(r){setP(Math.min(1,Math.max(0,-r.top/(r.height-innerHeight))))}};addEventListener('scroll',update,{passive:true});update();return()=>removeEventListener('scroll',update)},[]); return <section id="journey" ref={ref} className="journey-scroll"><div className="journey-sticky" style={{'--p':p}}><div className="journey-sky"><div className="sky-cloud large"/><div className="sky-cloud small"/><div className="sky-fade"/></div><div className="hero-title hero-left">WE BEGIN<br/>WITH A REAL BRIEF</div><div className="hero-title hero-right">WE BUILD<br/>TOGETHER</div><div className="journey-bottom"><div><b>FROM INDUSTRY<br/>TO STUDENT OUTCOME</b><span>真實企業需求，成為共同完成的學生成果。</span></div><div className="journey-copy">由研究、溝通、設計與反覆修正組成的航程。<br/>向下捲動，進入合作的第一站。</div><div className="scroll-cue"><i/><span>SCROLL<br/>TO BEGIN</span></div></div><div className="hero-progress"><span>00</span><i style={{transform:`scaleX(${p})`}}/><span>01</span></div></div></section> }
function WindowTransition(){return <section className="window-transition" aria-label="飛機窗戶轉場"><div className="window-view"><div className="window-clouds"/><div className="window-glass"/></div><img className="window-control" src="/assets/reference/window-knob.webp" alt="飛機窗戶控制鈕"/><div className="window-label"><span>01 / ALTITUDE</span><b>FROM A REAL BRIEF,<br/>WE FIND THE VIEW AHEAD.</b></div></section>}
function About(){ return <section id="about" className="about"><div className="about-visual"><div className="about-orbit"/><div className="about-number">01</div><div className="about-caption">THE<br/>COLLABORATION</div></div><div className="about-copy"><p className="eyebrow">01 / ABOUT THE COLLABORATION</p><h2>FROM A REAL<br/><i>INDUSTRY NEED.</i></h2><p className="lead">這次的產學合作，從智安數據科技提出的 DAM+ 上雲服務需求開始。</p><p>ZAN 團隊從不同專業角度，整合市場研究、使用者分析、UI／UX 設計、雲端架構與推廣策略。這不是只完成一份課堂作業，而是一段在企業回饋中持續溝通、製作與修改的真實專案歷程。</p><div className="facts"><div><b>REAL</b><span>企業真實需求</span></div><div><b>7</b><span>跨域團隊成員</span></div><div><b>ONE</b><span>共同完成的成果</span></div></div></div><div className="about-footer"><span>STARTING POINT / A SHU UNIVERSITY INDUSTRY COLLABORATION</span><span>01 — 07</span></div></section> }
function App(){ const [intro, setIntro] = useState(true); const done = useRef(false); const endIntro=()=>{ if(!done.current){ done.current=true; setIntro(false); }}; useEffect(()=>{ const onKey=e=>{if(e.key==='Escape') endIntro()}; addEventListener('keydown',onKey); return()=>removeEventListener('keydown',onKey)},[]); return <><main id="top">{intro && <Intro onDone={endIntro}/>}<Header/><JourneyHero/><WindowTransition/><About/></main></> }
createRoot(document.getElementById('root')).render(<App/>);
