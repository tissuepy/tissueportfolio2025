import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './App.css';
import './ChatGPTFullCaseStudy.css';
import './articles/MovingOut.css';
import './InsightsLibrary.css';
import bannerDefault from './assets/insights-library-banner.png';
import bannerPurple from './assets/insights-library-banner-purple.png';
import ilSolutionCanvas from './assets/il-solution-canvas.png';
import researchImage from './assets/research.png';
import cardDecisions from './assets/card-decisions.png';
import cardIteration1 from './assets/card-iteration-1.png';
import cardIteration2 from './assets/card-iteration-2.png';
import cardIteration3 from './assets/card-iteration-3.png';
import visualHierarchy from './assets/visual-hierarchy.png';
import colorWeight from './assets/color-weight.png';
import navIteration1 from './assets/nav-iteration-1.png';
import navIteration2 from './assets/nav-iteration-2.png';
import lockedIteration1 from './assets/locked-cards-iteration-1.png';
import lockedIteration2 from './assets/locked-cards-iteration-2.png';
import lockedIteration3 from './assets/locked-cards-iteration-3.png';
import searchbarState1 from './assets/searchbar-state-1.png';
import searchbarState2 from './assets/searchbar-state-2.png';
import searchbarState3 from './assets/searchbar-state-3.png';
import searchbarState4 from './assets/searchbar-state-4.png';
import designTask1 from './assets/design-task-1.png';
import designTask2 from './assets/design-task-2.png';
import cardDissectionFirst from './assets/card-dissection-first.png';
import cardDissectionFinal from './assets/card-dissection-final.png';
import cardDissectionFirst2 from './assets/card-dissection-first-2.png';
import cardDissectionFinal2 from './assets/card-dissection-final-2.png';
import lockedDissectionFirst1 from './assets/locked-dissection-first-1.png';
import lockedDissectionFinal1 from './assets/locked-dissection-final-1.png';
import designTask3 from './assets/design-task-3.png';
import researchAiPatterns from './assets/research-ai-patterns.png';
import chatboxWithStudies from './assets/chatbox-with-studies.png';
import chatboxWithoutStudies from './assets/chatbox-without-studies.png';
import messageWithStudies from './assets/message-with-studies.png';
import messageWithoutStudies from './assets/message-without-studies.png';
import outputWithStudies from './assets/output-with-studies.png';
import outputWithoutStudies from './assets/output-without-studies.png';
import control1 from './assets/control-1.png';
import artifactsFrame from './assets/artifacts-frame.png';
import iconEye from './assets/icon-eye.svg';
import iconSliders from './assets/icon-sliders.svg';
import iconHammer from './assets/icon-hammer.svg';
import iconLab from './assets/icon-lab.svg';
import iconPencilSparkle from './assets/icon-pencil-sparkle.svg';
import iconCode from './assets/icon-code.svg';
import lockedCards from './assets/locked-cards.png';
import lockedCardsFinal from './assets/locked-cards-final.png';
import vibratingCard from './assets/vibrating-card.webm';
import pogoLogoNew from './assets/pogo-logo-new.png';
import theBrief from './assets/the-brief.png';
import fact1 from './assets/fact-1.png';
import fact2 from './assets/fact-2.png';
import fact3 from './assets/fact-3.png';

const btnStyle = {
  width: '32px',
  height: '32px',
  borderRadius: '50%',
  backgroundColor: 'rgba(0,0,0,0.5)',
  border: 'none',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  backdropFilter: 'blur(8px)',
  padding: 0,
  flexShrink: 0,
};

function VideoControls({ isHovered, isPlaying, onPlayPause, onReset }) {
  return (
    <div style={{
      position: 'absolute',
      top: '16px',
      right: '16px',
      display: 'flex',
      gap: '6px',
      zIndex: 10,
      opacity: isHovered ? 1 : 0,
      transition: 'opacity 0.15s',
      pointerEvents: isHovered ? 'auto' : 'none',
    }}>
      <button onClick={onPlayPause} style={btnStyle}>
        <img src={isPlaying ? '/Pause.png' : '/Play.png'} alt={isPlaying ? 'Pause' : 'Play'} style={{ width: '14px', height: '14px', objectFit: 'contain' }} />
      </button>
      <button onClick={onReset} style={btnStyle}>
        <img src="/ArrowRotateClockwise.png" alt="Restart" style={{ width: '14px', height: '14px', objectFit: 'contain' }} />
      </button>
    </div>
  );
}

function VideoPlayer({ src, containerStyle, videoStyle, startTime = 0, hideControls = false }) {
  const videoRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const seekToStart = () => { if (startTime > 0) video.currentTime = startTime; };
    if (video.readyState >= 1) seekToStart();
    video.addEventListener('loadedmetadata', seekToStart);
    const onEnded = () => {
      video.currentTime = startTime;
      video.play().catch(() => {});
    };
    if (startTime > 0) video.addEventListener('ended', onEnded);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().then(() => setIsPlaying(true)).catch(() => {});
        } else {
          video.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(video);
    return () => {
      observer.disconnect();
      video.removeEventListener('loadedmetadata', seekToStart);
      video.removeEventListener('ended', onEnded);
    };
  }, [startTime]);

  const handlePlayPause = () => {
    const video = videoRef.current;
    if (!video) return;
    if (isPlaying) { video.pause(); setIsPlaying(false); }
    else { video.play().then(() => setIsPlaying(true)).catch(() => {}); }
  };

  const handleReset = () => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = startTime;
    video.play().then(() => setIsPlaying(true)).catch(() => {});
  };

  return (
    <div
      style={{ position: 'relative', ...containerStyle }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <video ref={videoRef} src={src} loop={startTime === 0} muted playsInline style={videoStyle} />
      {!hideControls && <VideoControls isHovered={isHovered} isPlaying={isPlaying} onPlayPause={handlePlayPause} onReset={handleReset} />}
    </div>
  );
}

// Defined outside the component so page re-renders never wipe the embed X builds.
const LAUNCH_POST_HTML = {
  __html: `<blockquote class="twitter-tweet" data-dnt="true"><p lang="en" dir="ltr">In the last 60 days, Pogo ran 100,000 research interviews with purchase-verified shoppers.<br><br>Today, we're giving you access to all of them with Insights Library.<br><br>For the first time, brands can answer research questions with insights from real shoppers, without ever launching a study. Ask anything about your customers, competitors, or category, and get an answer immediately.<br><br>New studies are designed and fielded automatically every week, covering hundreds of categories, topics, and brands.<br><br>Product launch, recall, or viral story in your category? Pogo’s research agents are on it.<br><br>By year-end, we’ll have 1 million interview and survey responses.</p>&mdash; Dom Wong (@domwong) <a href="https://x.com/domwong/status/2107130504814465272?ref_src=twsrc%5Etfw">October 5, 2026</a></blockquote>`,
};

function LaunchPost() {
  const ref = useRef(null);

  useEffect(() => {
    const render = () => window.twttr?.widgets?.load(ref.current);
    if (window.twttr?.widgets) { render(); return; }
    let script = document.getElementById('x-widgets');
    if (!script) {
      script = document.createElement('script');
      script.id = 'x-widgets';
      script.src = 'https://platform.x.com/widgets.js';
      script.async = true;
      document.body.appendChild(script);
    }
    script.addEventListener('load', render);
    return () => script.removeEventListener('load', render);
  }, []);

  return <div ref={ref} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: 0, zoom: 0.85 }} dangerouslySetInnerHTML={LAUNCH_POST_HTML} />;
}

const SECTIONS = [
  { id: 'problem',    label: 'The Brief' },
  { id: 'decision-1', label: 'Card Design' },
  { id: 'research',  label: 'Research' },
  { id: 'decision-2', label: 'Discovery' },
  { id: 'ask-pogo',  label: 'AI Search' },
  { id: 'conclusion', label: 'Conclusion' },
];

function SlideCarousel({ slides, captions }) {
  const [index, setIndex] = useState(0);
  const [hoveredBtn, setHoveredBtn] = useState(null);
  const chevronStyle = (side) => ({
    position: 'absolute', [side]: '12px', top: '50%', transform: 'translateY(-50%)', zIndex: 2,
    width: '40px', height: '40px', borderRadius: '50%', border: 'none', cursor: 'pointer',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    background: hoveredBtn === side ? '#E8E8E8' : '#F2F2F2', transition: 'background 0.15s', padding: 0, flexShrink: 0,
  });
  const chevron = (flip) => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" style={flip ? { transform: 'scaleX(-1)' } : undefined}>
      <path d="M7.3278 4.41113C7.65324 4.08569 8.1801 4.08569 8.50554 4.41113L13.5055 9.41113C13.831 9.73657 13.831 10.2634 13.5055 10.5889L8.50554 15.5889C8.1801 15.9143 7.65324 15.9143 7.3278 15.5889C7.00237 15.2634 7.00237 14.7366 7.3278 14.4111L11.7389 10L7.3278 5.58887C7.00237 5.26343 7.00237 4.73657 7.3278 4.41113Z" fill="black"/>
    </svg>
  );
  return (
    <div style={{ marginTop: '32px', position: 'relative' }}>
      <div style={{ width: '100%', height: '520px', backgroundColor: '#FFFFFF', border: '1px solid #EFEFEF', overflow: 'hidden', boxSizing: 'border-box', position: 'relative' }}>
        {slides.map((src, i) => (
          <div key={i} style={{
            position: 'absolute', inset: 0,
            transform: `translateX(${(i - index) * 100}%)`,
            transition: 'transform 0.38s cubic-bezier(0.4,0,0.2,1)',
            willChange: 'transform',
          }}>
            {src && <img src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />}
          </div>
        ))}
      </div>
      <button onMouseEnter={() => setHoveredBtn('left')} onMouseLeave={() => setHoveredBtn(null)} onClick={() => setIndex((index - 1 + slides.length) % slides.length)} style={chevronStyle('left')}>{chevron(true)}</button>
      <button onMouseEnter={() => setHoveredBtn('right')} onMouseLeave={() => setHoveredBtn(null)} onClick={() => setIndex((index + 1) % slides.length)} style={chevronStyle('right')}>{chevron(false)}</button>
      <div style={{ display: 'flex', gap: 5, alignItems: 'center', marginTop: '12px' }}>
        {slides.map((_, i) => (
          <div key={i} onClick={() => setIndex(i)} style={{ width: 30, height: 4, borderRadius: 2, background: i === index ? '#1a1a1a' : 'rgba(0,0,0,0.12)', cursor: 'pointer', transition: 'background 0.2s' }} />
        ))}
      </div>
      {captions && (
        <div style={{ position: 'relative', marginTop: '16px' }}>
          {captions.map((c, i) => (
            <div key={i} style={{
              position: i === index ? 'relative' : 'absolute',
              top: 0, left: 0, width: '100%',
              opacity: i === index ? 1 : 0,
              pointerEvents: i === index ? 'auto' : 'none',
              transition: 'opacity 0.3s ease',
            }}>
              <p className="moving-out-title" style={{ margin: 0, fontSize: '18px', color: '#000' }}>{c.label}</p>
              <p className="new-hero-body" style={{ margin: '6px 0 0', color: '#8C8C8C', lineHeight: 1.7, fontSize: '17px', minHeight: 'calc(17px * 1.7 * 3)' }}>{c.body}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function InsightsLibrary({ inDrawer = false }) {
  const [thumbAlt, setThumbAlt] = useState(false); // kept for compat, unused
  const [activeSection, setActiveSection] = useState('problem');
  const [cardCarouselIndex, setCardCarouselIndex] = useState(0);
  const [cardCarouselHoveredBtn, setCardCarouselHoveredBtn] = useState(null);
  const [cardCarouselTick, setCardCarouselTick] = useState(0);
  const cardCarouselTimer = useRef(null);
  const CARD_SLIDE_DURATION = 6000;
  const [navCarouselIndex, setNavCarouselIndex] = useState(0);
  const [navCarouselHoveredBtn, setNavCarouselHoveredBtn] = useState(null);
  const [navCarouselTick, setNavCarouselTick] = useState(0);
  const navCarouselTimer = useRef(null);
  const [breadcrumbHovered, setBreadcrumbHovered] = useState(false);
  const [hoveredSection, setHoveredSection] = useState(null);
  const [dotY, setDotY] = useState(0);
  const [dotX, setDotX] = useState(23);
  const rightPanelRef = useRef(null);
  const navContainerRef = useRef(null);
  const btnRefs = useRef({});
  const navigate = useNavigate();

  useEffect(() => {
    if (rightPanelRef.current) rightPanelRef.current.scrollTop = 0;
    if (inDrawer) return;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [inDrawer]);

  useEffect(() => {
    const id = setInterval(() => setThumbAlt(a => !a), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const panel = rightPanelRef.current;
    if (!panel) return;
    const onScroll = () => {
      let current = SECTIONS[0].id;
      const panelTop = panel.getBoundingClientRect().top;
      for (const { id } of SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top - panelTop <= 80) current = id;
      }
      setActiveSection(current);
    };
    panel.addEventListener('scroll', onScroll);
    return () => panel.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (inDrawer) return;
    const onWheel = (e) => {
      const panel = rightPanelRef.current;
      if (!panel) return;
      if (e.target === panel || panel.contains(e.target)) return;
      e.preventDefault();
      panel.scrollTop += e.deltaY;
    };
    window.addEventListener('wheel', onWheel, { passive: false });
    return () => window.removeEventListener('wheel', onWheel);
  }, [inDrawer]);

  useEffect(() => {
    const btn = btnRefs.current[activeSection];
    const nav = navContainerRef.current;
    if (btn && nav) {
      setDotY(btn.offsetTop + btn.offsetHeight / 2);
      const bracketSpan = btn.querySelector('span');
      if (bracketSpan) {
        const spanRect = bracketSpan.getBoundingClientRect();
        const navRect = nav.getBoundingClientRect();
        setDotX(spanRect.left - navRect.left + spanRect.width / 2);
      }
    }
  }, [activeSection]);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    const panel = rightPanelRef.current;
    if (el && panel) {
      const panelRect = panel.getBoundingClientRect();
      const elRect = el.getBoundingClientRect();
      panel.scrollTo({ top: panel.scrollTop + (elRect.top - panelRect.top) - 48, behavior: 'smooth' });
    }
  };

  return (
    <div className="il-page" style={{ display: 'flex', height: inDrawer ? 'auto' : '100vh', overflow: inDrawer ? 'visible' : 'hidden', width: '100%' }}>
      {/* LEFT PANEL */}
      <div style={{
        display: inDrawer ? 'none' : 'flex',
        width: '240px',
        flexShrink: 0,
        height: '100vh',
        flexDirection: 'column',
        padding: '40px 26px',
        boxSizing: 'border-box',
        overflow: 'hidden',
      }}>
        <button
          onClick={() => navigate('/')}
          onMouseEnter={() => setBreadcrumbHovered(true)}
          onMouseLeave={() => setBreadcrumbHovered(false)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            background: 'none',
            border: 'none',
            padding: 0,
            cursor: 'none',
            marginBottom: '40px',
            fontFamily: "'TWK Lausanne', 'ABC Diatype', 'Inter', sans-serif",
            fontSize: '17px',
            fontWeight: 300,
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" style={{ color: breadcrumbHovered ? '#2F7BFF' : '#AAAAAA', flexShrink: 0, marginTop: '-1.5px', transition: 'color 0.15s' }}>
            <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span style={{ color: breadcrumbHovered ? '#2F7BFF' : '#AAAAAA', transition: 'color 0.15s' }}>Work</span>
          <span style={{ color: '#AAAAAA', margin: '0 2px' }}>/</span>
          <span style={{ color: '#555555' }}>Insights Library</span>
        </button>
        <nav
          ref={navContainerRef}
          onMouseLeave={() => setHoveredSection(null)}
          style={{ display: 'flex', flexDirection: 'column', gap: '0px', position: 'relative' }}
        >
          <div style={{
            position: 'absolute',
            width: '5px',
            height: '5px',
            borderRadius: '50%',
            backgroundColor: '#2F7BFF',
            left: dotX + 'px',
            top: dotY + 'px',
            transform: 'translate(-50%, -50%)',
            transition: 'top 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
            pointerEvents: 'none',
            zIndex: 1,
          }} />

          {SECTIONS.map(({ id, label }) => (
            <button
              key={id}
              ref={el => { btnRefs.current[id] = el; }}
              onClick={() => scrollTo(id)}
              onMouseEnter={() => setHoveredSection(id)}
              style={{
                background: 'none',
                border: 'none',
                padding: '5px 12px 5px 0',
                cursor: 'none',
                textAlign: 'left',
                fontFamily: "'TWK Lausanne', 'ABC Diatype', 'Inter', sans-serif",
                fontSize: '17px',
                fontWeight: 300,
                color: hoveredSection === id ? '#2F7BFF' : (activeSection === id ? '#555555' : '#CCCCCC'),
                transition: 'color 0.15s',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                whiteSpace: 'nowrap',
              }}
            >
              <span style={{ color: (activeSection === id || hoveredSection === id) ? '#555555' : '#CCCCCC', flexShrink: 0, letterSpacing: 0, transition: 'color 0.15s' }}>
                [<span style={{ letterSpacing: '2px' }}>&thinsp;</span><span style={{ color: 'transparent' }}>•</span><span style={{ letterSpacing: '2px' }}>&thinsp;</span>]
              </span>
              {label}
            </button>
          ))}
        </nav>
      </div>

      {/* RIGHT PANEL */}
      <div
        ref={rightPanelRef}
        className="chatgpt-right-panel"
        style={{
          flex: 1,
          minWidth: 0,
          height: inDrawer ? 'auto' : '100vh',
          overflowY: inDrawer ? 'visible' : 'auto',
        }}
      >

        {/* Title */}
        <div style={{ padding: '72px 36px 24px' }}>
          <h1 style={{ margin: 0, fontFamily: "'TWK Lausanne', 'ABC Diatype', 'Inter', sans-serif", fontWeight: 300, fontSize: '36px', lineHeight: 1.2, color: '#1a1a1a', letterSpacing: '-0.01em' }}>Designing a library for 100,000 research interviews</h1>
          <p style={{ margin: '12px 0 0', fontFamily: "'TWK Lausanne', 'ABC Diatype', 'Inter', sans-serif", fontWeight: 300, fontSize: '17px', color: '#777777' }}>Estimated read: 4 min</p>
        </div>

        {/* Hero banner */}
        <div style={{ margin: '0 36px 24px', backgroundColor: '#FFFFFF', overflow: 'hidden', position: 'relative', height: '520px' }}>
          <img src="/insights-library-thumbnail.png" alt="Insights Library" style={{ width: '100%', height: '100%', display: 'block', objectFit: 'cover', objectPosition: 'top left' }} />
        </div>

        {/* Project metadata */}
        <div style={{ margin: '0 36px 48px', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px' }}>
          {[
            { label: 'Role', values: ['Product Design Intern'] },
            { label: 'Timeline', values: ['3–4 weeks'] },
            { label: 'Team', values: ['Product'] },
            { label: 'Tools', values: ['Figma', 'Claude Code', 'Lottie Lab'] },
          ].map(({ label, values }) => (
            <div key={label} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <span style={{ fontFamily: "'TWK Lausanne', 'ABC Diatype', 'Inter', sans-serif", fontWeight: 300, fontSize: '17px', color: '#3a3a3a' }}>{label}</span>
              {values.map(v => (
                <span key={v} style={{ fontFamily: "'TWK Lausanne', 'ABC Diatype', 'Inter', sans-serif", fontWeight: 300, fontSize: '17px', color: '#AAAAAA' }}>{v}</span>
              ))}
            </div>
          ))}
        </div>

        <div style={{ padding: '0 36px' }}>

          {/* Problem */}
          <div id="problem" style={{ marginTop: '64px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <span style={{ fontFamily: "'TWK Lausanne', 'ABC Diatype', 'Inter', sans-serif", fontSize: '17px', fontWeight: 300, color: '#8C8C8C' }}>The Brief</span>
            <h2 className="moving-out-title" style={{ color: '#000', margin: 0, fontSize: '24px' }}>The Insights Library is Pogo's corpus of AI-generated research</h2>
            <p className="new-hero-body" style={{ margin: 0, lineHeight: 1.7, color: '#8C8C8C', fontSize: '17px' }}>
              Pogo's data pipeline generates consumer research studies automatically, building up a corpus that now sits at 2,000+ studies for Fortune 500 clients. The Insights Library is where all of that research lives, a dedicated space separate from the Studies page, where clients run their own work.
            </p>
          </div>

          {/* Problem canvas */}
          <div style={{ marginTop: '20px', width: '100%', overflow: 'hidden', backgroundColor: '#FFFFFF', border: '1px solid rgba(229, 229, 229, 0.5)', boxSizing: 'border-box' }}>
            <img src={theBrief} alt="" style={{ width: '100%', height: 'auto', display: 'block' }} />
          </div>

          <p className="new-hero-body" style={{ margin: '20px 0 0', lineHeight: 1.7, color: '#8C8C8C', fontSize: '17px' }}>
            Pogo was <span style={{ color: '#1a1a1a' }}>growing exponentially</span>: as shopping and purchase data from B2C users increased, we could supply <span style={{ color: '#1a1a1a' }}>more studies and interviews</span> to B2B enterprises.
          </p>

          <div style={{ marginTop: '12px', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
            {[fact1, fact2, fact3].map((src) => (
              <img key={src} src={src} alt="" style={{ width: '100%', height: 'auto', display: 'block' }} />
            ))}
          </div>

          {/* Problem statements */}
          <div style={{ marginTop: '56px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <span style={{ fontFamily: "'TWK Lausanne', 'ABC Diatype', 'Inter', sans-serif", fontSize: '17px', fontWeight: 300, color: '#8C8C8C' }}>Problem</span>
            <h2 className="moving-out-title" style={{ color: '#000', margin: 0, fontSize: '24px' }}>...but with 2,000 studies and no structure comes a set of real problems.</h2>
            {/* Text row */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '24px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <h3 className="moving-out-title" style={{ color: '#000', margin: 0, fontSize: '18px' }}>No identity at scale</h3>
                <p className="new-hero-body" style={{ margin: 0, color: '#8C8C8C', lineHeight: 1.7, fontSize: '17px' }}>2,000+ studies with near-identical titles and formats, with no way to tell them apart.</p>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <h3 className="moving-out-title" style={{ color: '#000', margin: 0, fontSize: '18px' }}>No way to discover what's there</h3>
                <p className="new-hero-body" style={{ margin: 0, color: '#8C8C8C', lineHeight: 1.7, fontSize: '17px' }}>Without filtering or search, finding anything meant scrolling through everything.</p>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <h3 className="moving-out-title" style={{ color: '#000', margin: 0, fontSize: '18px' }}>No way to request what's missing</h3>
                <p className="new-hero-body" style={{ margin: 0, color: '#8C8C8C', lineHeight: 1.7, fontSize: '17px' }}>If a study wasn't already in the library, clients had no way to ask for it.</p>
              </div>
            </div>
            {/* Image row */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px', marginTop: '20px' }}>
              <div style={{ aspectRatio: '1 / 1', backgroundColor: '#FFFFFF', border: '1px solid #E5E5E5', overflow: 'hidden' }}>
                <img src="/il-problem-1.png" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
              </div>
              <div style={{ aspectRatio: '1 / 1', backgroundColor: '#FFFFFF', border: '1px solid #E5E5E5', overflow: 'hidden' }}>
                <img src="/il-problem-2.png" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
              </div>
              <div style={{ aspectRatio: '1 / 1', backgroundColor: '#FFFFFF', border: '1px solid #E5E5E5', overflow: 'hidden' }}>
                <img src="/il-problem-3.png" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
              </div>
            </div>
          </div>

          {/* Design Decision #1 */}
          <div id="decision-1" style={{ marginTop: '56px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <span style={{ fontFamily: "'TWK Lausanne', 'ABC Diatype', 'Inter', sans-serif", fontSize: '17px', fontWeight: 300, color: '#8C8C8C' }}>Card Design</span>
            <h2 className="moving-out-title" style={{ color: '#000', margin: 0, fontSize: '24px' }}>Making cards scannable, findable, and scalable</h2>
            <p className="new-hero-body" style={{ margin: 0, color: '#8C8C8C', lineHeight: 1.7, fontSize: '17px' }}>
              With 2,000+ studies in the library, <span style={{ color: '#1a1a1a' }}>the card had to communicate everything a client needed to decide whether a study was worth opening</span>, without them ever opening it.
            </p>
          </div>

          <div style={{ marginTop: '20px', width: '100%', backgroundColor: '#FFFFFF', overflow: 'hidden' }}>
            <img src={designTask1} alt="" style={{ width: '100%', height: 'auto', display: 'block' }} />
          </div>

          {/* Research (inside Card Design) */}
          <div id="research" style={{ marginTop: '48px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <h2 className="moving-out-title" style={{ color: '#000', margin: 0, fontSize: '24px' }}>Studying card patterns across other platforms</h2>
            <p className="new-hero-body" style={{ margin: 0, color: '#8C8C8C', lineHeight: 1.7, fontSize: '17px' }}>
              I looked at how platforms like Cloudflare, Databricks, and Snowflake handle dense information in cards before designing this one. It helped me figure out what actually needed to be on the card and in what order.
            </p>
          </div>

          <div style={{ marginTop: '20px', width: '1126px', maxWidth: '100%', height: '240px', overflow: 'hidden' }}>
            <img src={researchImage} alt="" style={{ width: '100%', height: '100%', display: 'block', objectFit: 'cover' }} />
          </div>

          <h2 className="moving-out-title" style={{ color: '#000', margin: '48px 0 0', fontSize: '24px' }}>Iterating on visual weight and hierarchy</h2>
          <p className="new-hero-body" style={{ margin: '12px 0 0', color: '#8C8C8C', lineHeight: 1.7, fontSize: '17px' }}>I iterated on card ideas by <span style={{ color: '#1a1a1a' }}>giving the metadata different visual weights and hierarchies</span>, testing which details deserved attention first.</p>

          {(() => {
            const cardSlides = [cardIteration1, cardIteration2, cardIteration3];
            const goTo = (idx) => setCardCarouselIndex(idx);
            const chevronStyle = (side) => ({
              position: 'absolute',
              [side]: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 2,
              width: '40px', height: '40px',
              borderRadius: '50%', border: 'none', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: cardCarouselHoveredBtn === side ? '#E8E8E8' : '#F2F2F2',
              transition: 'background 0.15s',
              padding: 0,
              flexShrink: 0,
            });
            return (
              <div style={{ marginTop: '20px', position: 'relative' }}>
                <div style={{ width: '100%', height: '520px', backgroundColor: '#FFFFFF', border: '1px solid #EFEFEF', overflow: 'hidden', boxSizing: 'border-box', position: 'relative' }}>
                  {cardSlides.map((src, i) => (
                    <img key={i} src={src} alt="" style={{
                      position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block',
                      transform: `translateX(${(i - cardCarouselIndex) * 100}%)`,
                      transition: 'transform 0.38s cubic-bezier(0.4,0,0.2,1)',
                      willChange: 'transform',
                    }} />
                  ))}
                </div>
                {/* Chevrons float outside the canvas */}
                <button
                  onMouseEnter={() => setCardCarouselHoveredBtn('left')}
                  onMouseLeave={() => setCardCarouselHoveredBtn(null)}
                  onClick={() => goTo((cardCarouselIndex - 1 + cardSlides.length) % cardSlides.length)}
                  style={chevronStyle('left')}
                >
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" style={{ transform: 'scaleX(-1)' }}>
                    <path d="M7.3278 4.41113C7.65324 4.08569 8.1801 4.08569 8.50554 4.41113L13.5055 9.41113C13.831 9.73657 13.831 10.2634 13.5055 10.5889L8.50554 15.5889C8.1801 15.9143 7.65324 15.9143 7.3278 15.5889C7.00237 15.2634 7.00237 14.7366 7.3278 14.4111L11.7389 10L7.3278 5.58887C7.00237 5.26343 7.00237 4.73657 7.3278 4.41113Z" fill="black"/>
                  </svg>
                </button>
                <button
                  onMouseEnter={() => setCardCarouselHoveredBtn('right')}
                  onMouseLeave={() => setCardCarouselHoveredBtn(null)}
                  onClick={() => goTo((cardCarouselIndex + 1) % cardSlides.length)}
                  style={chevronStyle('right')}
                >
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M7.3278 4.41113C7.65324 4.08569 8.1801 4.08569 8.50554 4.41113L13.5055 9.41113C13.831 9.73657 13.831 10.2634 13.5055 10.5889L8.50554 15.5889C8.1801 15.9143 7.65324 15.9143 7.3278 15.5889C7.00237 15.2634 7.00237 14.7366 7.3278 14.4111L11.7389 10L7.3278 5.58887C7.00237 5.26343 7.00237 4.73657 7.3278 4.41113Z" fill="black"/>
                  </svg>
                </button>
                {/* Auto-progress pill bars */}
                <div style={{ display: 'flex', gap: 5, alignItems: 'center', marginTop: '12px' }}>
                  {cardSlides.map((_, i) => (
                    <div key={i} onClick={() => goTo(i)} style={{ width: 30, height: 4, borderRadius: 2, background: i === cardCarouselIndex ? '#1a1a1a' : 'rgba(0,0,0,0.12)', cursor: 'pointer', transition: 'background 0.2s' }} />
                  ))}
                </div>
                {/* Iteration label + description */}
                <div style={{ position: 'relative', marginTop: '16px' }}>
                  {[
                    { label: 'Iteration #1', body: <span>The card's metadata showed <span style={{ color: '#1a1a1a' }}>little to no visual hierarchy</span> due to the uniformity in colors, font weight, and size.</span> },
                    { label: 'Iteration #2', body: <span>The wave field was removed from the PRD, giving us more real estate. I tried representing <span style={{ color: '#1a1a1a' }}>audience cohorts with colored dots</span>, but there was still no clear hierarchy and the card felt cluttered.</span> },
                    { label: 'Iteration #3', body: <span>I found what mattered most to users: <span style={{ color: '#1a1a1a' }}>the study category was the first thing they needed to see</span> before deciding what to open, so I made it the only piece of metadata with color.</span> },
                  ].map((slide, i) => (
                    <div key={i} style={{
                      position: i === cardCarouselIndex ? 'relative' : 'absolute',
                      top: 0, left: 0, width: '100%',
                      opacity: i === cardCarouselIndex ? 1 : 0,
                      pointerEvents: i === cardCarouselIndex ? 'auto' : 'none',
                      transition: 'opacity 0.3s ease',
                    }}>
                      <p className="moving-out-title" style={{ margin: 0, fontSize: '18px', color: '#000' }}>{slide.label}</p>
                      <p className="new-hero-body" style={{ margin: '6px 0 0', color: '#8C8C8C', lineHeight: 1.7, fontSize: '17px', minHeight: 'calc(17px * 1.7 * 3)' }}>{slide.body}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })()}

          <h3 className="moving-out-title" style={{ color: '#000', margin: '40px 0 0', fontSize: '18px' }}>Color</h3>
          <p className="new-hero-body" style={{ margin: '8px 0 0', color: '#8C8C8C', lineHeight: 1.7, fontSize: '17px' }}>Going from the first iteration to the final one, the card got simpler as color got more specific. By removing details that weren't helping a client decide and <span style={{ color: '#1a1a1a' }}>giving category the only color</span>, every card became easy to tell apart at a glance.</p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '20px' }}>
            {[cardDissectionFirst, cardDissectionFinal].map((src, i) => (
              <div key={i} style={{ backgroundColor: '#FFFFFF', overflow: 'hidden' }}>
                <img src={src} alt="" style={{ width: '100%', height: 'auto', display: 'block' }} />
              </div>
            ))}
          </div>

          <h3 className="moving-out-title" style={{ color: '#000', margin: '40px 0 0', fontSize: '18px' }}>Visual Hierarchy</h3>
          <p className="new-hero-body" style={{ margin: '8px 0 0', color: '#8C8C8C', lineHeight: 1.7, fontSize: '17px' }}>The sheer <span style={{ color: '#1a1a1a' }}>order of the metadata</span> was another factor that mattered. Clients needed to see the most important thing on each card quickly, so where each piece of metadata sat made a big difference.</p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '20px' }}>
            {[cardDissectionFirst2, cardDissectionFinal2].map((src, i) => (
              <div key={i} style={{ backgroundColor: '#FFFFFF', overflow: 'hidden' }}>
                <img src={src} alt="" style={{ width: '100%', height: 'auto', display: 'block' }} />
              </div>
            ))}
          </div>

          <h2 className="moving-out-title" style={{ color: '#000', margin: '48px 0 0', fontSize: '24px' }}>Designing locked cards</h2>
          <p className="new-hero-body" style={{ margin: '12px 0 0', color: '#8C8C8C', lineHeight: 1.7, fontSize: '17px' }}>Not every client has access to every study, but seeing what exists beyond their plan is what shows them the value they could unlock. The problem was <span style={{ color: '#1a1a1a' }}>making locked cards feel intentional rather than broken or missing</span>.</p>

          <SlideCarousel
            slides={[lockedIteration1, lockedIteration2, lockedIteration3]}
            captions={[
              { label: 'Iteration #1', body: <span>Clients <span style={{ color: '#1a1a1a' }}>couldn't see the information on the card</span> or really tell it was locked, and that information was the only way they could see what they were missing out on. Still, it was <span style={{ color: '#1a1a1a' }}>a cool discovery that inspired a later creation</span>.</span> },
              { label: 'Iteration #2', body: <span>I reverted to the original card and added <span style={{ color: '#1a1a1a' }}>a lock badge</span>, but it still didn't feel locked, so I started playing with opacities and patterns.</span> },
              { label: 'Iteration #3', body: <span>The final card is more muted, with <span style={{ color: '#1a1a1a' }}>lighter pastel category tags</span> and a <span style={{ color: '#1a1a1a' }}>dashed line pattern</span> that really sells the locked feel.</span> },
            ]}
          />

          <h3 className="moving-out-title" style={{ color: '#000', margin: '40px 0 0', fontSize: '18px' }}>Color Opacity</h3>
          <p className="new-hero-body" style={{ margin: '8px 0 0', color: '#8C8C8C', lineHeight: 1.7, fontSize: '17px' }}>For locked cards, one of the things I needed to play around with was <span style={{ color: '#1a1a1a' }}>modifying the information on the card</span> so it still looked findable but made it apparent to the user that it was different.</p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '20px' }}>
            {[lockedDissectionFirst1, lockedDissectionFinal1].map((src, i) => (
              <div key={i} style={{ backgroundColor: '#FFFFFF', overflow: 'hidden' }}>
                <img src={src} alt="" style={{ width: '100%', height: 'auto', display: 'block' }} />
              </div>
            ))}
          </div>

          <p className="new-hero-body" style={{ margin: '40px 0 0', color: '#8C8C8C', lineHeight: 1.7, fontSize: '17px' }}>Placing the locked cards alongside regular cards was a great way to <span style={{ color: '#1a1a1a' }}>confirm the locked design felt intentional</span> while staying readable and informative within its constraints. It confirmed my design decisions back to me and my manager.</p>

          <div style={{ width: '100%', height: '520px', marginTop: '20px', backgroundColor: '#FFFFFF', border: '1px solid #EFEFEF', overflow: 'hidden', boxSizing: 'border-box' }}>
            <img src={lockedCardsFinal} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          </div>

          {/* Design Decision #2 */}
          <div id="decision-2" style={{ marginTop: '56px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <span style={{ fontFamily: "'TWK Lausanne', 'ABC Diatype', 'Inter', sans-serif", fontSize: '17px', fontWeight: 300, color: '#8C8C8C' }}>Discovery</span>
            <h2 className="moving-out-title" style={{ color: '#000', margin: 0, fontSize: '24px' }}>Helping clients actually find the study they're looking for</h2>
            <p className="new-hero-body" style={{ margin: 0, lineHeight: 1.7, color: '#8C8C8C', fontSize: '17px' }}>
              A well-designed card only helps if clients can get to the right one. With thousands of studies in the library, the second problem was navigation: <span style={{ color: '#1a1a1a' }}>how do you let someone locate a specific study without asking them to scroll through everything or remember exactly what it was called.</span>
            </p>
          </div>

          <div style={{ marginTop: '20px', width: '100%', backgroundColor: '#FFFFFF', overflow: 'hidden' }}>
            <img src={designTask2} alt="" style={{ width: '100%', height: 'auto', display: 'block' }} />
          </div>

          <h2 className="moving-out-title" style={{ color: '#000', margin: '48px 0 0', fontSize: '24px' }}>A persistent side rail for quick discovery</h2>
          <p className="new-hero-body" style={{ margin: '10px 0 0', lineHeight: 1.7, color: '#8C8C8C', fontSize: '17px' }}>
            We expanded beyond traditional filters, and I opted for a <span style={{ color: '#1a1a1a' }}>persistent side rail</span> that takes users straight to a study category in their library. <span style={{ color: '#1a1a1a' }}>Categories and brands</span> are the first decision point because they match how clients frame a question: the market they are in, or the company they care about. Starting there narrows thousands of studies in one click.
          </p>

          {/* Nav carousel */}
          {(() => {
            const navSlides = [navIteration1, navIteration2];
            const navGoTo = (idx) => setNavCarouselIndex(idx);
            const navChevronStyle = (side) => ({
              position: 'absolute',
              [side]: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 2,
              width: '40px', height: '40px',
              borderRadius: '50%', border: 'none', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: navCarouselHoveredBtn === side ? '#E8E8E8' : '#F2F2F2',
              transition: 'background 0.15s',
              padding: 0,
              flexShrink: 0,
            });
            return (
              <div style={{ marginTop: '32px', position: 'relative' }}>
                <div style={{ width: '100%', height: '520px', backgroundColor: '#FFFFFF', border: '1px solid #EFEFEF', overflow: 'hidden', boxSizing: 'border-box', position: 'relative' }}>
                  {navSlides.map((src, i) => (
                    <img key={i} src={src} alt="" style={{
                      position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block',
                      transform: `translateX(${(i - navCarouselIndex) * 100}%)`,
                      transition: 'transform 0.38s cubic-bezier(0.4,0,0.2,1)',
                      willChange: 'transform',
                    }} />
                  ))}
                </div>
                <button
                  onMouseEnter={() => setNavCarouselHoveredBtn('left')}
                  onMouseLeave={() => setNavCarouselHoveredBtn(null)}
                  onClick={() => navGoTo((navCarouselIndex - 1 + navSlides.length) % navSlides.length)}
                  style={navChevronStyle('left')}
                >
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" style={{ transform: 'scaleX(-1)' }}>
                    <path d="M7.3278 4.41113C7.65324 4.08569 8.1801 4.08569 8.50554 4.41113L13.5055 9.41113C13.831 9.73657 13.831 10.2634 13.5055 10.5889L8.50554 15.5889C8.1801 15.9143 7.65324 15.9143 7.3278 15.5889C7.00237 15.2634 7.00237 14.7366 7.3278 14.4111L11.7389 10L7.3278 5.58887C7.00237 5.26343 7.00237 4.73657 7.3278 4.41113Z" fill="black"/>
                  </svg>
                </button>
                <button
                  onMouseEnter={() => setNavCarouselHoveredBtn('right')}
                  onMouseLeave={() => setNavCarouselHoveredBtn(null)}
                  onClick={() => navGoTo((navCarouselIndex + 1) % navSlides.length)}
                  style={navChevronStyle('right')}
                >
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M7.3278 4.41113C7.65324 4.08569 8.1801 4.08569 8.50554 4.41113L13.5055 9.41113C13.831 9.73657 13.831 10.2634 13.5055 10.5889L8.50554 15.5889C8.1801 15.9143 7.65324 15.9143 7.3278 15.5889C7.00237 15.2634 7.00237 14.7366 7.3278 14.4111L11.7389 10L7.3278 5.58887C7.00237 5.26343 7.00237 4.73657 7.3278 4.41113Z" fill="black"/>
                  </svg>
                </button>
                <div style={{ display: 'flex', gap: 5, alignItems: 'center', marginTop: '12px' }}>
                  {navSlides.map((_, i) => (
                    <div key={i} onClick={() => navGoTo(i)} style={{ width: 30, height: 4, borderRadius: 2, background: i === navCarouselIndex ? '#1a1a1a' : 'rgba(0,0,0,0.12)', cursor: 'pointer', transition: 'background 0.2s' }} />
                  ))}
                </div>
                <div style={{ position: 'relative', marginTop: '16px' }}>
                  {[
                    { label: 'Iteration #1', body: <span>Brand and Category were given <span style={{ color: '#1a1a1a' }}>the same visual weight as every other filter</span>, meaning users had no clear starting point before they could make a decision about what to look at.</span> },
                    { label: 'Iteration #2', body: <span>A <span style={{ color: '#1a1a1a' }}>persistent scroll rail on the left</span> treats Category and Brand as the first decision-making layer, letting users jump directly to the type of study they need before reaching for any other filter.</span> },
                  ].map((slide, i) => (
                    <div key={i} style={{
                      position: i === navCarouselIndex ? 'relative' : 'absolute',
                      top: 0, left: 0, width: '100%',
                      opacity: i === navCarouselIndex ? 1 : 0,
                      pointerEvents: i === navCarouselIndex ? 'auto' : 'none',
                      transition: 'opacity 0.3s ease',
                    }}>
                      <p className="moving-out-title" style={{ margin: 0, fontSize: '18px', color: '#000' }}>{slide.label}</p>
                      <p className="new-hero-body" style={{ margin: '6px 0 0', color: '#8C8C8C', lineHeight: 1.7, fontSize: '17px', minHeight: 'calc(17px * 1.7 * 3)' }}>{slide.body}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })()}

          {/* Second nav carousel (images to be added) */}
          <h2 className="moving-out-title" style={{ color: '#000', margin: '48px 0 0', fontSize: '24px' }}>Search matters just as much as browsing</h2>
          <p className="new-hero-body" style={{ margin: '12px 0 0', color: '#8C8C8C', lineHeight: 1.7, fontSize: '17px' }}>The search bar was <span style={{ color: '#1a1a1a' }}>just as significant for creating a good discovery experience</span>, especially for clients who only have around 100 to 200 studies to work with.</p>

          <SlideCarousel
            slides={[searchbarState1, searchbarState2, searchbarState3, searchbarState4]}
            captions={[
              { label: 'New Search User', body: <span>When a user first used the search feature, it felt much more intuitive to show them <span style={{ color: '#1a1a1a' }}>studies they had previously viewed</span> before they started searching.</span> },
              { label: 'Returning Search User', body: <span>Once a user has searched before, the search shows <span style={{ color: '#1a1a1a' }}>their previous searches</span>, whether filters were used, and the option to <span style={{ color: '#1a1a1a' }}>run the same search again</span>.</span> },
              { label: 'Actively Searching', body: <span>While the user is actually searching, a <span style={{ color: '#1a1a1a' }}>navigation menu</span> appears to separate the different categories of results that can show up.</span> },
              { label: 'Empty State', body: <span>In the first pass I kept the empty state <span style={{ color: '#1a1a1a' }}>relatively simple</span>, but later iterations inspired a <span style={{ color: '#1a1a1a' }}>much cleaner final design</span>.</span> },
            ]}
          />

          {/* AI Search */}
          <div id="ask-pogo" style={{ marginTop: '56px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <span style={{ fontFamily: "'TWK Lausanne', 'ABC Diatype', 'Inter', sans-serif", fontSize: '17px', fontWeight: 300, color: '#8C8C8C' }}>AI Search</span>
            <h2 className="moving-out-title" style={{ color: '#000', margin: 0, fontSize: '24px' }}>Executives are too busy to read 2,000 studies</h2>
            <p className="new-hero-body" style={{ margin: 0, lineHeight: 1.7, color: '#8C8C8C', fontSize: '17px' }}>
              A majority of Pogo's users already find value through AI-moderated studies and insights, but the nature of a corpus like the Insights Library is that clients needed a faster way to consolidate what they were seeing across similar studies rather than opening each one individually.
            </p>
          </div>

          <div style={{ marginTop: '20px', width: '100%', backgroundColor: '#FFFFFF', overflow: 'hidden' }}>
            <img src={designTask3} alt="" style={{ width: '100%', height: 'auto', display: 'block' }} />
          </div>

          <div style={{ marginTop: '48px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <h2 className="moving-out-title" style={{ color: '#000', margin: 0, fontSize: '24px' }}>Studying conversational AI patterns across tools</h2>
            <p className="new-hero-body" style={{ margin: 0, color: '#8C8C8C', lineHeight: 1.7, fontSize: '17px' }}>
              I looked at how tools like <span style={{ color: '#1a1a1a' }}>ChatGPT, Claude, Gemini, and Perplexity</span> handle conversation before designing the agent. They shaped the direction I took for how the agent thinks, how it responds, and the interaction patterns around it.
            </p>
          </div>

          <div style={{ marginTop: '20px', width: '1126px', maxWidth: '100%', height: '240px', overflow: 'hidden' }}>
            <img src={researchAiPatterns} alt="" style={{ width: '100%', height: '100%', display: 'block', objectFit: 'cover' }} />
          </div>

          <div style={{ marginTop: '48px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <h2 className="moving-out-title" style={{ color: '#000', margin: 0, fontSize: '24px' }}>Iterating on agent states in code</h2>
            <p className="new-hero-body" style={{ margin: 0, color: '#8C8C8C', lineHeight: 1.7, fontSize: '17px' }}>
              For agent states and the actual agent interactions, I realized there were <span style={{ color: '#1a1a1a' }}>almost too many states</span> to think through, and iterating in Figma would take a while. So I began a <span style={{ color: '#1a1a1a' }}>playground in code</span> and used it for almost all future iterations.
            </p>
          </div>

          <VideoPlayer
            src="/il-plan-mode-flow.mp4"
            containerStyle={{ width: '100%', marginTop: '20px', aspectRatio: '2950 / 1440', overflow: 'hidden', border: '1px solid #E5E5E5', boxSizing: 'border-box' }}
            videoStyle={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transform: 'scale(1.006)' }}
          />

          <p className="new-hero-body" style={{ margin: '12px 0 0', fontSize: '15px', lineHeight: 1.6, color: '#8C8C8C' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', height: '24px', boxSizing: 'border-box', backgroundColor: '#EFEFEF', color: '#6B6B6B', borderRadius: '4px', padding: '2px 8px 0', marginRight: '10px', fontStyle: 'normal', fontWeight: 300, lineHeight: 1, verticalAlign: 'middle' }}>Fig. 7</span>
            <span style={{ fontStyle: 'normal', fontWeight: 300 }}>This is the very first iteration of my work on "Ask Pogo", Pogo's B2B platform AI agent.</span>
          </p>

          <div style={{ marginTop: '48px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <h2 className="moving-out-title" style={{ color: '#000', margin: 0, fontSize: '24px' }}>The crucial design decisions</h2>
            <p className="new-hero-body" style={{ margin: 0, color: '#8C8C8C', lineHeight: 1.7, fontSize: '17px' }}>
              The most important design decisions for the agent centered around three things: <span style={{ color: '#1a1a1a' }}>Transparency</span>, <span style={{ color: '#1a1a1a' }}>Control</span>, and <span style={{ color: '#1a1a1a' }}>Functionality</span>.
            </p>
          </div>

          <div style={{ width: '48px', height: '48px', marginTop: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1.5px solid #EFEFEF', borderRadius: '12px', boxSizing: 'border-box', backgroundColor: '#FFFFFF' }}>
            <img src={iconEye} alt="" style={{ display: 'block' }} />
          </div>
          <h3 className="moving-out-title" style={{ color: '#000', margin: '10px 0 0', fontSize: '18px' }}>Transparency</h3>
          <p className="new-hero-body" style={{ margin: '8px 0 0', color: '#8C8C8C', lineHeight: 1.7, fontSize: '17px' }}>The context needed to be obvious. When studies are attached, a <span style={{ color: '#1a1a1a' }}>banner connects to the input</span> showing the Insights Library and <span style={{ color: '#1a1a1a' }}>how many studies are in scope</span>. Without studies, the banner disappears, so clients can tell at a glance whether an answer comes from <span style={{ color: '#1a1a1a' }}>their own research</span> or from the agent alone.</p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '20px' }}>
            {[chatboxWithStudies, chatboxWithoutStudies].map((src, i) => (
              <div key={i} style={{ backgroundColor: '#FFFFFF', overflow: 'hidden' }}>
                <img src={src} alt="" style={{ width: '100%', height: 'auto', display: 'block' }} />
              </div>
            ))}
          </div>

          <p className="new-hero-body" style={{ margin: '12px 0 0', fontSize: '15px', lineHeight: 1.6, color: '#8C8C8C' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', height: '24px', boxSizing: 'border-box', backgroundColor: '#EFEFEF', color: '#6B6B6B', borderRadius: '4px', padding: '2px 8px 0', marginRight: '10px', fontStyle: 'normal', fontWeight: 300, lineHeight: 1, verticalAlign: 'middle' }}>Fig. 8</span>
            <span style={{ fontStyle: 'normal', fontWeight: 300 }}>With studies attached, the banner and placeholder show exactly what the agent is searching. Without them, the chatbox stays open-ended.</span>
          </p>

          <p className="new-hero-body" style={{ margin: '40px 0 0', color: '#8C8C8C', lineHeight: 1.7, fontSize: '17px' }}>Another factor was <span style={{ color: '#1a1a1a' }}>how users saw the messages they sent</span> to the agent, and whether the <span style={{ color: '#1a1a1a' }}>context was retained</span> about if a message was sent with studies.</p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '20px' }}>
            {[messageWithStudies, messageWithoutStudies].map((src, i) => (
              <div key={i} style={{ backgroundColor: '#FFFFFF', overflow: 'hidden' }}>
                <img src={src} alt="" style={{ width: '100%', height: 'auto', display: 'block' }} />
              </div>
            ))}
          </div>

          <p className="new-hero-body" style={{ margin: '12px 0 0', fontSize: '15px', lineHeight: 1.6, color: '#8C8C8C' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', height: '24px', boxSizing: 'border-box', backgroundColor: '#EFEFEF', color: '#6B6B6B', borderRadius: '4px', padding: '2px 8px 0', marginRight: '10px', fontStyle: 'normal', fontWeight: 300, lineHeight: 1, verticalAlign: 'middle' }}>Fig. 9</span>
            <span style={{ fontStyle: 'normal', fontWeight: 300 }}>Messages sent with studies needed visual cues that set them apart from a regular message, so the Insights Library context stays visible after the question is sent.</span>
          </p>

          <p className="new-hero-body" style={{ margin: '40px 0 0', color: '#8C8C8C', lineHeight: 1.7, fontSize: '17px' }}>The context a user provides also changes <span style={{ color: '#1a1a1a' }}>how the agent reasons</span> about their query. With studies attached, it can start reading right away. Without them, the agent has to go through <span style={{ color: '#1a1a1a' }}>an extra set of steps</span> to <span style={{ color: '#1a1a1a' }}>search and filter for studies</span> that are relevant to the prompt before it can analyze anything.</p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '20px' }}>
            {[outputWithStudies, outputWithoutStudies].map((src, i) => (
              <img key={i} src={src} alt="" style={{ width: '100%', height: 'auto', display: 'block' }} />
            ))}
          </div>

          <p className="new-hero-body" style={{ margin: '12px 0 0', fontSize: '15px', lineHeight: 1.6, color: '#8C8C8C' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', height: '24px', boxSizing: 'border-box', backgroundColor: '#EFEFEF', color: '#6B6B6B', borderRadius: '4px', padding: '2px 8px 0', marginRight: '10px', fontStyle: 'normal', fontWeight: 300, lineHeight: 1, verticalAlign: 'middle' }}>Fig. 10</span>
            <span style={{ fontStyle: 'normal', fontWeight: 300 }}>Without studies, the agent has to search and filter for relevant studies before it can read anything. With studies attached, it starts reading right away.</span>
          </p>

          <h3 className="moving-out-title" style={{ color: '#000', margin: '40px 0 0', fontSize: '18px' }}>Capturing context with a playful folder</h3>
          <p className="new-hero-body" style={{ margin: '10px 0 0', lineHeight: 1.7, color: '#8C8C8C', fontSize: '17px' }}>
            To make <span style={{ color: '#1a1a1a' }}>context capture</span> more transparent, I turned the Insights Library into a <span style={{ color: '#1a1a1a' }}>folder graphic</span> that users can open, fill with studies, and carry into the chat. It was one of my favorite explorations, because it makes adding context feel tangible and a little fun.
          </p>

          <VideoPlayer
            src="/il-folder-cta.mp4"
            containerStyle={{ width: '100%', marginTop: '20px', aspectRatio: '2950 / 1440', overflow: 'hidden', border: '1px solid #E5E5E5', boxSizing: 'border-box' }}
            videoStyle={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transform: 'scale(1.006)' }}
          />

          <p className="new-hero-body" style={{ margin: '12px 0 0', fontSize: '15px', lineHeight: 1.6, color: '#8C8C8C' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', height: '24px', boxSizing: 'border-box', backgroundColor: '#EFEFEF', color: '#6B6B6B', borderRadius: '4px', padding: '2px 8px 0', marginRight: '10px', fontStyle: 'normal', fontWeight: 300, lineHeight: 1, verticalAlign: 'middle' }}>Fig. 11</span>
            <span style={{ fontStyle: 'normal', fontWeight: 300 }}>One of my first explorations of a more playful CTA and landing for users, adding a bit of my own playful touch into the product.</span>
          </p>

          <div style={{ width: '48px', height: '48px', marginTop: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1.5px solid #EFEFEF', borderRadius: '12px', boxSizing: 'border-box', backgroundColor: '#FFFFFF' }}>
            <img src={iconSliders} alt="" style={{ display: 'block' }} />
          </div>
          <h3 className="moving-out-title" style={{ color: '#000', margin: '10px 0 0', fontSize: '18px' }}>Control</h3>
          <p className="new-hero-body" style={{ margin: '8px 0 0', color: '#8C8C8C', lineHeight: 1.7, fontSize: '17px' }}>We also had to design around <span style={{ color: '#1a1a1a' }}>what the agent has access to</span> in special cases, so users stayed in control of its reach. That meant building a <span style={{ color: '#1a1a1a' }}>human in the loop</span> moment into the agent's thinking, where it stops and asks before going further.</p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: '16px', marginTop: '20px' }}>
            <img src={control1} alt="" style={{ gridColumn: 1, gridRow: 1, width: '100%', height: 'auto', display: 'block' }} />
            <div style={{ gridColumn: 2, gridRow: 1, alignSelf: 'end', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <h3 className="moving-out-title" style={{ color: '#000', margin: 0, fontSize: '18px' }}>Access Card</h3>
              <p className="new-hero-body" style={{ margin: 0, color: '#8C8C8C', lineHeight: 1.7, fontSize: '17px' }}>When the agent doesn't have enough context, the Access Card lets the <span style={{ color: '#1a1a1a' }}>user decide</span> whether it can search the Insights Library.</p>
            </div>
            <p className="new-hero-body" style={{ gridColumn: 1, gridRow: 2, margin: '12px 0 0', fontSize: '15px', lineHeight: 1.6, color: '#8C8C8C' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', height: '24px', boxSizing: 'border-box', backgroundColor: '#EFEFEF', color: '#6B6B6B', borderRadius: '4px', padding: '2px 8px 0', marginRight: '10px', fontStyle: 'normal', fontWeight: 300, lineHeight: 1, verticalAlign: 'middle' }}>Fig. 12</span>
              <span style={{ fontStyle: 'normal', fontWeight: 300 }}>When the attached studies don't have anything relevant, the agent stops and asks before searching the full Insights Library.</span>
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: '16px', marginTop: '40px' }}>
            <VideoPlayer
              src="/il-plan-mode.mp4"
              startTime={2}
              hideControls
              containerStyle={{ gridColumn: 1, gridRow: 1, width: '100%', aspectRatio: '1522 / 1080', overflow: 'hidden' }}
              videoStyle={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
            <div style={{ gridColumn: 2, gridRow: 1, alignSelf: 'end', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <h3 className="moving-out-title" style={{ color: '#000', margin: 0, fontSize: '18px' }}>Plan Mode</h3>
              <p className="new-hero-body" style={{ margin: 0, color: '#8C8C8C', lineHeight: 1.7, fontSize: '17px' }}>Plan mode gives users <span style={{ color: '#1a1a1a' }}>more control</span> over how the agent plans out its tasks.</p>
            </div>
            <p className="new-hero-body" style={{ gridColumn: 1, gridRow: 2, margin: '12px 0 0', fontSize: '15px', lineHeight: 1.6, color: '#8C8C8C' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', height: '24px', boxSizing: 'border-box', backgroundColor: '#EFEFEF', color: '#6B6B6B', borderRadius: '4px', padding: '2px 8px 0', marginRight: '10px', fontStyle: 'normal', fontWeight: 300, lineHeight: 1, verticalAlign: 'middle' }}>Fig. 13</span>
              <span style={{ fontStyle: 'normal', fontWeight: 300 }}>The agent lays out its steps first, so users can review the approach before anything runs.</span>
            </p>
          </div>

          <div style={{ width: '48px', height: '48px', marginTop: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1.5px solid #EFEFEF', borderRadius: '12px', boxSizing: 'border-box', backgroundColor: '#FFFFFF' }}>
            <img src={iconHammer} alt="" style={{ display: 'block' }} />
          </div>
          <h3 className="moving-out-title" style={{ color: '#000', margin: '10px 0 0', fontSize: '18px' }}>Functionality</h3>
          <p className="new-hero-body" style={{ margin: '10px 0 0', lineHeight: 1.7, color: '#8C8C8C', fontSize: '17px' }}>
            Beyond answering questions, the agent needed to <span style={{ color: '#1a1a1a' }}>do useful work</span> with what it found, so the answers could turn into something users can act on.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: '16px', marginTop: '20px' }}>
            <img src={artifactsFrame} alt="" style={{ gridColumn: 1, gridRow: 1, width: '100%', height: 'auto', display: 'block' }} />
            <div style={{ gridColumn: 2, gridRow: 1, alignSelf: 'end', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <h3 className="moving-out-title" style={{ color: '#000', margin: 0, fontSize: '18px' }}>Artifacts</h3>
              <p className="new-hero-body" style={{ margin: 0, color: '#8C8C8C', lineHeight: 1.7, fontSize: '17px' }}>I did some early explorations of <span style={{ color: '#1a1a1a' }}>how artifacts should appear</span> when users work with the agent.</p>
            </div>
            <p className="new-hero-body" style={{ gridColumn: 1, gridRow: 2, margin: '12px 0 0', fontSize: '15px', lineHeight: 1.6, color: '#8C8C8C' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', height: '24px', boxSizing: 'border-box', backgroundColor: '#EFEFEF', color: '#6B6B6B', borderRadius: '4px', padding: '2px 8px 0', marginRight: '10px', fontStyle: 'normal', fontWeight: 300, lineHeight: 1, verticalAlign: 'middle' }}>Fig. 14</span>
              <span style={{ fontStyle: 'normal', fontWeight: 300 }}>An early exploration of how an artifact appears alongside the agent's conversation.</span>
            </p>
          </div>

          <p className="new-hero-body" style={{ margin: '40px 0 0', lineHeight: 1.7, color: '#8C8C8C', fontSize: '17px' }}>
            I also designed around <span style={{ color: '#1a1a1a' }}>how the agent reasons about and modifies artifacts</span>, so every edit it makes is <span style={{ color: '#1a1a1a' }}>clearly communicated back to the user</span>.
          </p>

          <VideoPlayer
            src="/il-artifacts-output.mp4"
            containerStyle={{ width: '100%', marginTop: '20px', aspectRatio: '2946 / 1440', overflow: 'hidden', border: '1px solid #E5E5E5', boxSizing: 'border-box' }}
            videoStyle={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transform: 'scale(1.006)' }}
          />

          <p className="new-hero-body" style={{ margin: '12px 0 0', fontSize: '15px', lineHeight: 1.6, color: '#8C8C8C' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', height: '24px', boxSizing: 'border-box', backgroundColor: '#EFEFEF', color: '#6B6B6B', borderRadius: '4px', padding: '2px 8px 0', marginRight: '10px', fontStyle: 'normal', fontWeight: 300, lineHeight: 1, verticalAlign: 'middle' }}>Fig. 15</span>
            <span style={{ fontStyle: 'normal', fontWeight: 300 }}>My exploration of how artifacts work, and how users can view the agent's thinking while it works on them.</span>
          </p>

          <VideoPlayer
            src="/il-graph-showcase.mp4"
            containerStyle={{ width: '100%', marginTop: '32px', aspectRatio: '2988 / 1440', overflow: 'hidden', border: '1px solid #E5E5E5', boxSizing: 'border-box' }}
            videoStyle={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transform: 'scale(1.006)' }}
          />

          <p className="new-hero-body" style={{ margin: '12px 0 0', fontSize: '15px', lineHeight: 1.6, color: '#8C8C8C' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', height: '24px', boxSizing: 'border-box', backgroundColor: '#EFEFEF', color: '#6B6B6B', borderRadius: '4px', padding: '2px 8px 0', marginRight: '10px', fontStyle: 'normal', fontWeight: 300, lineHeight: 1, verticalAlign: 'middle' }}>Fig. 16</span>
            <span style={{ fontStyle: 'normal', fontWeight: 300 }}>I also designed around letting the agent reference graphs and content from study reports and findings.</span>
          </p>

          <VideoPlayer
            src="/il-highlight-reels.mp4"
            containerStyle={{ width: '100%', marginTop: '32px', aspectRatio: '2964 / 1440', overflow: 'hidden', border: '1px solid #E5E5E5', boxSizing: 'border-box' }}
            videoStyle={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transform: 'scale(1.006)' }}
          />

          <p className="new-hero-body" style={{ margin: '12px 0 0', fontSize: '15px', lineHeight: 1.6, color: '#8C8C8C' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', height: '24px', boxSizing: 'border-box', backgroundColor: '#EFEFEF', color: '#6B6B6B', borderRadius: '4px', padding: '2px 8px 0', marginRight: '10px', fontStyle: 'normal', fontWeight: 300, lineHeight: 1, verticalAlign: 'middle' }}>Fig. 17</span>
            <span style={{ fontStyle: 'normal', fontWeight: 300 }}>For references to AI Qualitative Studies, the agent can pull direct quotes from what participants said during interviews.</span>
          </p>

          <div style={{ marginTop: '40px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <h2 className="moving-out-title" style={{ color: '#000', margin: 0, fontSize: '24px' }}>Adding finishing touches &amp; polishing the agent</h2>
            <p className="new-hero-body" style={{ margin: 0, lineHeight: 1.7, color: '#8C8C8C', fontSize: '17px' }}>
              I designed a conversational AI layer directly inside the Insights Library, letting clients ask questions in plain language and get back synthesized answers drawn from across the entire corpus, without having to open a single study.
            </p>
          </div>

          <h3 className="moving-out-title" style={{ color: '#000', margin: '40px 0 0', fontSize: '18px' }}>Follow-up questions</h3>
          <p className="new-hero-body" style={{ margin: '10px 0 0', lineHeight: 1.7, color: '#8C8C8C', fontSize: '17px' }}>
            Follow-ups were an idea I took away from reviewing <span style={{ color: '#1a1a1a' }}>Perplexity Computer's design</span>. It was something I had initially overlooked, and this design was partly inspired by it.
          </p>

          <VideoPlayer
            src="/il-follow-ups.mp4"
            containerStyle={{ width: '100%', marginTop: '20px', aspectRatio: '2964 / 1440', overflow: 'hidden', border: '1px solid #E5E5E5', boxSizing: 'border-box' }}
            videoStyle={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transform: 'scale(1.006)' }}
          />

          <p className="new-hero-body" style={{ margin: '12px 0 0', fontSize: '15px', lineHeight: 1.6, color: '#8C8C8C' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', height: '24px', boxSizing: 'border-box', backgroundColor: '#EFEFEF', color: '#6B6B6B', borderRadius: '4px', padding: '2px 8px 0', marginRight: '10px', fontStyle: 'normal', fontWeight: 300, lineHeight: 1, verticalAlign: 'middle' }}>Fig. 18</span>
            <span style={{ fontStyle: 'normal', fontWeight: 300 }}>After an answer, the agent suggests relevant follow-up questions so users can keep digging.</span>
          </p>

          <h3 className="moving-out-title" style={{ color: '#000', margin: '40px 0 0', fontSize: '18px' }}>Queued messages</h3>
          <p className="new-hero-body" style={{ margin: '10px 0 0', lineHeight: 1.7, color: '#8C8C8C', fontSize: '17px' }}>
            Another edge case was when the agent was <span style={{ color: '#1a1a1a' }}>still analyzing a message</span> and the user sent a follow-up. It needed a <span style={{ color: '#1a1a1a' }}>different visual identity</span> so users could tell it was waiting its turn.
          </p>

          <VideoPlayer
            src="/il-queued-messages.mp4"
            containerStyle={{ width: '100%', marginTop: '20px', aspectRatio: '2964 / 1440', overflow: 'hidden', border: '1px solid #E5E5E5', boxSizing: 'border-box' }}
            videoStyle={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transform: 'scale(1.006)' }}
          />

          <p className="new-hero-body" style={{ margin: '12px 0 0', fontSize: '15px', lineHeight: 1.6, color: '#8C8C8C' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', height: '24px', boxSizing: 'border-box', backgroundColor: '#EFEFEF', color: '#6B6B6B', borderRadius: '4px', padding: '2px 8px 0', marginRight: '10px', fontStyle: 'normal', fontWeight: 300, lineHeight: 1, verticalAlign: 'middle' }}>Fig. 19</span>
            <span style={{ fontStyle: 'normal', fontWeight: 300 }}>A queued message looks different from a sent one while the agent finishes its current task.</span>
          </p>

          <div style={{ marginTop: '56px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <span style={{ fontFamily: "'TWK Lausanne', 'ABC Diatype', 'Inter', sans-serif", fontSize: '17px', fontWeight: 300, color: '#8C8C8C' }}>Shipping Designs</span>
            <h2 className="moving-out-title" style={{ color: '#000', margin: 0, fontSize: '24px' }}>Migrating my explorations into the platform</h2>
            <p className="new-hero-body" style={{ margin: 0, lineHeight: 1.7, color: '#8C8C8C', fontSize: '17px' }}>
              The final concept for Ask Pogo within the Insights Library became the foundation for how we <span style={{ color: '#1a1a1a' }}>migrated it into a feature used across the entire product</span>.
            </p>
          </div>

          <VideoPlayer
            src="/il-searching-studies.mp4"
            containerStyle={{ width: '100%', marginTop: '20px', aspectRatio: '2796 / 1440', overflow: 'hidden' }}
            videoStyle={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
          <p className="new-hero-body" style={{ margin: '12px 0 0', fontSize: '15px', lineHeight: 1.6, color: '#8C8C8C' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', height: '24px', boxSizing: 'border-box', backgroundColor: '#EFEFEF', color: '#6B6B6B', borderRadius: '4px', padding: '2px 8px 0', marginRight: '10px', fontStyle: 'normal', fontWeight: 300, lineHeight: 1, verticalAlign: 'middle' }}>Fig. 20</span>
            <span style={{ fontStyle: 'normal', fontWeight: 300 }}>Sifting through studies and opening one to preview the contents of the study.</span>
          </p>

          <VideoPlayer
            src="/il-final-flow-ai-chat.mp4"
            containerStyle={{ width: '100%', marginTop: '32px', aspectRatio: '2816 / 1440', overflow: 'hidden' }}
            videoStyle={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
          <p className="new-hero-body" style={{ margin: '12px 0 0', fontSize: '15px', lineHeight: 1.6, color: '#8C8C8C' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', height: '24px', boxSizing: 'border-box', backgroundColor: '#EFEFEF', color: '#6B6B6B', borderRadius: '4px', padding: '2px 8px 0', marginRight: '10px', fontStyle: 'normal', fontWeight: 300, lineHeight: 1, verticalAlign: 'middle' }}>Fig. 21</span>
            <span style={{ fontStyle: 'normal', fontWeight: 300 }}>The final shipped flow for the “Ask Pogo” Research Agent within the Insights Library.</span>
          </p>

          <div id="conclusion" style={{ marginTop: '56px' }}>
            <h2 className="moving-out-title" style={{ color: '#000', margin: 0, fontSize: '24px' }}>Conclusion</h2>
            <p className="new-hero-body" style={{ margin: '10px 0 0', lineHeight: 1.7, color: '#8C8C8C', fontSize: '17px' }}>
              I led the design of Insights Library on my own, and while being early in my career meant leaning on my design manager and team through the harder challenges, I was happy to ship it and have my work featured on X.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: '24px', marginTop: '20px', alignItems: 'start' }}>
              <LaunchPost />
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', paddingTop: '10px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div style={{ width: '48px', height: '48px', marginBottom: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1.5px solid #EFEFEF', borderRadius: '12px', boxSizing: 'border-box', backgroundColor: '#FFFFFF' }}>
                    <img src={iconLab} alt="" style={{ display: 'block' }} />
                  </div>
                  <h3 className="moving-out-title" style={{ color: '#000', margin: 0, fontSize: '18px' }}>Design with research in mind</h3>
                  <p className="new-hero-body" style={{ margin: 0, lineHeight: 1.7, color: '#8C8C8C', fontSize: '17px' }}>Many early iterations were validated by patterns that already worked in other products, which helped me justify decisions early on.</p>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div style={{ width: '48px', height: '48px', marginBottom: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1.5px solid #EFEFEF', borderRadius: '12px', boxSizing: 'border-box', backgroundColor: '#FFFFFF' }}>
                    <img src={iconPencilSparkle} alt="" style={{ display: 'block' }} />
                  </div>
                  <h3 className="moving-out-title" style={{ color: '#000', margin: 0, fontSize: '18px' }}>Own what you work on</h3>
                  <p className="new-hero-body" style={{ margin: 0, lineHeight: 1.7, color: '#8C8C8C', fontSize: '17px' }}>Insights Library was one of 7 projects from my Pogo internship. Owning it from start to finish let me watch it grow into a product used by hundreds of enterprises.</p>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div style={{ width: '48px', height: '48px', marginBottom: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1.5px solid #EFEFEF', borderRadius: '12px', boxSizing: 'border-box', backgroundColor: '#FFFFFF' }}>
                    <img src={iconCode} alt="" style={{ display: 'block' }} />
                  </div>
                  <h3 className="moving-out-title" style={{ color: '#000', margin: 0, fontSize: '18px' }}>Know when to design in code</h3>
                  <p className="new-hero-body" style={{ margin: 0, lineHeight: 1.7, color: '#8C8C8C', fontSize: '17px' }}>Sometimes code saves a lot of time. I could change things quickly and convey interactions far more clearly.</p>
                </div>
              </div>
            </div>
          </div>

          <p className="new-hero-body" style={{ marginTop: '56px', color: '#8C8C8C', lineHeight: 1.7, fontSize: '17px', textAlign: 'center', maxWidth: '480px', margin: '56px auto 0' }}>
            Thank you for making it this far! Reach out to me at <a href="mailto:nitishgannu@gmail.com" style={{ color: '#555555', fontWeight: 400, textDecoration: 'none' }}>nitishgannu@gmail.com</a> if you want to learn more.
          </p>

          <div style={{ height: '160px' }} />

        </div>
      </div>
    </div>
  );
}
