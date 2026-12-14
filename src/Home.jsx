// Home.jsx
import './App.css';
import '@fontsource/geist-mono/300.css';
import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import TopoMap from './TopoMap';
import ChatGPTFullCaseStudy from './ChatGPTFullCaseStudy';
import InsightsLibrary from './InsightsLibrary';
import { createPortal } from 'react-dom';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import craftWalkthrough from './assets/craft-walkthrough.mp4';
import WalletCard from './WalletCard';
import WalletFanOpen from './WalletFanOpen';
import notionFace from './assets/notion-nitu.png';
import goldenGateBridgeMedia from './assets/golden-gate-bridge-6.png';
import clawdLogo from './assets/clawd-logo.png';
import crossIcon from './assets/CrossMedium.png';
import arrowUpRightIcon from './assets/ArrowUpRight.png';
import copyIconAsset from './assets/copy.png';
import emojiMail from './assets/emoji-mail.png';
import emojiFolder from './assets/emoji-folder.png';
import emojiPaper from './assets/emoji-paper.png';
import chatgptThumbnail from './assets/chatgpt-bookmark-1.png';
import insightsThumbnail from './assets/insights-library-thumbnail.png';
import branchingThumbnail from './assets/branching-thumbnail.png';
import librarianThumbnail from './assets/librarian-thumbnail.png';
import chatgptLogo from './articles/chatgpt-logo.png';
import chatgptAnimation from './assets/chatgpt-final-padded.mp4';
import chatgptDetail1 from './assets/chatgpt-detail-1.mp4';
import chatgptDetail2 from './assets/chatgpt-detail-2.mp4';
import dotsPattern from './assets/chatgpt-dots-pattern.png';
import pogoLogo from './assets/pogo-logo.png';
import ciscoLogo from './assets/cisco-logo.png';
import ciscoLogoBlue from './assets/cisco-logo-blue.png';
import ciscoRouter from './assets/cisco-router.mp4';
import pogoLogoNew from './assets/pogo-logo-new.png';
import ilThumbnail from './assets/insights-2-thumbnail.png';
import surveyBranchingThumbnail from './assets/survey-branching-thumbnail.png';
import firstMockup from './assets/first-mockup-il.png';
import comprehensiveSearch from './assets/comprehensive-search-il.png';
import aiChat from './assets/ai-chat-il.png';
import addStudyAnimation from './assets/add-study-animation.webm';
import insightsLibraryAnimation from './assets/insights-library-animation.mp4';
import insightsLibraryCover from './assets/insights-library-cover.png';
import openaiProjectPreview from './assets/openai-project-preview.png';
import logoDotsLight from './assets/logo-dots.svg';
import logoDots from './assets/logo-dots-pt-2.svg';
import ringsPurple from './assets/pogo-craft-design-1.svg';
import ringsLight from './assets/pogo-craft-design-1-pt-2.svg';
import pogoSet1 from './assets/pogo-set-1.svg';
import pogoSet2 from './assets/pogo-set-2.svg';
import pogoSet3 from './assets/pogo-set-3.svg';
import pogoSet4 from './assets/pogo-set-4.svg';
import pogoSet5 from './assets/pogo-set-5.svg';
import pogoSet6 from './assets/pogo-set-6.svg';
import pogoLong1 from './assets/pogo-long-1.svg';
import pogoLong2 from './assets/pogo-long-2.svg';
import pogoLong3 from './assets/pogo-long-3.svg';
import pogoLong4 from './assets/pogo-long-4.svg';
import pogoLong5 from './assets/pogo-long-5.svg';
import pogoLong6 from './assets/pogo-long-6.svg';
import square1 from './assets/square-1-1.svg';
import square2 from './assets/square-1-2.svg';
import square3 from './assets/square-1-3.svg';
import square4 from './assets/square-1-4.svg';
import square5 from './assets/square-1-5.svg';
import square2a from './assets/square-2-1.svg';
import square2b from './assets/square-2-2.svg';
import square2c from './assets/square-2-3.svg';
import square2d from './assets/square-2-4.svg';
import iconPlayground from './assets/icon-playground.svg';
import hike1 from './assets/hike-1.jpg';
import hike2 from './assets/hike-2.jpg';
import iconMoon from './assets/icon-moon.svg';
import iconSunhigh from './assets/icon-sunhigh.svg';
import sciencey1 from './assets/sciencey-1.svg';
import sciencey2 from './assets/sciencey-2.svg';
import journeyVideo from './assets/journey-video.webm';
import monadicVideo from './assets/monadic-video.webm';
import screenerVideo from './assets/screener-video.webm';
import folderBack from './assets/folder-back.png';
import folderFront from './assets/folder-front.png';
import folderPhoto1 from './assets/folder-photo-1.png';
import folderPhoto2 from './assets/folder-photo-2.png';
import folderPhoto3 from './assets/folder-photo-3.png';
import folderPhoto4 from './assets/folder-photo-4.png';
import folderPhoto5 from './assets/folder-photo-5.png';
import iconSparkles from './assets/icon-sparkles.png';
import iconSocial from './assets/icon-social.png';
import iconLab from './assets/icon-lab.png';
import pillIconCornell from './assets/arrow-triangle-top.png';
import pillIconCisco from './assets/form-square.png';
import pillIconPogo from './assets/form-circle.png';
import hoverImgPogo from './assets/pogo-office.jpeg';
import hoverImgCisco from './assets/cisco-13.jpeg';
import craftBg from './assets/craft-bg.avif';
import airportIphoneMov from './assets/airport-iphone.mov';
import airportIphoneWebm from './assets/airport-iphone.webm';
import pencilSparkleIcon from './assets/pencil-sparkle-figma.svg';
import copyFigmaIcon from './assets/copy-figma.svg';
import arrowUpRightFigmaIcon from './assets/arrow-upright-figma.svg';
import warpedGridBg from './assets/warped-grid-transparent-2.png';
import { ParticlesBackground } from './ParticlesBackground';
import { Carousel } from './Carousel';


const POGO_VIDEOS = [journeyVideo, monadicVideo, screenerVideo];

function VideoCarousel() {
  const [idx, setIdx] = useState(0);
  const [visible, setVisible] = useState(true);
  const videoRef = useRef(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.src = POGO_VIDEOS[0];
    v.load();
    v.play().catch(() => {});
  }, []);

  const handleEnded = () => {
    setVisible(false);
    setTimeout(() => {
      setIdx(i => {
        const next = (i + 1) % POGO_VIDEOS.length;
        const v = videoRef.current;
        if (v) {
          v.src = POGO_VIDEOS[next];
          v.load();
          v.play().catch(() => {});
        }
        return next;
      });
      setVisible(true);
    }, 500);
  };

  return (
    <video
      ref={videoRef}
      muted
      playsInline
      onEnded={handleEnded}
      style={{
        maxWidth: '88%',
        maxHeight: '88%',
        objectFit: 'contain',
        borderTopLeftRadius: '23.5px',
        borderTopRightRadius: '23.5px',
        borderBottomLeftRadius: '25px',
        borderBottomRightRadius: '25px',
        opacity: visible ? 1 : 0,
        transition: 'opacity 0.5s ease',
        pointerEvents: 'none',
        display: 'block',
      }}
    />
  );
}

const IsometricGrid = () => {
  const [hovered, setHovered] = useState(false);

  const mkFill = (Lx, Ly) =>
    `M${Lx},${Ly} L${Lx+24},${Ly-14} L${Lx+48},${Ly} L${Lx+48},${Ly+28} L${Lx+24},${Ly+42} L${Lx},${Ly+28} Z`;
  const mkOutline = (Lx, Ly) =>
    `M${Lx},${Ly} L${Lx+24},${Ly-14} L${Lx+48},${Ly} L${Lx+48},${Ly+28} L${Lx+24},${Ly+42} L${Lx},${Ly+28} Z`;
  const mkEdges = (Lx, Ly) =>
    `M${Lx},${Ly} L${Lx+24},${Ly+14} M${Lx+48},${Ly} L${Lx+24},${Ly+14} M${Lx+24},${Ly+14} L${Lx+24},${Ly+42}`;

  // Painter's order back→front (smallest assembled Ly first)
  const assembledPos = [
    { Lx: 176, Ly: 91  },
    { Lx: 152, Ly: 105 },
    { Lx: 200, Ly: 105 },
    { Lx: 176, Ly: 119 },
    { Lx: 176, Ly: 119 },
    { Lx: 152, Ly: 133 },
    { Lx: 200, Ly: 133 },
    { Lx: 176, Ly: 147 },
  ];

  const spreadPos = [
    { Lx: 192, Ly: 28  },
    { Lx: 288, Ly: 168 },
    { Lx: 192, Ly: 196 },
    { Lx: 96,  Ly: 196 },
    { Lx: 240, Ly: 56  },
    { Lx: 72,  Ly: 98  },
    { Lx: 288, Ly: 56  },
    { Lx: 48,  Ly: 168 },
  ];


  return (
    <div className="hero-isometric-wrap">
      <div className="hero-folder-grid-clip">
        <div className="hero-folder-grid" />
      </div>
      <div
        className="hero-isometric-hover-zone"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      />
      <svg
        className="hero-cubes-svg"
        viewBox="0 0 400 267"
        preserveAspectRatio="xMidYMid meet"
        xmlns="http://www.w3.org/2000/svg"
      >
        {assembledPos.map((aPos, i) => {
          const sPos = spreadPos[i];
          const dx = hovered ? aPos.Lx - sPos.Lx : 0;
          const dy = hovered ? aPos.Ly - sPos.Ly : 0;
          return (
            <g
              key={i}
              style={{
                transform: `translate(${dx}px, ${dy}px)`,
                transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <path d={mkFill(sPos.Lx, sPos.Ly)} fill="white" stroke="none" />
              <path d={mkOutline(sPos.Lx, sPos.Ly)} fill="none" stroke="#e0e0e0" strokeWidth="0.7" />
              <path d={mkEdges(sPos.Lx, sPos.Ly)} fill="none" stroke="#e0e0e0" strokeWidth="0.7" />
            </g>
          );
        })}
      </svg>
    </div>
  );
};

const HeroDots = () => {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const dotsRef = useRef([]);
  const animRef = useRef(null);

  const cols = 22;
  const rows = 5;
  const spacing = 18;
  const cssW = cols * spacing;
  const cssH = rows * spacing;

  useEffect(() => {
    const canvas = canvasRef.current;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = cssW * dpr;
    canvas.height = cssH * dpr;
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);

    dotsRef.current = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const ox = c * spacing + spacing / 2;
        const oy = r * spacing + spacing / 2;
        dotsRef.current.push({ ox, oy, x: ox, y: oy });
      }
    }

    const animate = () => {
      const mouse = mouseRef.current;
      const radius = 65;
      const strength = 28;

      ctx.clearRect(0, 0, cssW, cssH);

      const colorRadius = 90;

      dotsRef.current.forEach((dot) => {
        const dx = dot.x - mouse.x;
        const dy = dot.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        let tx = dot.ox;
        let ty = dot.oy;
        if (dist < radius && dist > 0) {
          const force = (1 - dist / radius) * strength;
          tx = dot.ox + (dx / dist) * force;
          ty = dot.oy + (dy / dist) * force;
        }

        dot.x += (tx - dot.x) * 0.13;
        dot.y += (ty - dot.y) * 0.13;

        const colorAmount = dist < colorRadius ? Math.max(0, 1 - dist / colorRadius) : 0;
        const hue = (dot.ox / cssW) * 300; // 0–300 gives red→violet spectrum
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, 1.5, 0, Math.PI * 2);
        if (colorAmount > 0.01) {
          ctx.fillStyle = `hsla(${hue}, 60%, 65%, ${0.3 + colorAmount * 0.5})`;
        } else {
          ctx.fillStyle = 'rgba(187, 187, 187, 1)';
        }
        ctx.fill();
      });

      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animRef.current);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ display: 'block', marginTop: '28px', width: cssW + 'px', height: cssH + 'px' }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
      }}
      onMouseLeave={() => { mouseRef.current = { x: -9999, y: -9999 }; }}
    />
  );
};

/* Pill badge for inline company/org links */
const Pill = ({ href, to, label, icon, pillIcon }) => {
  const navigate = useNavigate();
  const iconEl = pillIcon
    ? <img src={pillIcon} alt="" style={{ width: '14px', height: '14px', objectFit: 'contain', display: 'block', opacity: 0.5 }} />
    : <span className="hero-pill-arrow">↗</span>;
  if (to) {
    return (
      <span className="hero-pill" style={{ cursor: 'pointer' }} onClick={() => navigate(to)}>
        <span className="hero-pill-icon-container">{iconEl}</span>
        <span className="hero-pill-label">{label}</span>
      </span>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="hero-pill">
      <span className="hero-pill-icon-container">{iconEl}</span>
      <span className="hero-pill-label">{label}</span>
    </a>
  );
};

const CornellIcon = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="#555555" aria-hidden="true">
    <path d="M12 0c-.3 0-.5.2-.6.48L9.67 6.1 3.6 6.55c-.3.02-.54.23-.6.52-.07.29.06.6.31.77l4.7 3.53-1.53 5.8c-.08.3.04.62.3.8.26.18.6.18.86.01L12 14.8l4.36 3.18c.13.09.28.14.43.14.15 0 .3-.05.43-.13.26-.18.38-.5.3-.8l-1.53-5.8 4.7-3.53c.25-.17.38-.48.31-.77a.66.66 0 0 0-.6-.52l-6.07-.45L12.6.48A.64.64 0 0 0 12 0z"/>
  </svg>
);

const CiscoIcon = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="#555555" aria-hidden="true">
    <path d="M13.5 2l-4 8h3.5l-4 12 9-11h-4z"/>
  </svg>
);

const PogoIcon = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="#555555" aria-hidden="true">
    <path d="M12 2l2.83 8.72H23l-7.41 5.38 2.83 8.72L12 19.44l-6.42 5.38 2.83-8.72L2 10.72h8.17z"/>
  </svg>
);

const CopyIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="9" y="9" width="13" height="13" rx="2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const CheckIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M20 6L9 17l-5-5" stroke="#BF5656" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const LinkIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const STATUS_PHRASES = [
  'currently designing in new york',
  'currently sipping on matcha',
  'currently decorating my laptop with stickers',
  'currently listening to don toliver',
  'currently playing animal crossing new horizons',
  'currently jamming to lofi',
  'currently watching masterchef canada',
];

function NYTime() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const update = () => setTime(new Date().toLocaleTimeString('en-US', { timeZone: 'America/New_York', hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);
  return <span>{time}</span>;
}

function HeroGrid() {
  // True isometric: 30° edge angles, rhombus cell = s*√3 wide × s tall
  const s = 52;
  const W = +(s * Math.sqrt(3)).toFixed(3); // ≈ 90.07
  const H = s;
  return (
    <div style={{
      width: '100%',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 0 }} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="isogrid" width={W} height={H} patternUnits="userSpaceOnUse">
            <line x1="0" y1={H} x2={W} y2="0" stroke="rgba(0,0,0,0.10)" strokeWidth="0.5" />
            <line x1="0" y1="0" x2={W} y2={H} stroke="rgba(0,0,0,0.10)" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#isogrid)" />
      </svg>
      <img
        src={goldenGateBridgeMedia}
        alt=""
        style={{ position: 'relative', zIndex: 1, width: '110%', display: 'block', marginLeft: '-8%', marginTop: '-120px', pointerEvents: 'none', objectFit: 'cover', objectPosition: 'bottom' }}
      />
    </div>
  );
}

function HomeContactCard({ onClose, navBottom, buttonRight }) {
  const [copied, setCopied] = useState(false);
  const [dropped, setDropped] = useState(false);
  const [closing, setClosing] = useState(false);

  const dismiss = useCallback(() => {
    if (closing) return;
    setClosing(true);
    setTimeout(onClose, 220);
  }, [closing, onClose]);

  useEffect(() => { requestAnimationFrame(() => setDropped(true)); }, []);

  useEffect(() => {
    const onScroll = () => dismiss();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [dismiss]);

  const handleCopy = () => {
    navigator.clipboard.writeText('ng545@cornell.edu').then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const right = buttonRight != null ? `${window.innerWidth - buttonRight}px` : '26px';

  return (
    <>
      <style>{`
        @keyframes home-contact-card-expand {
          0%   { opacity: 0; transform: scaleX(0.9) scaleY(0.4) translateY(-8px); }
          55%  { opacity: 1; transform: scaleX(1.01) scaleY(1.03) translateY(2px); }
          80%  { transform: scaleX(0.995) scaleY(0.99) translateY(-1px); }
          100% { opacity: 1; transform: scaleX(1) scaleY(1) translateY(0); }
        }
      `}</style>
      <div onClick={(e) => { if (e.target === e.currentTarget) dismiss(); }} style={{
        position: 'fixed', top: navBottom, left: 0, right: 0, bottom: 0, zIndex: 10000,
        backdropFilter: dropped && !closing ? 'blur(6px)' : 'blur(0px)',
        WebkitBackdropFilter: dropped && !closing ? 'blur(6px)' : 'blur(0px)',
        backgroundColor: dropped && !closing ? 'rgba(255,255,255,0.25)' : 'rgba(255,255,255,0)',
        transition: closing
          ? 'backdrop-filter 0.2s ease, -webkit-backdrop-filter 0.2s ease, background-color 0.2s ease'
          : 'backdrop-filter 0.4s ease, -webkit-backdrop-filter 0.4s ease, background-color 0.4s ease',
      }} />
      <div style={{
        position: 'fixed', right, top: navBottom + 8, zIndex: 10001,
        width: 'min(340px, 88vw)',
        background: '#ffffff', border: '1.2px solid #EBEBEB',
        borderRadius: 'min(20px, 4vw)', overflow: 'hidden',
        transformOrigin: 'top right',
        animation: !closing && dropped ? 'home-contact-card-expand 0.4s cubic-bezier(0.22, 1, 0.36, 1) forwards' : 'none',
        ...(closing ? { opacity: 0, transition: 'opacity 0.2s ease' } : {}),
        padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px',
      }}>
        <div onClick={handleCopy} style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
          {copied
            ? <svg width="19" height="19" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}><path d="M20 6L9 17l-5-5" stroke="#A7A7A7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            : <img src={copyIconAsset} alt="" style={{ width: '19px', height: '19px', opacity: 0.7, flexShrink: 0 }} />
          }
          <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: '16px', fontWeight: 300, color: '#A7A7A7', whiteSpace: 'nowrap' }}>NG545@CORNELL.EDU</span>
        </div>
        <a href="https://www.linkedin.com/in/nitishgannu/" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', cursor: 'pointer' }}>
          <img src={arrowUpRightIcon} alt="" style={{ width: '19px', height: '19px', opacity: 0.7, flexShrink: 0 }} />
          <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: '16px', fontWeight: 300, color: '#A7A7A7', whiteSpace: 'nowrap' }}>LINKEDIN.COM/IN/TISSUE</span>
        </a>
        <a href="https://x.com/nitishgannu" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', cursor: 'pointer' }}>
          <img src={arrowUpRightIcon} alt="" style={{ width: '19px', height: '19px', opacity: 0.7, flexShrink: 0 }} />
          <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: '16px', fontWeight: 300, color: '#A7A7A7', whiteSpace: 'nowrap' }}>X.COM/NITISHGANNU</span>
        </a>
      </div>
    </>
  );
}

function AboutPhoto({ src, alt, onMouseEnter, onMouseLeave, onMouseMove, onClick, hideCursor }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={(e) => { setHovered(true); onMouseEnter?.(e); }}
      onMouseLeave={(e) => { setHovered(false); onMouseLeave?.(e); }}
      onMouseMove={onMouseMove}
      onClick={onClick}
      style={{
        width: '60vh', aspectRatio: '1 / 1', borderRadius: '0px', overflow: 'hidden', flexShrink: 0,
        cursor: hideCursor ? 'none' : undefined,
      }}
    >
      <img
        src={src}
        alt={alt}
        style={{
          width: '100%', height: '100%', objectFit: 'cover', display: 'block',
          filter: hovered ? 'grayscale(0%)' : 'grayscale(100%)',
          transition: 'filter 0.08s ease',
          pointerEvents: 'none',
        }}
      />
    </div>
  );
}

function DrawerHandle({ onClose, setHoverCard }) {
  const [hovered, setHovered] = useState(false);
  const dragStart = useRef(null);

  return (
    <div
      style={{ position: 'sticky', top: 0, zIndex: 2, display: 'flex', justifyContent: 'center', padding: '14px 0 8px', cursor: 'grab', background: '#fff', borderRadius: '36px 36px 0 0' }}
      onMouseEnter={(e) => { setHovered(true); setHoverCard({ label: 'drawer-handle', x: e.clientX, y: e.clientY }); }}
      onMouseMove={(e) => { if (hovered) setHoverCard(prev => prev ? { ...prev, x: e.clientX, y: e.clientY } : null); }}
      onMouseLeave={() => { setHovered(false); setHoverCard(null); dragStart.current = null; }}
      onPointerDown={(e) => { dragStart.current = e.clientY; e.currentTarget.setPointerCapture(e.pointerId); }}
      onPointerMove={(e) => {
        if (dragStart.current === null) return;
        if (e.clientY - dragStart.current > 80) { dragStart.current = null; onClose(); }
      }}
      onPointerUp={(e) => {
        const delta = dragStart.current !== null ? e.clientY - dragStart.current : 999;
        dragStart.current = null;
        if (delta < 10) onClose();
      }}
    >
      <div style={{ width: 36, height: 6, borderRadius: 999, background: hovered ? 'rgba(0,0,0,0.32)' : 'rgba(0,0,0,0.18)', transition: 'background 0.2s ease' }} />
    </div>
  );
}

// Graphic that cycles through its images, square and every 0.8 seconds unless told otherwise. All stay
// mounted and stacked so the swap never flashes while a file loads.
// `white` names the light-background image(s), which alone get a light grey border.
function AlternatingImages({ images, white, alt, interval = 800, ratio = '1 / 1', order = 0, fill = false }) {
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState(false);
  const firstRef = useRef(null);

  useEffect(() => {
    const id = setInterval(() => setIndex(i => (i + 1) % images.length), interval);
    return () => clearInterval(id);
  }, [images.length, interval]);

  // Reveal once the first frame has decoded, so tiles ease in instead of popping in half-loaded
  useEffect(() => {
    const el = firstRef.current;
    if (!el) return;
    const done = () => setReady(true);
    if (el.complete && el.naturalWidth) done(); else { el.addEventListener('load', done); el.addEventListener('error', done); }
    return () => { el.removeEventListener('load', done); el.removeEventListener('error', done); };
  }, []);

  return (
    <div role="img" aria-label={alt} className={`pg-tile${ready ? ' pg-tile-in' : ''}`} style={{ position: 'relative', width: '100%', aspectRatio: fill ? undefined : ratio, height: fill ? '100%' : undefined, '--pg-i': order }}>
      {images.map((src, i) => (
        <img key={src} ref={i === 0 ? firstRef : undefined} src={src} alt="" decoding="async" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block', boxSizing: 'border-box', objectFit: fill ? 'cover' : undefined, border: [].concat(white).includes(src) ? '1px solid #EBEBEB' : 'none', opacity: i === index ? 1 : 0 }} />
      ))}
    </div>
  );
}

// Two small white-framed snapshots, tilted and overlapping (Figma: Monadic 5936:5546)
function PhotoStack({ photos, alt }) {
  const frames = [{ left: 0, top: 1, width: 29, height: 29, rotate: -7.74 }, { left: 18, top: 2, width: 28, height: 28, rotate: 5.05 }];
  return (
    <span role="img" aria-label={alt} className="hobby-photos" style={{ position: 'relative', display: 'inline-block', flexShrink: 0, width: '46px', height: '31px', marginTop: '-4px', marginBottom: '-4px' }}>
      {photos.map((src, i) => {
        const { rotate, ...box } = frames[i];
        return (
          <span key={src} style={{ position: 'absolute', display: 'flex', alignItems: 'center', justifyContent: 'center', ...box }}>
            <img src={src} alt="" style={{ flex: 'none', width: '26px', height: '26px', boxSizing: 'border-box', border: '1.5px solid #fff', borderRadius: 0, boxShadow: '0 0 0 0.2px #fff, 0 0 3.5px rgba(0,0,0,0.22)', objectFit: 'cover', objectPosition: 'center 70%', transform: `rotate(${rotate}deg)` }} />
          </span>
        );
      })}
    </span>
  );
}

function PondClock({ night, onToggle }) {
  const fmt = () => new Date().toLocaleTimeString('en-US', { timeZone: 'America/New_York', hour: 'numeric', minute: '2-digit', timeZoneName: 'short' });
  const [time, setTime] = useState(fmt);
  useEffect(() => { const id = setInterval(() => setTime(fmt()), 10000); return () => clearInterval(id); }, []);
  const icon = night ? iconMoon : iconSunhigh;
  const textStyle = { fontFamily: "'TWK Lausanne', 'ABC Diatype', 'Inter', sans-serif", fontWeight: 300, fontSize: '15px', color: '#b8b8b8', userSelect: 'none' };
  return (
    <>
      <style>{`.pond-toggle { background-color: transparent; transition: background-color 0.15s ease; } .pond-toggle:hover { background-color: #f2f2f1; }`}</style>
      <button
        type="button"
        className="pond-toggle"
        onClick={onToggle}
        aria-label={night ? 'Switch the pond to morning' : 'Switch the pond to night'}
        style={{ ...textStyle, position: 'absolute', left: '-6px', bottom: '-6px', boxSizing: 'border-box', border: 'none', padding: 0, margin: 0, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '32px', height: '32px', borderRadius: '13px' }}
      >
        <span aria-hidden="true" style={{ display: 'block', width: '20px', height: '20px', backgroundColor: 'currentColor', WebkitMaskImage: `url("${icon}")`, maskImage: `url("${icon}")`, WebkitMaskSize: 'contain', maskSize: 'contain', WebkitMaskRepeat: 'no-repeat', maskRepeat: 'no-repeat', WebkitMaskPosition: 'center', maskPosition: 'center' }} />
      </button>
      <span style={{ ...textStyle, fontSize: '17px', position: 'absolute', right: 0, bottom: '0px', pointerEvents: 'none' }}>{time}</span>
    </>
  );
}

function Home({ routePath }) {
  const navigate = useNavigate();
  const location = useLocation();
  const pathKey = (routePath || location.pathname).replace(/\/+$/, '').toLowerCase();
  const activeTab = pathKey === '/about' ? 'about' : (pathKey === '/playground' || pathKey === '/craft') ? 'craft' : 'work';
  const TAB_PATHS = { work: '/', craft: '/playground', about: '/about' };
  useEffect(() => { if (pathKey === '/craft') navigate('/playground', { replace: true }); }, [pathKey, navigate]);
  const workSectionRef = useRef(null);
  const rightPanelRef = useRef(null);
  const leftPanelRef = useRef(null);
  const tabContentRef = useRef(null);
  const tabRefs = useRef({});
  const [tabIndicator, setTabIndicator] = useState({ left: 0, width: 0 });
  const [activeFootnote, setActiveFootnote] = useState(null); // 1 or 2
  const [footnoteClosing, setFootnoteClosing] = useState(false);
  const footnoteRefs = useRef({});
  const [footnotePos, setFootnotePos] = useState({ x: 0, y: 0 });
  const [homeCardOpen, setHomeCardOpen] = useState(false);
  const [homeCardClosing, setHomeCardClosing] = useState(false);
  const [homeCardPos, setHomeCardPos] = useState({ x: 0, y: 0 });
  const [hoveredCardLink, setHoveredCardLink] = useState(null);
  const [emailCopied, setEmailCopied] = useState(false);
  const [projectCursor, setProjectCursor] = useState({ visible: false, x: 0, y: 0 });
  const [drawerOpen, setDrawerOpen] = useState(null); // 'chatgpt' | 'insights-library'
  const [drawerClosing, setDrawerClosing] = useState(false);
  const [drawerEntering, setDrawerEntering] = useState(false);
  const [drawerScrollProgress, setDrawerScrollProgress] = useState(0);
  const [hoveredScrubBar, setHoveredScrubBar] = useState(null);
  const drawerScrollRef = useRef(null);

  const openDrawer = (key) => {
    setDrawerOpen(key);
    setDrawerClosing(false);
    setDrawerEntering(true);
    setTimeout(() => setDrawerEntering(false), 60);
  };
  const closeDrawer = () => {
    setDrawerClosing(true);
    setDrawerScrollProgress(0);
    if (drawerScrollRef.current) drawerScrollRef.current.scrollTop = 0;
    setTimeout(() => { setDrawerOpen(null); setDrawerClosing(false); }, 650);
  };

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e) => { if (e.key === 'Escape') closeDrawer(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerOpen]);

  const handleProjectCursorMove = (e, label) => {
    setProjectCursor({ visible: true, x: e.clientX, y: e.clientY, label });
  };
  const handleProjectCursorLeave = () => {
    setProjectCursor(c => ({ ...c, visible: false }));
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('ng545@cornell.edu').then(() => {
      setEmailCopied(true);
      setHoverCard(prev => prev ? { ...prev, label: 'card-email-copied' } : null);
      setTimeout(() => {
        setEmailCopied(false);
        setHoverCard(prev => prev ? { ...prev, label: 'card-email' } : null);
      }, 2000);
    });
  };
  const businessCardTextRef = useRef(null);

  const openHomeCard = (e) => {
    if (homeCardOpen) { closeHomeCard(); return; }
    const rect = e.currentTarget.getBoundingClientRect();
    setHomeCardPos({ x: rect.left + 115, y: rect.top - 205 });
    setHomeCardOpen(true);
    setHomeCardClosing(false);
  };

  const closeHomeCard = () => {
    setHomeCardClosing(true);
    setTimeout(() => { setHomeCardOpen(false); setHomeCardClosing(false); }, 450);
  };

  const footnoteContent = {
    1: <>So far: statistics, machine learning, UX research, <span style={{ color: '#2F7BFF' }}>product design</span>, and product management.</>,
    2: 'I tend to ask a lot of "why" questions. Statistics encouraged that habit, and design gives me plenty of reasons to keep asking.',
  };

  const closeFootnote = () => {
    setFootnoteClosing(true);
    setTimeout(() => { setActiveFootnote(null); setFootnoteClosing(false); }, 180);
  };

  const handleFootnoteClick = (num, e) => {
    if (activeFootnote === num) { closeFootnote(); return; }
    if (activeFootnote !== null) { setActiveFootnote(null); }
    const rect = e.currentTarget.getBoundingClientRect();
    setFootnotePos({ x: rect.right + 8, y: rect.top + rect.height / 2 });
    setActiveFootnote(num);
    setFootnoteClosing(false);
  };

  useLayoutEffect(() => {
    const el = tabRefs.current[activeTab];
    if (el) setTabIndicator({ left: el.offsetLeft, width: el.offsetWidth });
  }, [activeTab]);

  useEffect(() => {
    const el = tabContentRef.current;
    if (!el) return;
    el.style.animation = 'none';
    void el.offsetWidth;
    el.style.animation = '';
  }, [activeTab]);
  const [hoverCard, setHoverCard] = useState(null); // { label, x, y }
  const [nyTime, setNyTime] = useState('');
  const pondRef = useRef(null);
  const [pondShown, setPondShown] = useState(false);
  const pondTimer = useRef(null);
  // The pond is remounted when you come back to Work, so hide it on the way out to replay the reveal
  useEffect(() => {
    if (activeTab !== 'work') { clearTimeout(pondTimer.current); setPondShown(false); }
  }, [activeTab]);
  const [pondMode, setPondMode] = useState(null); // null = follow the visitor's clock, or 'morning' | 'night'
  const localHour = () => { const d = new Date(); return d.getHours() + d.getMinutes() / 60; };
  const pondNight = pondMode ? pondMode === 'night' : (localHour() >= 19.5 || localHour() < 5.5);
  const postPondMode = useCallback(() => { const w = pondRef.current && pondRef.current.contentWindow; if (w) w.postMessage({ koiMode: pondMode }, window.location.origin); }, [pondMode]);
  useEffect(() => { postPondMode(); }, [postPondMode]);
  useEffect(() => {
    if (activeTab !== 'work') return;
    const send = (x, y, on) => { const w = pondRef.current && pondRef.current.contentWindow; if (w) w.postMessage({ koiCursor: { x, y, on } }, window.location.origin); };
    const move = (e) => {
      const f = pondRef.current; if (!f) return;
      const r = f.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      send(x, y, x >= 30 && x <= r.width - 30 && y >= 26 && y <= r.height - 28);
    };
    const leave = () => send(0, 0, false);
    window.addEventListener('mousemove', move);
    document.addEventListener('mouseleave', leave);
    return () => { window.removeEventListener('mousemove', move); document.removeEventListener('mouseleave', leave); };
  }, [activeTab]);
  useEffect(() => {
    const update = () => {
      const t = new Date().toLocaleTimeString('en-US', { timeZone: 'America/New_York', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
      setNyTime(t);
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);
  const hoverCardMousePos = useRef({ x: 0, y: 0 });
  const lastMouseRef = useRef({ x: 0, t: 0 });
  const [tooltipTilt, setTooltipTilt] = useState(0);
  const [craftOpen, setCraftOpen] = useState(false);
  const [craftClosing, setCraftClosing] = useState(false);
  const [craftRect, setCraftRect] = useState(null);
  const craftLightboxVideoRef = useRef(null);

  const openCraft = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCraftRect(rect);
    setCraftOpen(true);
  };

  const closeCraft = () => {
    setCraftClosing(true);
    setTimeout(() => { setCraftOpen(false); setCraftClosing(false); }, 480);
  };

  const handleLinkEnter = (e, label) => {
    lastMouseRef.current = { x: e.clientX, t: Date.now() };
    hoverCardMousePos.current = { x: e.clientX, y: e.clientY };
    setHoverCard({ label, x: e.clientX, y: e.clientY });
    setTooltipTilt(0);
  };
  const handleLinkLeave = () => {
    setHoverCard(null);
    setTooltipTilt(0);
  };
  const handleLinkMouseMove = (e) => {
    if (hoverCard) {
      const now = Date.now();
      const dt = now - lastMouseRef.current.t;
      const dx = e.clientX - lastMouseRef.current.x;
      const vx = dt > 0 ? dx / dt : 0;
      setTooltipTilt(Math.max(-20, Math.min(20, vx * 10)));
      lastMouseRef.current = { x: e.clientX, t: now };
      hoverCardMousePos.current = { x: e.clientX, y: e.clientY };
      setHoverCard(prev => prev ? { ...prev, x: e.clientX, y: e.clientY } : null);
    }
  };

  const aboutPhotosRef = useRef(null);
  const [potCursor, setPotCursor] = useState({ visible: false, x: 0, y: 0 });
  const [potCursorTilted, setPotCursorTilted] = useState(false);

  useEffect(() => {
    const el = leftPanelRef.current;
    if (!el) return;
    const handler = (e) => {
      e.preventDefault();
      const target = activeTab === 'about' ? aboutPhotosRef.current : rightPanelRef.current;
      if (target) target.scrollTop += e.deltaY;
    };
    el.addEventListener('wheel', handler, { passive: false });
    return () => el.removeEventListener('wheel', handler);
  }, [activeTab]);
  const [copied, setCopied] = useState(false);
  const [ilHovered, setIlHovered] = useState(false);
  const [chatgptCursor, setChatgptCursor] = useState({ visible: false, x: 0, y: 0 });
  const [lockedCursor, setLockedCursor] = useState({ visible: false, x: 0, y: 0 });
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [activeFilter, setActiveFilter] = useState('work');
  const [navBottom, setNavBottom] = useState(60);
  const [buttonRight, setButtonRight] = useState(null);


  const folderPhotos = [
    { src: folderPhoto1, cls: 'hero-folder-photo--1' },
    { src: folderPhoto2, cls: 'hero-folder-photo--2' },
    { src: folderPhoto3, cls: 'hero-folder-photo--3' },
    { src: folderPhoto4, cls: 'hero-folder-photo--4' },
    { src: folderPhoto5, cls: 'hero-folder-photo--5' },
  ];

  useEffect(() => {
    const id = setInterval(() => {
      setPhraseIndex(i => (i + 1) % STATUS_PHRASES.length);
    }, 3500);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText('ng545@cornell.edu');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('fade-in-visible');
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );
    const els = document.querySelectorAll('.fade-in-on-scroll');
    els.forEach((el) => observer.observe(el));
    return () => els.forEach((el) => observer.unobserve(el));
  }, []);

  return (
    <>
      {potCursor.visible && createPortal(
        <img
          src="/pot-cursor.png"
          alt=""
          style={{
            position: 'fixed',
            left: potCursor.x,
            top: potCursor.y,
            width: '100px',
            height: '90px',
            objectFit: 'contain',
            pointerEvents: 'none',
            zIndex: 99999,
            transform: potCursorTilted
              ? 'translate(-50%, -50%) rotate(-25deg) translateY(12px)'
              : 'translate(-50%, -50%) rotate(0deg) translateY(0px)',
            transition: potCursorTilted
              ? 'transform 0.15s cubic-bezier(0.22,1,0.36,1)'
              : 'transform 0.6s cubic-bezier(0.22,1,0.36,1)',
          }}
        />,
        document.body
      )}
      {projectCursor.visible && createPortal(
        <div style={{
          position: 'fixed',
          left: projectCursor.x + 16,
          top: projectCursor.y + 16,
          pointerEvents: 'none',
          zIndex: 99999,
          backgroundColor: '#EFEFEF',
          padding: '4px 8px',
          fontFamily: "'Geist Mono', monospace",
          fontSize: '14px',
          fontWeight: 400,
          color: '#555555',
          textTransform: 'uppercase',
          letterSpacing: '0.04em',
          whiteSpace: 'nowrap',
        }}>
          {projectCursor.label}
        </div>,
        document.body
      )}
      {hoverCard && createPortal(
        <div style={{
          position: 'fixed',
          left: hoverCard.x + 16,
          top: hoverCard.y + 16,
          pointerEvents: 'none',
          zIndex: 99999,
          backgroundColor: '#EFEFEF',
          padding: '4px 8px',
          fontFamily: "'Geist Mono', monospace",
          fontSize: '14px',
          fontWeight: 400,
          color: '#555555',
          textTransform: 'uppercase',
          letterSpacing: '0.04em',
          whiteSpace: 'nowrap',
          opacity: 1,
          transform: `rotate(${tooltipTilt}deg) translateY(${Math.abs(tooltipTilt) * 0.25}px)`,
          transition: 'transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
          transformOrigin: 'top center',
        }}>
          {hoverCard.label === 'drawer-handle' ? 'DRAG DOWN TO CLOSE' : hoverCard.label === 'gartner' ? 'Summer 2027' : hoverCard.label === 'pogo' ? 'Spring 2026' : hoverCard.label === 'cisco' ? 'Summer 2026' : hoverCard.label === 'interplay' ? 'Fall 2025 -' : hoverCard.label === 'hikes' ? 'VIEW PHOTOS' : hoverCard.label === 'cornell1' ? 'SUNSHINE AND RAINBOWS' : hoverCard.label === 'cornell2' ? '<3' : hoverCard.label === 'miami1' ? 'MIAMI BEACH' : hoverCard.label === 'miami3' ? 'MID-BLINK' : hoverCard.label === 'card-email' ? 'COPY EMAIL' : hoverCard.label === 'card-email-copied' ? 'EMAIL COPIED' : hoverCard.label === 'card-linkedin' ? 'LINKEDIN' : hoverCard.label === 'card-x' ? 'X' : hoverCard.label === 'business-card' ? 'CLICK TO OPEN' : hoverCard.label === 'cornell' ? 'GO BIG RED' : 'Yep That\'s Me!'}
        </div>,
        document.body
      )}
      {createPortal(
        <div
          onClick={(e) => { if ((drawerOpen || drawerClosing) && e.target === e.currentTarget) closeDrawer(); }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 10000,
            backgroundColor: (drawerOpen && !drawerClosing && !drawerEntering) ? 'rgba(0,0,0,0.45)' : 'rgba(0,0,0,0)',
            transition: 'background-color 0.65s cubic-bezier(0.16,1,0.3,1)',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
            pointerEvents: (drawerOpen || drawerClosing) ? 'auto' : 'none',
          }}
        >
          <div
            ref={drawerScrollRef}
            onScroll={(e) => {
              const el = e.currentTarget;
              const pct = el.scrollHeight === el.clientHeight ? 0 : el.scrollTop / (el.scrollHeight - el.clientHeight);
              setDrawerScrollProgress(pct);
            }}
            style={{
            width: '1280px',
            maxWidth: '96vw',
            maxHeight: '94vh',
            overflowY: 'auto',
            background: '#fff',
            borderRadius: '36px 36px 0 0',
            transform: (drawerOpen && !drawerClosing && !drawerEntering) ? 'translateY(0) translateZ(0)' : 'translateY(100%) translateZ(0)',
            transition: 'transform 0.65s cubic-bezier(0.16,1,0.3,1)',
            position: 'relative',
            scrollbarWidth: 'none',
            willChange: 'transform',
          }}>
            <DrawerHandle onClose={closeDrawer} setHoverCard={setHoverCard} />
            <div style={{ maxWidth: '1020px', margin: '0 auto', width: '100%' }}>
              {drawerOpen === 'chatgpt' && <ChatGPTFullCaseStudy inDrawer />}
              {drawerOpen === 'insights-library' && <InsightsLibrary inDrawer />}
              <div style={{ display: drawerOpen === 'cut-your-cards' ? 'block' : 'none' }}>
                <div style={{ padding: '24px 36px 64px' }}>
                  <div style={{ width: '100%', borderRadius: '24px', overflow: 'hidden' }}>
                    <video src="/ramp-card-deletion.mp4" autoPlay muted loop playsInline style={{ width: '100%', display: 'block' }} />
                  </div>
                  <div style={{ marginTop: '32px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <h1 style={{ margin: 0, fontFamily: "'TWK Lausanne', 'ABC Diatype', 'Inter', sans-serif", fontWeight: 300, fontSize: '32px', color: '#1a1a1a', letterSpacing: '-0.01em' }}>Ramp Card Deletion</h1>
                    <p style={{ margin: 0, fontFamily: "'TWK Lausanne', 'ABC Diatype', 'Inter', sans-serif", fontWeight: 300, fontSize: '17px', color: '#8C8C8C', lineHeight: 1.6 }}>A concept exploring fluid, satisfying card interactions through physics-driven cutting and dealing gestures.</p>
                    <p style={{ margin: '8px 0 0', fontFamily: "'TWK Lausanne', 'ABC Diatype', 'Inter', sans-serif", fontWeight: 300, fontSize: '15px', color: '#999999' }}><span>Concept</span><span style={{ color: '#dddddd' }}>&nbsp;&nbsp;/&nbsp;&nbsp;</span><span>Interaction</span><span style={{ color: '#dddddd' }}>&nbsp;&nbsp;/&nbsp;&nbsp;</span><span>Motion</span></p>
                  </div>
                </div>
              </div>
              <div style={{ display: drawerOpen === 'isometric-cards' ? 'block' : 'none' }}>
                <div style={{ padding: '24px 36px 64px' }}>
                  <div style={{ width: '100%', borderRadius: '24px', overflow: 'hidden' }}>
                    <video src="/ramp-card-customization.mp4" autoPlay muted loop playsInline style={{ width: '100%', display: 'block' }} />
                  </div>
                  <div style={{ marginTop: '32px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <h1 style={{ margin: 0, fontFamily: "'TWK Lausanne', 'ABC Diatype', 'Inter', sans-serif", fontWeight: 300, fontSize: '32px', color: '#1a1a1a', letterSpacing: '-0.01em' }}>Ramp Card Customization</h1>
                    <p style={{ margin: 0, fontFamily: "'TWK Lausanne', 'ABC Diatype', 'Inter', sans-serif", fontWeight: 300, fontSize: '17px', color: '#8C8C8C', lineHeight: 1.6 }}>A concept for picking and switching the look of your Ramp card.</p>
                    <p style={{ margin: '8px 0 0', fontFamily: "'TWK Lausanne', 'ABC Diatype', 'Inter', sans-serif", fontWeight: 300, fontSize: '15px', color: '#999999' }}><span>Concept</span><span style={{ color: '#dddddd' }}>&nbsp;&nbsp;/&nbsp;&nbsp;</span><span>Interaction</span><span style={{ color: '#dddddd' }}>&nbsp;&nbsp;/&nbsp;&nbsp;</span><span>Customization</span></p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Floating scrubber pill */}
          {drawerOpen && !drawerClosing && (
            <div style={{
              position: 'fixed',
              bottom: '28px',
              left: '50%',
              transform: 'translateX(-50%)',
              zIndex: 10001,
              background: 'rgba(18,18,18,0.88)',
              backdropFilter: 'blur(14px)',
              WebkitBackdropFilter: 'blur(14px)',
              borderRadius: '999px',
              height: '44px',
              padding: '0 16px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              boxShadow: '0 6px 28px rgba(0,0,0,0.35)',
              cursor: 'pointer',
            }}
              onClick={(e) => {
                const track = e.currentTarget.querySelector('[data-scrubber]');
                if (!track) return;
                const rect = track.getBoundingClientRect();
                const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
                const el = drawerScrollRef.current;
                if (el) el.scrollTop = pct * (el.scrollHeight - el.clientHeight);
              }}
            >
              <div data-scrubber="true" style={{ position: 'relative', width: '200px', height: '24px', display: 'flex', alignItems: 'center' }}>
                {Array.from({ length: 36 }).map((_, i) => {
                  const pct = i / 35;
                  const isActive = pct <= drawerScrollProgress;
                  const isHov = hoveredScrubBar !== null && Math.abs(i - hoveredScrubBar) <= 1;
                  const isTall = i % 4 === 0;
                  const isMid = i % 2 === 0;
                  const baseH = isTall ? 18 : isMid ? 15 : 12;
                  const h = isHov ? baseH + 5 : baseH;
                  const w = 2.7;
                  const opacity = isActive || isHov ? 0.95 : 0.28;
                  return (
                    <div key={i}
                      onMouseEnter={() => setHoveredScrubBar(i)}
                      onMouseLeave={() => setHoveredScrubBar(null)}
                      style={{
                        position: 'absolute',
                        left: `${Math.round(pct * 197)}px`,
                        bottom: '3px',
                        width: `${w}px`,
                        height: `${h}px`,
                        borderRadius: '1.25px',
                        background: `rgba(255,255,255,${opacity})`,
                        transition: 'height 0.15s ease, background 0.1s',
                        cursor: 'pointer',
                      }} />
                  );
                })}
              </div>
            </div>
          )}
        </div>,
        document.body
      )}
      <style>{`
@keyframes hover-card-in {
          from { opacity: 0; transform: scale(0.94); border-radius: 14px; }
          to   { opacity: 1; transform: scale(1);    border-radius: 0px; }
        }
        @keyframes home-slide-down {
          from { opacity: 0; transform: translateY(-24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes home-slide-up {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes home-iframe-settle {
          from { opacity: 0; transform: translateY(-32px); }
          to   { opacity: 0.4; transform: translateY(0); }
        }
        .home-anim-nav {
          animation: home-slide-down 0.6s cubic-bezier(0.22,1,0.36,1) 0.5s both;
        }
        .home-anim-iframe {
          animation: home-iframe-settle 0.8s cubic-bezier(0.22,1,0.36,1) 0s both;
        }
        .home-anim-hero {
          animation: home-slide-up 0.7s cubic-bezier(0.22,1,0.36,1) 0.75s both;
        }
        .home-anim-projects {
          animation: home-slide-up 0.7s cubic-bezier(0.22,1,0.36,1) 1.4s both;
        }
        @keyframes tab-content-in {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .hobby-photos { opacity: 0; transition: opacity 0.35s ease; }
        .hobby-name:hover + .hobby-photos, .hobby-name:focus-visible + .hobby-photos { opacity: 1; }
        .hobby-link { color: #3a3a3a; transition: color 0.15s; }
        .hobby-link:hover, .hobby-link:focus-visible { color: #2F7BFF; }
        .tab-content-anim {
          animation: tab-content-in 0.25s ease both;
        }
        .pg-tile, .pg-block { opacity: 0; transform: translateY(18px) scale(0.985); filter: blur(6px); }
        .pg-tile-in, .pg-block {
          animation: pg-reveal 0.9s cubic-bezier(0.22, 1, 0.36, 1) both;
          animation-delay: calc(var(--pg-i, 0) * 90ms + 120ms);
        }
        @keyframes pg-reveal {
          from { opacity: 0; transform: translateY(18px) scale(0.985); filter: blur(6px); }
          to   { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .pg-tile, .pg-block { opacity: 1; transform: none; filter: none; animation: none !important; }
        }
        @keyframes playground-rainbow {
          0%   { color: #ff3b30; }
          17%  { color: #ff9500; }
          33%  { color: #ffcc00; }
          50%  { color: #34c759; }
          67%  { color: #2f7bff; }
          83%  { color: #af52de; }
          100% { color: #ff3b30; }
        }
        /* Icon + word share one dotted underline. The icon is a mask so it can take
           the text color: same dark grey as the word at rest, then the rainbow cycle on hover. */
        .playground-word {
          display: inline-block;
          line-height: 1.1;
          color: #3a3a3a;
          border-bottom: 2px dotted #BBBBBB;
        }
        .playground-icon {
          display: inline-block;
          width: 20px;
          height: 20px;
          margin-right: 2px;
          vertical-align: -4px;
          background-color: currentColor;
          -webkit-mask-position: center;
          mask-position: center;
          -webkit-mask-size: contain;
          mask-size: contain;
          -webkit-mask-repeat: no-repeat;
          mask-repeat: no-repeat;
        }
        .playground-word:hover {
          border-bottom-color: currentColor;
          animation: playground-rainbow 0.7s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .playground-word:hover { animation: none; color: #2F7BFF; }
        }
        .about-photos-scroll::-webkit-scrollbar { display: none; }
        @media (max-width: 768px) {
          .home-layout { flex-direction: column !important; height: auto !important; overflow: visible !important; padding: 0 !important; }
          .home-left-panel { width: 100% !important; height: auto !important; overflow: visible !important; padding-bottom: 24px; }
          .home-anim-hero { padding: 80px 24px 0 24px !important; }
          .home-right-panel { width: 100% !important; height: 80vw !important; min-height: 400px; max-height: 640px; }
        }
        .home-eye-tracker .eyt { width: 52px !important; height: 52px !important; }
        .home-eye-tracker .eyt-body { fill: #2F7BFF !important; }
        .home-eye-tracker .eyt-eye { fill: #ffffff !important; }
      `}</style>

      {/* Centered single-column layout */}
      <div
        className="home-layout"
        style={{
          width: '100%',
          maxWidth: '1440px',
          margin: '0 auto',
          height: '100vh',
          overflowY: 'auto',
          overflowX: 'hidden',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
          padding: '0',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        {/* Inner content — 55% wide, centered */}
        <div style={{ width: '55%', maxWidth: '860px', minWidth: '480px', display: 'flex', flexDirection: 'column' }}>

        {/* Carousel — above hero text on about tab; always mounted to avoid remount lag + eager image loading */}
        <div style={{
          paddingTop: '130px', paddingBottom: '32px', justifyContent: 'center',
          ...(activeTab === 'about'
            ? { display: 'flex' }
            : { display: 'flex', visibility: 'hidden', pointerEvents: 'none', position: 'absolute', width: 0, height: 0, overflow: 'hidden' })
        }}>
          <Carousel />
        </div>

        {/* Hero text — top, left-justified */}
        <div className="home-anim-hero" style={{
          paddingTop: activeTab === 'work' ? '130px' : '0', paddingBottom: activeTab === 'work' ? '112px' : '40px',
          ...(activeTab === 'craft' ? { visibility: 'hidden', pointerEvents: 'none', position: 'absolute', width: 0, height: 0, overflow: 'hidden' } : {})
        }}>
          <div ref={tabContentRef} className="tab-content-anim" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {activeTab === 'work' ? (
              <>
                {/* Koi pond */}
                <div style={{ position: 'relative', paddingBottom: '24px' }}>
                <iframe
                  ref={pondRef}
                  onLoad={() => { postPondMode(); pondTimer.current = setTimeout(() => setPondShown(true), 350); }}
                  src="/koi-pond.html?v=34"
                  title="Koi pond. Hover over the water and the golden koi follows your cursor."
                  loading="lazy"
                  style={{ display: 'block', width: 'calc(100% + 60px)', height: '306px', marginTop: 0, marginLeft: '-30px', marginRight: '-30px', marginBottom: 0, border: 'none', background: 'transparent', pointerEvents: 'none', opacity: pondShown ? 1 : 0, filter: pondShown ? 'blur(0px)' : 'blur(10px)', transform: pondShown ? 'scale(1)' : 'scale(1.015)', transition: 'opacity 1.4s cubic-bezier(0.22, 1, 0.36, 1), filter 1.6s cubic-bezier(0.22, 1, 0.36, 1), transform 1.6s cubic-bezier(0.22, 1, 0.36, 1)' }}
                />
                  <PondClock night={pondNight} onToggle={() => setPondMode(pondNight ? 'morning' : 'night')} />
                </div>
                {/* Intro paragraph */}
                <p style={{ margin: 0, lineHeight: 1.55, fontSize: '17px', color: '#8a8a8a', fontFamily: "'TWK Lausanne', 'ABC Diatype', 'Inter', sans-serif", fontWeight: 300 }}>
                  <span style={{ color: '#3a3a3a' }}>Nitish Gannu</span> is a <span style={{ color: '#3a3a3a' }}>designer</span> who cares deeply about craft, using curiosity and play to challenge conventions and make things that feel unexpected. Previously led design &amp; engineering at{' '}
                  {[
                    { name: 'Pogo', href: 'https://www.joinpogo.com/', key: 'pogo' },
                    { name: 'Cisco', href: 'https://www.cisco.com/', key: 'cisco' },
                  ].map((c, i) => (
                    <span key={c.key}>
                      {i > 0 && ' and '}
                      <a
                        href={c.href}
                        target="_blank"
                        rel="noreferrer"
                        onMouseEnter={e => handleLinkEnter(e, c.key)}
                        onMouseLeave={handleLinkLeave}
                        onMouseMove={handleLinkMouseMove}
                        style={{ textDecoration: 'underline', textDecorationStyle: 'dotted', textDecorationColor: '#BBBBBB', textDecorationThickness: '2px', textUnderlineOffset: '5px', color: hoverCard?.label === c.key ? '#2F7BFF' : '#3a3a3a', transition: 'color 0.15s' }}
                      >{c.name}</a>
                    </span>
                  ))}.
                </p>
              </>
            ) : (
              <>
              <p className="new-hero-body" style={{ margin: '24px 0 0', lineHeight: 1.7, fontSize: '16px', color: '#777777', fontFamily: "'TWK Lausanne', 'ABC Diatype', 'Inter', sans-serif", fontWeight: 300 }}>
                I care about the reasons things feel the way they do. Statistics taught me to look for the patterns underneath, and design is how I turn them into something people can feel. I want what I make to be so natural to use that you barely notice it, and thoughtful enough that you remember it anyway.
              </p>

                {/* Recently on the left, Other Stuff on the right */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', alignItems: 'start', gap: '24px', marginTop: '40px' }}>
                {/* Experience table */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', fontFamily: "'TWK Lausanne', 'ABC Diatype', 'Inter', sans-serif", fontWeight: 300, fontSize: '17px' }}>
                  <div style={{ color: '#b8b8b8', lineHeight: 1.55 }}>Recently</div>
                  {[
                    { company: 'Pogo', role: 'Product Design Intern', href: 'https://www.joinpogo.com/', hoverKey: 'pogo' },
                    { company: 'Cisco', role: 'Engineering Product Manager Intern', href: 'https://www.cisco.com/', hoverKey: 'cisco' },
                    { company: 'Interplay Research Studio', role: 'Human Computer Interaction Research', href: 'https://interplay.infosci.cornell.edu/', hoverKey: 'interplay' },
                  ].map(row => {
                    return (
                      <div key={row.company} style={{ lineHeight: 1.55 }}>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                        {row.href ? (
                            <a
                              href={row.href}
                              target="_blank"
                              rel="noreferrer"
                              onMouseEnter={e => handleLinkEnter(e, row.hoverKey)}
                              onMouseLeave={handleLinkLeave}
                              onMouseMove={handleLinkMouseMove}
                              style={{ textDecoration: 'underline', textDecorationStyle: 'dotted', textDecorationColor: '#BBBBBB', textDecorationThickness: '2px', textUnderlineOffset: '5px', color: hoverCard?.label === row.hoverKey ? '#2F7BFF' : '#3a3a3a', transition: 'color 0.15s' }}
                            >
                              {row.company}
                            </a>
                          ) : (
                            <span style={{ color: '#3a3a3a' }}>{row.company}</span>
                          )}
                          <span style={{ color: '#888888' }}>{row.role}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', fontFamily: "'TWK Lausanne', 'ABC Diatype', 'Inter', sans-serif", fontWeight: 300, fontSize: '17px', lineHeight: 1.55 }}>
                  <div style={{ color: '#b8b8b8' }}>Other Stuff</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {[
                    { name: 'Occasional Hikes', photos: [hike1, hike2], to: '/about/hiking', hoverKey: 'hikes' },
                    { name: 'Beli-Maxxing' },
                    { name: 'Fostering Social Wellness' },
                  ].map(item => {
                    return (
                      <div key={item.name} style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#3a3a3a' }}>
                        {item.to ? (
                          <Link
                            to={item.to}
                            className="hobby-name hobby-link"
                            onClick={handleLinkLeave}
                            onMouseEnter={e => handleLinkEnter(e, item.hoverKey)}
                            onMouseLeave={handleLinkLeave}
                            onMouseMove={handleLinkMouseMove}
                            style={{ textDecoration: 'underline', textDecorationStyle: 'dotted', textDecorationColor: '#BBBBBB', textDecorationThickness: '2px', textUnderlineOffset: '5px' }}
                          >{item.name}</Link>
                        ) : (
                          <span style={{ textDecoration: 'underline', textDecorationStyle: 'dotted', textDecorationColor: '#BBBBBB', textDecorationThickness: '2px', textUnderlineOffset: '5px' }}>{item.name}</span>
                        )}
                        {item.photos && <PhotoStack photos={item.photos} alt={`Photos from ${item.name.toLowerCase()}`} />}
                      </div>
                    );
                  })}
                  </div>
                </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Project list — stacked, full width of the centered container */}
        {activeTab === 'work' && (
          <div className="home-anim-projects" style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '40px',
            paddingBottom: '80px',
          }}>
            {[
              {
                image: insightsLibraryCover,
                title: 'Pogo Insights Library',
                year: 'Shipped 2026',
                drawer: 'insights-library',
              },
              {
                image: openaiProjectPreview,
                title: 'OpenAI',
                year: 'Concept 2026',
                drawer: 'chatgpt',
              },
              {
                video: '/ramp-card-deletion.mp4',
                videoType: 'video/mp4',
                title: 'Ramp Card Deletion',
                year: 'Concept 2026',
                href: 'https://x.com/nitishgannu/status/2132128423715676284',
              },
              {
                video: '/ramp-card-customization.mp4',
                videoType: 'video/mp4',
                title: 'Ramp Card Customization',
                year: 'Concept 2026',
                href: 'https://x.com/nitishgannu/status/2132490806292525484',
              },
            ].map((project) => (
              <div
                key={project.title}
                onClick={() => {
                  if (project.href) { handleProjectCursorLeave(); window.open(project.href, '_blank', 'noopener,noreferrer'); }
                  else if (project.drawer) openDrawer(project.drawer);
                }}
                style={{ cursor: project.drawer || project.href ? 'none' : 'default', display: 'flex', flexDirection: 'column', gap: '16px', width: '100%' }}
              >
                <div
                  onMouseMove={project.drawer || project.href ? e => handleProjectCursorMove(e, project.href ? 'VIEW ON X' : 'VIEW') : undefined}
                  onMouseLeave={project.drawer || project.href ? handleProjectCursorLeave : undefined}
                  style={{
                  width: '100%',
                  aspectRatio: '16 / 9',
                  borderRadius: '0',
                  overflow: 'hidden',
                  background: project.breathingDots ? '#ffffff' : (project.bg || '#f0f0f0'),
                  position: (project.cropTop || project.breathingDots) ? 'relative' : undefined,
                  display: 'flex',
                  alignItems: project.cropTop ? 'flex-end' : 'center',
                  justifyContent: 'center',
                  cursor: project.drawer || project.href ? 'none' : 'default',
                }}>
                  {project.breathingDots && <ParticlesBackground />}
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        display: 'block',
                        position: project.breathingDots ? 'relative' : undefined,
                        zIndex: project.breathingDots ? 1 : undefined,
                      }}
                    />
                  ) : (
                    <video
                      src={project.video}
                      autoPlay
                      muted
                      loop
                      playsInline
                      style={{
                        width: project.cropTop ? '36%' : '100%',
                        height: project.cropTop ? 'auto' : '100%',
                        objectFit: project.cropTop ? 'fill' : 'cover',
                        display: 'block',
                        flexShrink: 0,
                        marginBottom: project.cropTop ? '-22%' : '0',
                      }}
                    />
                  )}
                </div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '0' }}>
                  <span style={{ fontFamily: "'TWK Lausanne', 'ABC Diatype', 'Inter', sans-serif", fontSize: '17px', fontWeight: 300, color: '#3a3a3a' }}>{project.title}</span>
                  <span style={{ fontFamily: "'TWK Lausanne', 'ABC Diatype', 'Inter', sans-serif", fontSize: '17px', fontWeight: 300, color: '#cccccc' }}>&nbsp;&nbsp;/&nbsp;&nbsp;</span><span style={{ fontFamily: "'TWK Lausanne', 'ABC Diatype', 'Inter', sans-serif", fontSize: '17px', fontWeight: 300, color: '#888888' }}>{project.year}</span>
                </div>
              </div>
            ))}
          </div>
        )}


        {/* Playground tab — same container width as the project list on Work */}
        {activeTab === 'craft' && (
          <>
          <p className="tab-content-anim" style={{ margin: 0, maxWidth: 'max(50%, 300px)', paddingTop: '130px', paddingBottom: '40px', lineHeight: 1.55, fontSize: '17px', color: '#8a8a8a', fontFamily: "'TWK Lausanne', 'ABC Diatype', 'Inter', sans-serif", fontWeight: 300 }}>
            Welcome to my <span className="playground-word"><span className="playground-icon" aria-hidden="true" style={{ WebkitMaskImage: `url("${iconPlayground}")`, maskImage: `url("${iconPlayground}")` }} />playground</span>, a repository for work beyond traditional product design, I dabble in graphics and fun experiments.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', alignItems: 'start', gap: '16px', paddingBottom: '80px' }}>
            <AlternatingImages
              images={[logoDotsLight, logoDots]}
              white={logoDotsLight}
              alt="Pogo logo over a dot pattern"
              order={0}
            />
            <AlternatingImages
              images={[sciencey2, sciencey1]}
              white={sciencey1}
              order={1}
              alt="Pogo orbit graphic labeled consumer, quantitative and qualitative research, New York City, joinpogo.com"
            />
            {/* Second row, left column: one frame cycling through all six designs */}
            <div className="pg-block" style={{ border: '1px solid #EBEBEB', boxSizing: 'border-box', '--pg-i': 2 }}>
              <AlternatingImages
                images={[pogoSet1, pogoSet2, pogoSet3, pogoSet4, pogoSet5, pogoSet6]}
                alt="Six Pogo logo studies shown one after another"
              />
            </div>
            {/* Second row, right column: five square studies */}
            <AlternatingImages
              images={[square1, square2, square3, square4, square5]}
              white={[square1, square3, square5]}
              order={3}
              alt="Five Pogo square brand studies shown one after another"
            />
            <div className="pg-block" style={{ gridColumn: '1 / -1', overflow: 'hidden', border: '1px solid #EBEBEB', boxSizing: 'border-box', '--pg-i': 4 }}>
              <video
                src="/pogo-playground-video-1.mp4"
                autoPlay
                muted
                loop
                playsInline
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </div>
            {/* Below the video, left column: six tall designs on a 0.5s loop, spanning two rows */}
            <div style={{ gridColumn: '1', gridRow: 'span 2', alignSelf: 'stretch' }}>
              <AlternatingImages
                images={[pogoLong1, pogoLong2, pogoLong3, pogoLong4, pogoLong5, pogoLong6]}
                white={[pogoLong1, pogoLong3, pogoLong5]}
                interval={500}
                fill
                order={5}
                alt="Six tall Pogo brand designs shown one after another"
              />
            </div>
            {/* Below the video, right column */}
            <AlternatingImages
              images={[ringsLight, ringsPurple]}
              white={ringsLight}
              order={6}
              alt="Pogo AI consumer research graphic with concentric rings and participant dots, New York City"
            />
            {/* Right column, under the rings graphic: four square studies */}
            <AlternatingImages
              images={[square2a, square2b, square2c, square2d]}
              white={[square2a, square2c]}
              order={7}
              alt="Four Pogo square brand studies shown one after another"
            />
          </div>
          </>
        )}

        {/* Footer */}
        <div style={{ paddingTop: '48px', paddingBottom: '40px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '12px', fontFamily: "'TWK Lausanne', 'ABC Diatype', 'Inter', sans-serif", fontSize: '17px', fontWeight: 300 }}>
          <a href="mailto:nitishgannu@gmail.com" style={{ color: '#3a3a3a', textDecoration: 'underline', textDecorationStyle: 'dotted', textDecorationColor: '#BBBBBB', textDecorationThickness: '2px', textUnderlineOffset: '5px', transition: 'color 0.15s' }} onMouseEnter={e => e.currentTarget.style.color='#2F7BFF'} onMouseLeave={e => e.currentTarget.style.color='#3a3a3a'}>Email</a>
          <span style={{ color: '#BBBBBB' }}>/</span>
          <a href="https://www.linkedin.com/in/nitishgannu/" target="_blank" rel="noreferrer" style={{ color: '#3a3a3a', textDecoration: 'underline', textDecorationStyle: 'dotted', textDecorationColor: '#BBBBBB', textDecorationThickness: '2px', textUnderlineOffset: '5px', transition: 'color 0.15s' }} onMouseEnter={e => e.currentTarget.style.color='#2F7BFF'} onMouseLeave={e => e.currentTarget.style.color='#3a3a3a'}>LinkedIn</a>
          <span style={{ color: '#BBBBBB' }}>/</span>
          <a href="https://x.com/nitishgannu" target="_blank" rel="noreferrer" style={{ color: '#3a3a3a', textDecoration: 'underline', textDecorationStyle: 'dotted', textDecorationColor: '#BBBBBB', textDecorationThickness: '2px', textUnderlineOffset: '5px', transition: 'color 0.15s' }} onMouseEnter={e => e.currentTarget.style.color='#2F7BFF'} onMouseLeave={e => e.currentTarget.style.color='#3a3a3a'}>X</a>
        </div>

        </div>{/* end inner centered container */}

        {/* Tab nav */}
        <div style={{ position: 'fixed', top: '32px', left: '50%', transform: 'translateX(-50%)', zIndex: 200 }}>
          <div style={{ position: 'relative', display: 'inline-flex' }}>
            <div style={{
              position: 'absolute',
              top: 0, bottom: 0,
              left: tabIndicator.left,
              width: tabIndicator.width,
              background: '#2F7BFF',
              transition: 'left 0.4s cubic-bezier(0.22, 1, 0.36, 1), width 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
            }} />
            {[{ label: 'Work', tab: 'work' }, { label: 'Playground', tab: 'craft' }, { label: 'About', tab: 'about' }].map(({ label, tab }) => (
              <span
                key={label}
                ref={el => { tabRefs.current[tab] = el; }}
                onClick={() => navigate(TAB_PATHS[tab])}
                style={{
                  position: 'relative',
                  zIndex: 1,
                  fontFamily: "'TWK Lausanne', 'TWK Lausanne', 'ABC Diatype', 'Inter', sans-serif",
                  fontSize: '15px',
                  fontWeight: 300,
                  padding: '7px 10px 3px',
                  cursor: 'pointer',
                  color: activeTab === tab ? '#ffffff' : 'rgba(50, 64, 79, 0.4)',
                  transition: 'color 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
                  userSelect: 'none',
                  whiteSpace: 'nowrap',
                }}
              >
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Footnote popover */}
      {activeFootnote !== null && createPortal(
        <>
          <div
            onClick={closeFootnote}
            style={{
              position: 'fixed', inset: 0, zIndex: 9000,
              background: 'rgba(0,0,0,0.08)',
              animation: footnoteClosing ? 'footnote-dim-out 0.18s ease forwards' : 'footnote-dim-in 0.2s ease forwards',
            }}
          />
          <div style={{
            position: 'fixed',
            left: Math.min(footnotePos.x, window.innerWidth - 320),
            top: footnotePos.y,
            transform: 'translateY(-50%)',
            zIndex: 9001,
            background: '#ffffff',
            borderRadius: '14px',
            boxShadow: 'none',
            padding: '14px 20px',
            maxWidth: '380px',
            fontFamily: "'TWK Lausanne', 'ABC Diatype', 'Inter', sans-serif",
            fontSize: '16px',
            fontWeight: 350,
            color: '#777777',
            lineHeight: 1.5,
            pointerEvents: 'none',
            animation: footnoteClosing ? 'footnote-pop-out 0.18s cubic-bezier(0.22,1,0.36,1) forwards' : 'footnote-pop-in 0.2s cubic-bezier(0.22,1,0.36,1) forwards',
          }}>
            {footnoteContent[activeFootnote]}
          </div>
          <style>{`
            @keyframes footnote-dim-in  { from { opacity: 0; } to { opacity: 1; } }
            @keyframes footnote-dim-out { from { opacity: 1; } to { opacity: 0; } }
            @keyframes footnote-pop-in  { from { opacity: 0; transform: translateY(-50%) scale(0.92); } to { opacity: 1; transform: translateY(-50%) scale(1); } }
            @keyframes footnote-pop-out { from { opacity: 1; transform: translateY(-50%) scale(1); } to { opacity: 0; transform: translateY(-50%) scale(0.92); } }
          `}</style>
        </>,
        document.body
      )}

      {/* Home business card portal */}
      {homeCardOpen && createPortal(
        <>
          <div
            onClick={closeHomeCard}
            style={{
              position: 'fixed', inset: 0, zIndex: 9000,
              background: 'rgba(0,0,0,0.08)',
              animation: homeCardClosing ? 'footnote-dim-out 0.45s ease forwards' : 'footnote-dim-in 0.2s ease forwards',
            }}
          />
          <div style={{
            position: 'fixed',
            left: Math.max(16, Math.min(homeCardPos.x, window.innerWidth - 476)),
            top: homeCardPos.y,
            zIndex: 9001,
            width: '400px',
            aspectRatio: '820 / 480',
            background: '#ffffff',
            borderRadius: '24px',
            overflow: 'hidden',
            boxShadow: 'none',
            border: 'none',
            pointerEvents: 'auto',
            animation: homeCardClosing
              ? 'hcard-out 0.35s cubic-bezier(0.22,1,0.36,1) forwards'
              : 'hcard-in 0.25s cubic-bezier(0.22,1,0.36,1) forwards',
          }}>
            {/* Warped grid background */}
            <img src={warpedGridBg} alt="" style={{
              position: 'absolute', top: '-30%', left: '-45%',
              width: '175%', height: '175%', objectFit: 'cover',
              opacity: 0.15, pointerEvents: 'none',
            }} />
            {/* Pencil Sparkle icon top-left */}
            <img src={pencilSparkleIcon} alt="" style={{
              position: 'absolute', top: '14px', left: '16px',
              width: '30px', height: '30px',
            }} />
            {/* Contact links top-right */}
            <div style={{
              position: 'absolute', top: '18px', right: '18px',
              display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'flex-end',
            }}>
              {/* Email — copy to clipboard */}
              {[
                { icon: copyFigmaIcon, label: 'NG545@CORNELL.EDU', cardLabel: 'card-email', idx: 0, isEmail: true },
                { icon: arrowUpRightFigmaIcon, label: 'LINKEDIN.COM/IN/TISSUE', cardLabel: 'card-linkedin', href: 'https://www.linkedin.com/in/nitishgannu/', idx: 1 },
                { icon: arrowUpRightFigmaIcon, label: 'X.COM/NITISHGANNU', cardLabel: 'card-x', href: 'https://x.com/nitishgannu', idx: 2 },
              ].map(({ icon, label, cardLabel, href, idx, isEmail }) => {
                const Tag = isEmail ? 'div' : 'a';
                const linkProps = isEmail
                  ? { onClick: handleCopyEmail, style: { cursor: 'pointer' } }
                  : { href, target: '_blank', rel: 'noopener noreferrer' };
                return (
                  <Tag key={label} {...linkProps}
                    onMouseEnter={e => { setHoveredCardLink(idx); handleLinkEnter(e, cardLabel); }}
                    onMouseLeave={() => { setHoveredCardLink(null); handleLinkLeave(); }}
                    onMouseMove={handleLinkMouseMove}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '6px', textDecoration: 'none',
                      opacity: hoveredCardLink !== null && hoveredCardLink !== idx ? 0.35 : 1,
                      transition: 'opacity 0.15s ease',
                      cursor: 'pointer',
                      ...(linkProps.style || {}),
                    }}>
                    <div style={{ width: '18px', height: '18px', position: 'relative', flexShrink: 0 }}>
                      <img src={icon} alt="" style={{
                        position: 'absolute', inset: 0, width: '18px', height: '18px',
                        opacity: isEmail && emailCopied ? 0 : 1,
                        transition: 'opacity 0.2s ease',
                      }} />
                      {isEmail && (
                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" style={{
                          position: 'absolute', inset: 0,
                          opacity: emailCopied ? 1 : 0,
                          transform: emailCopied ? 'scale(1)' : 'scale(0.6)',
                          transition: 'opacity 0.2s ease, transform 0.2s cubic-bezier(0.22,1,0.36,1)',
                        }}>
                          <path d="M3 9.5L7 13.5L15 5" stroke="#007EFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      )}
                    </div>
                    <span style={{
                      fontFamily: "'Geist Mono', monospace", fontSize: '15px',
                      fontWeight: 300, color: '#7c7c7c', letterSpacing: '0.02em', whiteSpace: 'nowrap',
                    }}>{label}</span>
                  </Tag>
                );
              })}
            </div>
            {/* Bottom: name + roles */}
            <div style={{
              position: 'absolute', bottom: '16px', left: '18px', right: '18px',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            }}>
              <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: '15px', fontWeight: 300, color: '#7c7c7c', letterSpacing: '0.02em' }}>NITISH GANNU</span>
              <div style={{ display: 'flex', gap: '5px', alignItems: 'center' }}>
                <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: '15px', fontWeight: 300, color: '#007EFF', letterSpacing: '0.02em' }}>DESIGNER</span>
                <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: '15px', fontWeight: 300, color: '#007EFF' }}>·</span>
                <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: '15px', fontWeight: 300, color: '#007EFF', letterSpacing: '0.02em' }}>BUILDER</span>
              </div>
            </div>
          </div>
          <style>{`
            @keyframes hcard-in  { from { opacity: 0; transform: scale(0.94) translateY(-6px); } to { opacity: 1; transform: scale(1) translateY(0); } }
            @keyframes hcard-out { from { opacity: 1; transform: scale(1) translateY(0); } to { opacity: 0; transform: scale(0.94) translateY(-6px); } }
          `}</style>
        </>,
        document.body
      )}

    </>
  );
}

export default Home;
