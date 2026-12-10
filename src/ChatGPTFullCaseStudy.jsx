import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './ChatGPTFullCaseStudy.css';
import './articles/MovingOut.css';
import bookmarksThumbnail from './assets/bookmarks-thumbnail.png';
import hmwChatgpt from './assets/hmw-chatgpt.png';
import softwareEngineerQuote from './assets/software-engineer-quote.png';
import ilrQuote from './assets/ilr-quote.png';
import buQuote from './assets/bu-quote.png';
import redditQuote from './assets/reddit-quote.png';
import chatgptQuote from './assets/chatgpt-quote.png';
import projectsWireframe from './assets/projects-wireframe.png';
import branchingAnimation from './assets/branching-animation.webm';
import searchingMech from './assets/searching-mech.png';
import branchIcon from './assets/branch-icon.png';
import projectIcon from './assets/project-icon.png';
import searchIcon from './assets/search-icon.png';
import textFrameExample from './assets/text-frame-example.mp4';
import bookmarkCreation2 from './assets/bookmark-creation-flow-final.mp4';
import solutionBg from './assets/solution-bg.png';
import viewBookmarksVideo from './assets/attaching-bookmark-viewing.mp4';
import solutionBg2 from './assets/solution-bg-2.png';
import emptyStateCollections from './assets/empty-state-for-collections.webm';
import emptyStateInsideCollection from './assets/empty-state-inside-collection.webm';
import finalizedFlowCollections from './assets/finalized-flow-collections.mp4';
import solutionBg3 from './assets/solution-bg-3.png';
import collectionsVariety from './assets/collections-variety-1.png';
import collectionsPage from './assets/collections-page.png';
import chatgptLogo from './articles/chatgpt-logo.png';
import openaiProjectPreview from './assets/openai-project-preview.png';
import chatgptWalkthrough1 from './assets/chatgpt-walkthrough-1.mp4';
import decision1 from './assets/decision-1.png';
import decision2 from './assets/decision-2.png';
import decision3 from './assets/decision-3.png';
import researchChatgpt from './assets/research-chatgpt.png';
import claudeCompetitor from './assets/claude-competitor.png';
import claudeLogo from './assets/claude-logo.png';
import perplexityCompetitor from './assets/perplexity-competitor.png';
import perplexityLogo from './assets/perplexity-logo.png';
import mediumCanvas from './assets/medium.png';

const researchImages = [softwareEngineerQuote, ilrQuote, buQuote];
const otherResearchImages = [redditQuote, chatgptQuote];

const SECTIONS = [
  { id: 'background',    label: 'Background' },
  { id: 'user-research', label: 'User Research' },
  { id: 'other-research',label: 'Other Research' },
  { id: 'problem',       label: 'Problem' },
  { id: 'solution',      label: 'Solution' },
  { id: 'collections',   label: 'Collections' },
  { id: 'web',           label: 'Expanding to the Web' },
  { id: 'reflections',   label: 'Reflections' },
];

export default function ChatGPTFullCaseStudy({ inDrawer = false }) {
  const navigate = useNavigate();
  const rightPanelRef = useRef(null);
  const [activeSection, setActiveSection] = useState('background');
  const [researchIndex, setResearchIndex] = useState(0);
  const [otherResearchIndex, setOtherResearchIndex] = useState(0);
  const [breadcrumbHovered, setBreadcrumbHovered] = useState(false);
  const [hoveredSection, setHoveredSection] = useState(null);
  const [hoveredBtn, setHoveredBtn] = useState(null);
  const [dotY, setDotY] = useState(0);
  const [dotX, setDotX] = useState(23);
  const navContainerRef = useRef(null);
  const btnRefs = useRef({});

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
    panel.addEventListener('scroll', onScroll, { passive: true });
    return () => panel.removeEventListener('scroll', onScroll);
  }, []);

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
    <div style={{ display: 'flex', height: inDrawer ? 'auto' : '100vh', overflow: inDrawer ? 'visible' : 'hidden', width: '100%' }}>
      {/* LEFT PANEL — 30% fixed */}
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
        {/* Back button */}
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
          <span style={{ color: '#555555' }}>ChatGPT</span>
        </button>

        {/* Anchor nav */}
        <nav
          ref={navContainerRef}
          onMouseLeave={() => setHoveredSection(null)}
          style={{ display: 'flex', flexDirection: 'column', gap: '0px', position: 'relative' }}
        >
          {/* Floating dot — follows activeSection */}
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

      {/* RIGHT PANEL — 70% scrollable */}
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
          <h1 style={{ margin: 0, fontFamily: "'TWK Lausanne', 'ABC Diatype', 'Inter', sans-serif", fontWeight: 300, fontSize: '36px', lineHeight: 1.2, color: '#1a1a1a', letterSpacing: '-0.01em' }}>Designing a bookmarking system for ChatGPT</h1>
          <p style={{ margin: '12px 0 0', fontFamily: "'TWK Lausanne', 'ABC Diatype', 'Inter', sans-serif", fontWeight: 300, fontSize: '17px', color: '#777777' }}>Estimated read: 5 min</p>
        </div>

        {/* Hero canvas */}
        <div style={{ margin: '0 36px 24px', height: '520px', overflow: 'hidden' }}>
          <img src={openaiProjectPreview} alt="OpenAI project preview" style={{ width: '100%', height: '100%', display: 'block', objectFit: 'cover', objectPosition: 'top left' }} />
        </div>

        {/* Content */}
        <div style={{ padding: '0 36px' }}>

          {/* BACKGROUND */}
          <div id="background" style={{ marginTop: '56px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <span style={{ fontFamily: "'TWK Lausanne', 'ABC Diatype', 'Inter', sans-serif", fontSize: '17px', fontWeight: 300, color: '#8C8C8C' }}>Background</span>
            <h2 className="moving-out-title" style={{ color: '#000', margin: 0, fontSize: '24px' }}>ChatGPT conversations are long and finding something you've already seen is hard</h2>
            <p className="new-hero-body" style={{ margin: 0, color: '#8C8C8C', lineHeight: 1.7, fontSize: '17px' }}>
              I recently realized I rarely use ChatGPT's mobile app. The experience just never felt as smooth or intuitive as the desktop version. Was it just me? Or were other users also struggling to rely on ChatGPT on the go? Information retrieval on the mobile app often felt like a hassle with overlapping conversations, limited screen space, and a compact interface making it difficult to find important messages or revisit past insights.<br /><br />
              This made me wonder:
            </p>
          </div>

          <div style={{ width: '100%', marginTop: '20px', backgroundColor: '#FFFFFF', backgroundImage: 'linear-gradient(#F2F2F2 1px, transparent 1px), linear-gradient(90deg, #F2F2F2 1px, transparent 1px)', backgroundSize: '40px 40px', backgroundPosition: '0 0', borderRight: '1px solid #F2F2F2', borderBottom: '1px solid #F2F2F2', boxSizing: 'border-box', height: '400px', display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden', position: 'relative' }}>
            <img src={hmwChatgpt} alt="" style={{ width: '52%', height: 'auto', display: 'block' }} />
          </div>

          {/* USER RESEARCH */}
          <div id="user-research" style={{ marginTop: '56px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <span style={{ fontFamily: "'TWK Lausanne', 'ABC Diatype', 'Inter', sans-serif", fontSize: '17px', fontWeight: 300, color: '#8C8C8C' }}>User Research</span>
            <h2 className="moving-out-title" style={{ color: '#000', margin: 0, fontSize: '24px' }}>Discovering how others felt through User Research</h2>
            <p className="new-hero-body" style={{ margin: 0, color: '#8C8C8C', lineHeight: 1.7, fontSize: '17px' }}>
              I conducted informal interviews with a small but diverse group of ChatGPT users: a mix of software engineers and college students.
            </p>
          </div>

          <div style={{ width: '100%', marginTop: '20px', backgroundColor: '#FFFFFF', backgroundImage: 'linear-gradient(#F2F2F2 1px, transparent 1px), linear-gradient(90deg, #F2F2F2 1px, transparent 1px)', backgroundSize: '40px 40px', backgroundPosition: '0 0', borderRight: '1px solid #F2F2F2', borderBottom: '1px solid #F2F2F2', boxSizing: 'border-box', height: '400px', display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden', position: 'relative' }}>
            <img key={researchIndex} src={researchImages[researchIndex]} alt="" className="carousel-slide" style={{ width: '63%', height: 'auto', display: 'block' }} />
            <button onClick={() => setResearchIndex((researchIndex - 1 + researchImages.length) % researchImages.length)} onMouseEnter={() => setHoveredBtn('research-prev')} onMouseLeave={() => setHoveredBtn(null)} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', background: hoveredBtn === 'research-prev' ? '#EFEFEF' : 'rgba(255,255,255,0.8)', border: '1px solid #E5E5E5', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'background 0.15s' }} className="cursor-ignore">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ transform: 'scaleX(-1)' }}><path d="M7.3278 4.41113C7.65324 4.08569 8.1801 4.08569 8.50554 4.41113L13.5055 9.41113C13.831 9.73657 13.831 10.2634 13.5055 10.5889L8.50554 15.5889C8.1801 15.9143 7.65324 15.9143 7.3278 15.5889C7.00237 15.2634 7.00237 14.7366 7.3278 14.4111L11.7389 10L7.3278 5.58887C7.00237 5.26343 7.00237 4.73657 7.3278 4.41113Z" fill="black"/></svg>
            </button>
            <button onClick={() => setResearchIndex((researchIndex + 1) % researchImages.length)} onMouseEnter={() => setHoveredBtn('research-next')} onMouseLeave={() => setHoveredBtn(null)} style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', background: hoveredBtn === 'research-next' ? '#EFEFEF' : 'rgba(255,255,255,0.8)', border: '1px solid #E5E5E5', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'background 0.15s' }} className="cursor-ignore">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7.3278 4.41113C7.65324 4.08569 8.1801 4.08569 8.50554 4.41113L13.5055 9.41113C13.831 9.73657 13.831 10.2634 13.5055 10.5889L8.50554 15.5889C8.1801 15.9143 7.65324 15.9143 7.3278 15.5889C7.00237 15.2634 7.00237 14.7366 7.3278 14.4111L11.7389 10L7.3278 5.58887C7.00237 5.26343 7.00237 4.73657 7.3278 4.41113Z" fill="black"/></svg>
            </button>
          </div>
          <div style={{ display: 'flex', gap: 5, alignItems: 'center', marginTop: '12px' }}>
            {researchImages.map((_, i) => (
              <div key={i} onClick={() => setResearchIndex(i)} style={{ width: 30, height: 4, borderRadius: 2, background: i === researchIndex ? '#1a1a1a' : 'rgba(0,0,0,0.12)', cursor: 'pointer', transition: 'background 0.2s' }} />
            ))}
          </div>

          {/* OTHER RESEARCH */}
          <div id="other-research" style={{ marginTop: '56px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <span style={{ fontFamily: "'TWK Lausanne', 'ABC Diatype', 'Inter', sans-serif", fontSize: '17px', fontWeight: 300, color: '#8C8C8C' }}>Other Research</span>
            <h2 className="moving-out-title" style={{ color: '#000', margin: 0, fontSize: '24px' }}>I found the same frustrations beyond the interviews.</h2>
            <p className="new-hero-body" style={{ margin: 0, color: '#8C8C8C', lineHeight: 1.7, fontSize: '17px' }}>
              I examined Reddit, OpenAI Developer Community discussions, and other platforms to uncover recurring frustrations with finding, revisiting, and organizing information within long ChatGPT conversations.
            </p>
          </div>

          <div style={{ width: '100%', marginTop: '20px', backgroundColor: '#FFFFFF', backgroundImage: 'linear-gradient(#F2F2F2 1px, transparent 1px), linear-gradient(90deg, #F2F2F2 1px, transparent 1px)', backgroundSize: '40px 40px', backgroundPosition: '0 0', borderRight: '1px solid #F2F2F2', borderBottom: '1px solid #F2F2F2', boxSizing: 'border-box', height: '400px', overflow: 'hidden', position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center' }} className="cursor-view-source">
            <img key={otherResearchIndex} src={otherResearchImages[otherResearchIndex]} alt="" className="carousel-slide" style={{ width: '55%', height: 'auto', display: 'block' }} />
            <button onClick={() => setOtherResearchIndex((otherResearchIndex - 1 + otherResearchImages.length) % otherResearchImages.length)} onMouseEnter={() => setHoveredBtn('other-prev')} onMouseLeave={() => setHoveredBtn(null)} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', background: hoveredBtn === 'other-prev' ? '#EFEFEF' : 'rgba(255,255,255,0.8)', border: '1px solid #E5E5E5', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'background 0.15s' }} className="cursor-ignore">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ transform: 'scaleX(-1)' }}><path d="M7.3278 4.41113C7.65324 4.08569 8.1801 4.08569 8.50554 4.41113L13.5055 9.41113C13.831 9.73657 13.831 10.2634 13.5055 10.5889L8.50554 15.5889C8.1801 15.9143 7.65324 15.9143 7.3278 15.5889C7.00237 15.2634 7.00237 14.7366 7.3278 14.4111L11.7389 10L7.3278 5.58887C7.00237 5.26343 7.00237 4.73657 7.3278 4.41113Z" fill="black"/></svg>
            </button>
            <button onClick={() => setOtherResearchIndex((otherResearchIndex + 1) % otherResearchImages.length)} onMouseEnter={() => setHoveredBtn('other-next')} onMouseLeave={() => setHoveredBtn(null)} style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', background: hoveredBtn === 'other-next' ? '#EFEFEF' : 'rgba(255,255,255,0.8)', border: '1px solid #E5E5E5', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'background 0.15s' }} className="cursor-ignore">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7.3278 4.41113C7.65324 4.08569 8.1801 4.08569 8.50554 4.41113L13.5055 9.41113C13.831 9.73657 13.831 10.2634 13.5055 10.5889L8.50554 15.5889C8.1801 15.9143 7.65324 15.9143 7.3278 15.5889C7.00237 15.2634 7.00237 14.7366 7.3278 14.4111L11.7389 10L7.3278 5.58887C7.00237 5.26343 7.00237 4.73657 7.3278 4.41113Z" fill="black"/></svg>
            </button>
          </div>
          <div style={{ display: 'flex', gap: 5, alignItems: 'center', marginTop: '12px' }}>
            {otherResearchImages.map((_, i) => (
              <div key={i} onClick={() => setOtherResearchIndex(i)} style={{ width: 30, height: 4, borderRadius: 2, background: i === otherResearchIndex ? '#1a1a1a' : 'rgba(0,0,0,0.12)', cursor: 'pointer', transition: 'background 0.2s' }} />
            ))}
          </div>

          <p className="new-hero-body" style={{ margin: '20px 0 0', color: '#8C8C8C', lineHeight: 1.7, fontSize: '17px' }}>
            Looking beyond interviews helped uncover additional insights and narrow the solution space toward ideas that reflected what users actually needed.
          </p>

          {/* PROBLEM */}
          <div id="problem" style={{ marginTop: '56px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <span style={{ fontFamily: "'TWK Lausanne', 'ABC Diatype', 'Inter', sans-serif", fontSize: '17px', fontWeight: 300, color: '#8C8C8C' }}>Problem</span>
            <h2 className="moving-out-title" style={{ color: '#000', margin: 0, fontSize: '24px' }}>Not everything ChatGPT says is worth remembering, and finding the things that are can be surprisingly difficult</h2>
          </div>

          <div style={{ width: '100%', marginTop: '20px', backgroundColor: '#FFFFFF', border: '1px solid #EFEFEF', boxSizing: 'border-box', height: '500px', overflow: 'hidden', position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <video src={textFrameExample} autoPlay loop muted playsInline style={{ height: '100%', width: 'auto', display: 'block' }} />
          </div>

          <h2 className="moving-out-title" style={{ color: '#000', margin: '40px 0 0', fontSize: '24px' }}>Existing forms of conversation organization have their limitations</h2>
          <p className="new-hero-body" style={{ margin: '10px 0 0', lineHeight: 1.7, color: '#8C8C8C', fontSize: '17px' }}>
            Existing organization features help users manage conversations, but they fall short when users need to quickly find a specific piece of information.
          </p>

          <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '32px' }}>
            {[
              { title: 'Projects', body: 'Projects organize conversations by topic, but important information often cuts across conversations.', image: projectsWireframe, video: null, icon: projectIcon },
              { title: 'Branching', body: 'Branching is useful for exploring different directions, but each branch creates another place where information can live.', image: null, video: branchingAnimation, icon: branchIcon },
              { title: 'Searching', body: 'Search helps you locate a conversation, but not necessarily the specific information you remember from it.', image: searchingMech, video: null, icon: searchIcon },
            ].map(({ title, body, image, video, icon }, i) => (
              <div key={i} style={{ display: 'flex', gap: '28px', alignItems: 'stretch' }}>
                <div style={{ flex: '0 0 38%', aspectRatio: '1 / 1', backgroundColor: '#FFFFFF', border: '1px solid #EFEFEF', boxSizing: 'border-box', overflow: 'hidden', position: 'relative' }}>
                  <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle, #B8B8B8 1.5px, transparent 1.5px)', backgroundSize: '18px 18px', WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 70%)', maskImage: 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 70%)', pointerEvents: 'none' }} className="dot-wave" />
                  {image && <img src={image} alt="" style={{ width: '62%', height: 'auto', display: 'block', position: 'absolute', top: '36px', left: '19%' }} />}
                  {video && <video src={video} autoPlay loop muted playsInline style={{ width: '62%', height: 'auto', display: 'block', position: 'absolute', top: '75%', left: '50%', transform: 'translate(-50%, -50%)' }} />}
                </div>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', gap: '8px', paddingBottom: '4px' }}>
                  {icon && <img src={icon} alt="" style={{ width: '44px', height: '44px', objectFit: 'contain', display: 'block' }} />}
                  <h2 className="moving-out-title" style={{ color: '#000', margin: 0, fontSize: '24px' }}>{title}</h2>
                  <p className="new-hero-body" style={{ margin: 0, color: '#8C8C8C', lineHeight: 1.7, fontSize: '17px', maxWidth: '400px' }}>{body}</p>
                </div>
              </div>
            ))}
          </div>

          {/* COMPETITOR RESEARCH */}
          <div style={{ marginTop: '56px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <span style={{ fontFamily: "'TWK Lausanne', 'ABC Diatype', 'Inter', sans-serif", fontSize: '17px', fontWeight: 300, color: '#8C8C8C' }}>Competitor Research</span>
            <h2 className="moving-out-title" style={{ color: '#000', margin: 0, fontSize: '24px' }}>Scavenging through other tools to see if they had already started solving this.</h2>
            <p className="new-hero-body" style={{ margin: 0, color: '#8C8C8C', lineHeight: 1.7, fontSize: '17px' }}>
              Exploring popular AI tools like Claude, Perplexity, and Gemini helped me shortlist features worth carrying over, whether as direct visual references or just ideas worth adapting.
            </p>
          </div>

          <div style={{ width: '100%', marginTop: '20px', height: '240px', overflow: 'hidden', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <img src={researchChatgpt} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          </div>

          <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '32px' }}>
            <div style={{ display: 'flex', gap: '28px', alignItems: 'stretch' }}>
              <div style={{ flex: '0 0 38%', aspectRatio: '1 / 1', backgroundColor: '#FFFFFF', boxSizing: 'border-box', overflow: 'hidden', position: 'relative' }}>
                <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle, #B8B8B8 1.5px, transparent 1.5px)', backgroundSize: '18px 18px', WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 70%)', maskImage: 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 70%)', pointerEvents: 'none' }} className="dot-wave" />
                <img src={claudeCompetitor} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', position: 'absolute', inset: 0 }} />
              </div>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', gap: '8px', paddingBottom: '4px' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '13px', border: '1px solid #E8E8E8', backgroundColor: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <img src={claudeLogo} alt="" style={{ width: '22px', height: '22px', objectFit: 'contain', display: 'block' }} />
                </div>
                <h2 className="moving-out-title" style={{ color: '#000', margin: 0, fontSize: '24px' }}>Claude</h2>
                <p className="new-hero-body" style={{ margin: 0, color: '#8C8C8C', lineHeight: 1.7, fontSize: '17px', maxWidth: '400px' }}>Claude keeps outputs organized through Artifacts, a persistent side panel that separates generated content from the conversation itself.</p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '28px', alignItems: 'stretch' }}>
              <div style={{ flex: '0 0 38%', aspectRatio: '1 / 1', backgroundColor: '#FFFFFF', boxSizing: 'border-box', overflow: 'hidden', position: 'relative' }}>
                <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle, #B8B8B8 1.5px, transparent 1.5px)', backgroundSize: '18px 18px', WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 70%)', maskImage: 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 70%)', pointerEvents: 'none' }} className="dot-wave" />
                <img src={perplexityCompetitor} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', position: 'absolute', inset: 0 }} />
              </div>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', gap: '8px', paddingBottom: '4px' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '13px', border: '1px solid #E8E8E8', backgroundColor: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <img src={perplexityLogo} alt="" style={{ width: '22px', height: '22px', objectFit: 'contain', display: 'block' }} />
                </div>
                <h2 className="moving-out-title" style={{ color: '#000', margin: 0, fontSize: '24px' }}>Perplexity</h2>
                <p className="new-hero-body" style={{ margin: 0, color: '#8C8C8C', lineHeight: 1.7, fontSize: '17px', maxWidth: '400px' }}>Perplexity surfaces sources as a structured list after every answer, which sparked the idea that saved conversation content could work the same way.</p>
              </div>
            </div>
          </div>

          {/* SOLUTION */}
          <div id="solution" style={{ marginTop: '56px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <span style={{ fontFamily: "'TWK Lausanne', 'ABC Diatype', 'Inter', sans-serif", fontSize: '17px', fontWeight: 300, color: '#8C8C8C' }}>Solution</span>
            <h2 className="moving-out-title" style={{ color: '#000', margin: 0, fontSize: '24px' }}>Bookmarks: Save what matters, not the whole conversation</h2>
            <p className="new-hero-body" style={{ margin: 0, color: '#8C8C8C', lineHeight: 1.7, fontSize: '17px' }}>
              Bookmarks let users save specific messages or pieces of information from any ChatGPT conversation, making important content easy to revisit and organize into collections without having to search through long conversation histories.
            </p>
          </div>

          <div style={{ width: '100%', marginTop: '20px', boxSizing: 'border-box', height: '560px', display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden', position: 'relative' }}>
            <img src={solutionBg} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block', transform: 'translateX(10px) scale(1.15)' }} />
            <video src={bookmarkCreation2} autoPlay loop muted playsInline style={{ height: '88%', width: 'auto', display: 'block', position: 'relative', zIndex: 1, borderRadius: '30px', clipPath: 'inset(0 0 0 1px round 30px)' }} />
          </div>

          <div style={{ marginTop: '56px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <h2 className="moving-out-title" style={{ color: '#000', margin: 0, fontSize: '24px' }}>Finding & reusing bookmarks</h2>
            <p className="new-hero-body" style={{ margin: 0, color: '#8C8C8C', lineHeight: 1.7, fontSize: '17px' }}>
              Bookmarks live within the conversations they were created in, allowing users to quickly return to and reuse specific moments as context in future chats, rather than relying on a general recollection of the idea.
            </p>
          </div>

          <div style={{ width: '100%', marginTop: '20px', boxSizing: 'border-box', height: '560px', display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden', position: 'relative' }}>
            <img src={solutionBg2} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            <video src={viewBookmarksVideo} autoPlay loop muted playsInline style={{ height: '88%', width: 'auto', display: 'block', position: 'relative', zIndex: 1, borderRadius: '30px', clipPath: 'inset(0 0 0 1px round 30px)' }} />
          </div>

          {/* BOOKMARK CONTENT TYPES */}
          <div style={{ marginTop: '56px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <h2 className="moving-out-title" style={{ color: '#000', margin: 0, fontSize: '24px' }}>Bookmarks beyond text</h2>
            <p className="new-hero-body" style={{ margin: 0, color: '#8C8C8C', lineHeight: 1.7, fontSize: '17px' }}>
              As I thought about edge cases, I explored how bookmarking would need to adapt across different content types — mathematical graphs that need to stay readable, code blocks that should preserve syntax and context, and email drafts where the full thread matters.
            </p>
          </div>

          <div style={{ width: '100%', marginTop: '20px', boxSizing: 'border-box', border: '1px solid #EFEFEF', backgroundColor: '#FAFAFA', overflow: 'hidden', position: 'relative', borderRadius: '4px', minHeight: '400px', display: 'flex', flexDirection: 'column', gap: '12px', padding: '32px 28px' }}>
            <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle, #CCCCCC 1px, transparent 1px)', backgroundSize: '20px 20px', opacity: 0.4, pointerEvents: 'none' }} />
            {/* Code block bookmark */}
            <div style={{ position: 'relative', zIndex: 1, background: '#fff', borderRadius: '12px', border: '1px solid #EFEFEF', padding: '16px 20px', boxShadow: '0 1px 6px rgba(0,0,0,0.05)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#FF5F57' }} />
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#FEBC2E' }} />
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#28C840' }} />
                <span style={{ marginLeft: '8px', fontFamily: 'monospace', fontSize: '12px', color: '#8C8C8C' }}>solution.py</span>
                <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <svg width="14" height="14" viewBox="0 0 20 20" fill="none"><path d="M5 5C5 3.89543 5.89543 3 7 3H13C14.1046 3 15 3.89543 15 5V15C15 16.1046 14.1046 17 13 17H7C5.89543 17 5 16.1046 5 15V5Z" stroke="#1a1a1a" strokeWidth="1.5"/><path d="M8 7H12M8 10H12M8 13H10" stroke="#1a1a1a" strokeWidth="1.5" strokeLinecap="round"/></svg>
                  <span style={{ fontSize: '12px', color: '#1a1a1a', fontFamily: "'TWK Lausanne', sans-serif", fontWeight: 500 }}>Bookmarked</span>
                </div>
              </div>
              <div style={{ fontFamily: 'monospace', fontSize: '13px', lineHeight: 1.6, color: '#374151' }}>
                <div><span style={{ color: '#7C3AED' }}>def</span> <span style={{ color: '#1D4ED8' }}>cosine_similarity</span>(a, b):</div>
                <div style={{ paddingLeft: '20px' }}><span style={{ color: '#7C3AED' }}>return</span> np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b))</div>
              </div>
            </div>
            {/* Math graph bookmark */}
            <div style={{ position: 'relative', zIndex: 1, background: '#fff', borderRadius: '12px', border: '1px solid #EFEFEF', padding: '16px 20px', boxShadow: '0 1px 6px rgba(0,0,0,0.05)', display: 'flex', gap: '16px', alignItems: 'center' }}>
              <div style={{ flex: '0 0 120px', height: '72px', position: 'relative', overflow: 'hidden' }}>
                <svg width="120" height="72" viewBox="0 0 120 72">
                  <line x1="8" y1="64" x2="112" y2="64" stroke="#E5E5E5" strokeWidth="1"/>
                  <line x1="8" y1="8" x2="8" y2="64" stroke="#E5E5E5" strokeWidth="1"/>
                  {[0,1,2,3,4,5,6,7,8].map(i => <line key={i} x1={8+i*13} y1="62" x2={8+i*13} y2="66" stroke="#E5E5E5" strokeWidth="1"/>)}
                  <polyline points="8,56 21,44 34,30 47,20 60,16 73,20 86,30 99,44 112,56" fill="none" stroke="#6366F1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="60" cy="16" r="3.5" fill="#6366F1"/>
                </svg>
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ margin: 0, fontSize: '13px', color: '#374151', fontFamily: "'TWK Lausanne', sans-serif" }}>f(x) = −x² + 4</p>
                <p style={{ margin: '4px 0 0', fontSize: '12px', color: '#8C8C8C', fontFamily: "'TWK Lausanne', sans-serif" }}>Quadratic with vertex at (0, 4)</p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', flexShrink: 0 }}>
                <svg width="14" height="14" viewBox="0 0 20 20" fill="none"><path d="M5 5C5 3.89543 5.89543 3 7 3H13C14.1046 3 15 3.89543 15 5V15C15 16.1046 14.1046 17 13 17H7C5.89543 17 5 16.1046 5 15V5Z" stroke="#1a1a1a" strokeWidth="1.5"/><path d="M8 7H12M8 10H12M8 13H10" stroke="#1a1a1a" strokeWidth="1.5" strokeLinecap="round"/></svg>
                <span style={{ fontSize: '12px', color: '#1a1a1a', fontFamily: "'TWK Lausanne', sans-serif", fontWeight: 500 }}>Bookmarked</span>
              </div>
            </div>
            {/* Email thread bookmark */}
            <div style={{ position: 'relative', zIndex: 1, background: '#fff', borderRadius: '12px', border: '1px solid #EFEFEF', padding: '16px 20px', boxShadow: '0 1px 6px rgba(0,0,0,0.05)' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '6px' }}>
                    <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#E8F5E9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', color: '#2E7D32', fontWeight: 600, fontFamily: 'sans-serif' }}>SL</div>
                    <div>
                      <p style={{ margin: 0, fontSize: '13px', fontWeight: 600, color: '#1a1a1a', fontFamily: "'TWK Lausanne', sans-serif" }}>Sara Lin</p>
                      <p style={{ margin: 0, fontSize: '11px', color: '#8C8C8C', fontFamily: "'TWK Lausanne', sans-serif" }}>Re: Q3 design system proposal</p>
                    </div>
                  </div>
                  <p style={{ margin: 0, fontSize: '13px', color: '#6B7280', fontFamily: "'TWK Lausanne', sans-serif", lineHeight: 1.5 }}>...the spacing tokens we finalized last sprint should carry over. I'd keep the 8pt grid as the base unit rather than switching to 4pt.</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', flexShrink: 0 }}>
                  <svg width="14" height="14" viewBox="0 0 20 20" fill="none"><path d="M5 5C5 3.89543 5.89543 3 7 3H13C14.1046 3 15 3.89543 15 5V15C15 16.1046 14.1046 17 13 17H7C5.89543 17 5 16.1046 5 15V5Z" stroke="#1a1a1a" strokeWidth="1.5"/><path d="M8 7H12M8 10H12M8 13H10" stroke="#1a1a1a" strokeWidth="1.5" strokeLinecap="round"/></svg>
                  <span style={{ fontSize: '12px', color: '#1a1a1a', fontFamily: "'TWK Lausanne', sans-serif", fontWeight: 500 }}>Bookmarked</span>
                </div>
              </div>
            </div>
          </div>

          {/* COLLECTIONS */}
          <div id="collections" style={{ marginTop: '56px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <span style={{ fontFamily: "'TWK Lausanne', 'ABC Diatype', 'Inter', sans-serif", fontSize: '17px', fontWeight: 300, color: '#8C8C8C' }}>Collections</span>
            <h2 className="moving-out-title" style={{ color: '#000', margin: 0, fontSize: '24px' }}>Organizing bookmarks across conversations</h2>
            <p className="new-hero-body" style={{ margin: 0, color: '#8C8C8C', lineHeight: 1.7, fontSize: '17px' }}>
              Useful bookmarks rarely come from just one conversation, so organizing them across chats felt like the natural next step.
            </p>
          </div>

          <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '32px' }}>
            {[
              { title: 'Exploring a more "playful" visual language for collections', body: 'I explored a few different visual directions for how collections could appear, ultimately landing on a layered card treatment that felt more representative of what a collection actually is.', content: (
                <>
                  <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle, #B8B8B8 1.5px, transparent 1.5px)', backgroundSize: '18px 18px', WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 70%)', maskImage: 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 70%)', pointerEvents: 'none' }} className="dot-wave" />
                  <img src={collectionsVariety} alt="" style={{ width: '70%', height: 'auto', display: 'block', position: 'relative', zIndex: 1 }} />
                </>
              )},
              { title: 'Introducing the Collections page', body: "The Collections page brings all of a user's collections together, making it easier to browse what they've created and quickly get back to the information they've saved.", content: (
                <>
                  <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle, #B8B8B8 1.5px, transparent 1.5px)', backgroundSize: '18px 18px', WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 70%)', maskImage: 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 70%)', pointerEvents: 'none' }} className="dot-wave" />
                  <img src={collectionsPage} alt="" style={{ width: '62%', height: 'auto', display: 'block', position: 'absolute', top: '36px', left: '19%' }} />
                </>
              )},
            ].map(({ title, body, content }, i) => (
              <div key={i} style={{ display: 'flex', gap: '28px', alignItems: 'stretch' }}>
                <div style={{ flex: '0 0 38%', aspectRatio: '1 / 1', backgroundColor: '#FFFFFF', border: '1px solid #EFEFEF', boxSizing: 'border-box', overflow: 'hidden', position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                  {content}
                </div>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', gap: '8px', paddingBottom: '4px' }}>
                  <h2 className="moving-out-title" style={{ color: '#000', margin: 0, fontSize: '24px' }}>{title}</h2>
                  <p className="new-hero-body" style={{ margin: 0, color: '#8C8C8C', lineHeight: 1.7, fontSize: '17px', maxWidth: '400px' }}>{body}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="new-hero-body" style={{ margin: '20px 0 0', color: '#8C8C8C', lineHeight: 1.7, fontSize: '17px' }}>
            Bookmarks can be grouped into collections without losing their conversational context, allowing users to organize related information while still knowing exactly where each bookmark came from.
          </p>

          <div style={{ width: '100%', marginTop: '20px', boxSizing: 'border-box', height: '560px', display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden', position: 'relative' }}>
            <img src={solutionBg3} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            <video src={finalizedFlowCollections} autoPlay loop muted playsInline style={{ height: '88%', width: 'auto', display: 'block', position: 'relative', zIndex: 1, borderRadius: '30px', clipPath: 'inset(0 0 0 1px round 30px)' }} />
          </div>

          {/* EXPANDING TO THE WEB */}
          <div id="web" style={{ marginTop: '56px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <span style={{ fontFamily: "'TWK Lausanne', 'ABC Diatype', 'Inter', sans-serif", fontSize: '17px', fontWeight: 300, color: '#8C8C8C' }}>Expanding to the Web</span>
            <h2 className="moving-out-title" style={{ color: '#000', margin: 0, fontSize: '24px' }}>Adapting the experience for web</h2>
            <p className="new-hero-body" style={{ margin: 0, color: '#8C8C8C', lineHeight: 1.7, fontSize: '17px' }}>
              Since much of ChatGPT's value is experienced on the web, I explored how bookmarks could integrate into the desktop experience and give users a natural way to access and revisit saved information.
            </p>
          </div>

          <div style={{ width: '100%', marginTop: '20px', backgroundColor: '#FFFFFF', border: '1px solid #EFEFEF', boxSizing: 'border-box', height: '560px', display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden', position: 'relative' }}>
            <video
              src={chatgptWalkthrough1}
              autoPlay
              loop
              muted
              playsInline
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </div>

          {/* DESIGN DECISION #1 */}
          <div style={{ marginTop: '56px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <h2 className="moving-out-title" style={{ color: '#000', margin: 0, fontSize: '24px' }}>Choosing the right modal structure</h2>
            <p className="new-hero-body" style={{ margin: 0, color: '#8C8C8C', lineHeight: 1.7, fontSize: '17px' }}>
              I explored different ways to structure the bookmark creation modal, considering how much information and organization to surface without making a simple save action feel unnecessarily complex.
            </p>
          </div>

          <div style={{ width: '100%', marginTop: '20px', backgroundColor: '#FFFFFF', border: '1px solid #EFEFEF', boxSizing: 'border-box', height: '560px', display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden', position: 'relative' }}>
            <img src={decision1} alt="" style={{ width: '85%', height: 'auto', display: 'block' }} />
          </div>

          {/* DESIGN DECISION #2 */}
          <div style={{ marginTop: '56px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <h2 className="moving-out-title" style={{ color: '#000', margin: 0, fontSize: '24px' }}>Making bookmark customization feel effortless</h2>
            <p className="new-hero-body" style={{ margin: 0, color: '#8C8C8C', lineHeight: 1.7, fontSize: '17px' }}>
              I explored how to present bookmark customization, giving users a lightweight way to personalize the color and icon without adding friction to the saving process.
            </p>
          </div>

          <div style={{ width: '100%', marginTop: '20px', backgroundColor: '#FFFFFF', border: '1px solid #EFEFEF', boxSizing: 'border-box', height: '560px', display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden', position: 'relative' }}>
            <img src={decision2} alt="" style={{ width: '67%', height: 'auto', display: 'block', maxHeight: '100%', objectFit: 'contain', marginLeft: '8%' }} />
          </div>

          {/* DESIGN DECISION #3 */}
          <div style={{ marginTop: '56px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <h2 className="moving-out-title" style={{ color: '#000', margin: 0, fontSize: '24px' }}>Making bookmarks accessible in context</h2>
            <p className="new-hero-body" style={{ margin: 0, color: '#8C8C8C', lineHeight: 1.7, fontSize: '17px' }}>
              I explored how to surface bookmark actions when users return to saved content, using a contextual tooltip to provide quick access without disrupting the conversation.
            </p>
          </div>

          <div style={{ width: '100%', marginTop: '20px', backgroundColor: '#FFFFFF', border: '1px solid #EFEFEF', boxSizing: 'border-box', height: '560px', display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden', position: 'relative' }}>
            <img src={decision3} alt="" style={{ width: '72%', height: 'auto', display: 'block', maxHeight: '100%', objectFit: 'contain' }} />
          </div>

          {/* REFLECTIONS */}
          <div id="reflections" style={{ marginTop: '56px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <span style={{ fontFamily: "'TWK Lausanne', 'ABC Diatype', 'Inter', sans-serif", fontSize: '17px', fontWeight: 300, color: '#8C8C8C' }}>Reflections</span>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '32px', alignItems: 'start' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <h2 className="moving-out-title" style={{ color: '#000', margin: 0, fontSize: '20px' }}>Think beyond the feature</h2>
                <p className="new-hero-body" style={{ margin: 0, color: '#8C8C8C', lineHeight: 1.7, fontSize: '17px' }}>
                  A feature doesn't exist in isolation, so I learned to think in systems and consider how it affects the rest of the product while making sure it feels native to the tool.
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <h2 className="moving-out-title" style={{ color: '#000', margin: 0, fontSize: '20px' }}>Design with engineering</h2>
                <p className="new-hero-body" style={{ margin: 0, color: '#8C8C8C', lineHeight: 1.7, fontSize: '17px' }}>
                  Working with design engineering revealed interactions and edge cases that are easy to overlook when designing only with static screens.
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <h2 className="moving-out-title" style={{ color: '#000', margin: 0, fontSize: '20px' }}>Do the homework first</h2>
                <p className="new-hero-body" style={{ margin: 0, color: '#8C8C8C', lineHeight: 1.7, fontSize: '17px' }}>
                  Research helped me understand what users actually needed, streamline the design process, and narrow down the potential solutions before investing heavily in one direction.
                </p>
              </div>
            </div>
          </div>

          <p className="new-hero-body" style={{ marginTop: '56px', color: '#8C8C8C', lineHeight: 1.7, fontSize: '17px', textAlign: 'center', maxWidth: '480px', margin: '56px auto 0' }}>
            Thank you for making it this far! Reach out to me at <a href="mailto:nitishgannu@gmail.com" style={{ color: '#555555', fontWeight: 400, textDecoration: 'none' }}>nitishgannu@gmail.com</a> if you want access to the full case study for this project!
          </p>

          <div style={{ height: '160px' }} />

        </div>
      </div>
    </div>
  );
}
