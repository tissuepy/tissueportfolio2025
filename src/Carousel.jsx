import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

const AUTO_ADVANCE_MS = 3500;

import cornell1 from './assets/cornell1.JPEG';
import cornell2 from './assets/cornell2.jpg';
import miami1 from './assets/miami1.JPG';
import miami3 from './assets/miami3.jpg';
import florence from './assets/florence.jpg';

/* ── inlined from lab/spring ──────────────────────── */
/* ── one spring, for everything that settles ───────────────
   The maths was already on this bench twice, copied by hand:
   Humidity's wheel and Brightness's column both accumulate
   velocity toward a target, damp it, and snap when both the
   delta and the velocity fall under 0.02. Two copies is a
   coincidence; five would be a policy, so it comes out here
   before the elastic blocks are written against it.

   The two shipped copies are deliberately NOT refactored onto
   this. They work, they are tuned, and rewriting the innards
   of two live components to prove a point about duplication
   is how a good afternoon becomes a bad one. This is the one
   new code uses.

   Frames, not milliseconds. `dt` is expressed in sixtieths of
   a second and the damping is RAISED to it rather than
   multiplied by it, so a dropped frame decays the same amount
   of energy as the two frames it replaced. Multiplying is the
   version that makes a spring behave differently on a busy
   page, which is the hardest kind of bug to see.

   The loop parks itself the moment the value has settled.
   CLAUDE.md is not complimentary about the one permanent
   requestAnimationFrame already on this bench and there is no
   case for five more. */

/* 0..100 into the two numbers a spring actually has.

   50 is what Humidity and Brightness were tuned at, which is
   the rule every elastic knob on this bench follows — see
   lab/motion. Turn the panel to the middle and nothing has
   changed.

   Both ends have to be usable, which is what fixes the range:
   at 0 it is slow and heavy and still arrives, at 100 it is
   quick with a visible overshoot, and nowhere in between does
   it ring for longer than it takes to read. */
/* The pair is chosen by DAMPING RATIO and then written back
   as stiffness and decay, because the ratio is the thing a
   person is actually setting and the two numbers on their own
   do not say what they add up to.

     zeta = -ln(d) / (2 * sqrt(k))

   The first version of this ran 0.06..0.26 stiffness against
   0.93..0.74 decay, which reads as a sensible spread and is
   not one: it puts zeta between 0.15 and 0.16 across the
   WHOLE range, so every setting overshot by about sixty per
   cent and the knob only changed how fast it did it. Pull's
   return went 130px past its own resting position and lifted
   the content off the top of the card.

     0   → zeta ~0.85, heavy, arrives without a ring
     50  → zeta ~0.41, near where Humidity and Brightness sit
     100 → zeta ~0.20, lively, two visible rebounds

   Both ends shippable, which is the constraint that fixed the
   numbers rather than taste. */
const springOf = (tune) => ({
  /* stiffness: how hard it is pulled toward the target */
  k: 0.08 + (tune / 100) * 0.16,
  /* decay, per frame: how much of the velocity survives */
  d: 0.62 + (tune / 100) * 0.2,
});

/* Units matter. The snap threshold is absolute, so a caller
   works in pixels or in 0..100 — a spring driven over 0..1
   would be "settled" before it had visibly moved. */
function useSpring(target, tune = 50, instant = false) {
  const [at, setAt] = useState(target);
  const cur = useRef(target);
  const vel = useRef(0);
  const raf = useRef(0);

  useEffect(() => {
    if (instant) {
      cur.current = target;
      vel.current = 0;
      setAt(target);
      return;
    }
    const { k, d } = springOf(tune);
    let prev = 0;
    const tick = (t) => {
      const dt = prev ? clamp((t - prev) / 16.67, 0, 2.5) : 1;
      prev = t;
      vel.current += (target - cur.current) * k * dt;
      vel.current *= Math.pow(d, dt);
      cur.current += vel.current * dt;
      if (Math.abs(target - cur.current) < 0.02 && Math.abs(vel.current) < 0.02) {
        cur.current = target;
        vel.current = 0;
        setAt(target);
        raf.current = 0;
        return;
      }
      setAt(cur.current);
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf.current);
      raf.current = 0;
    };
    /* `tune` sits here beside `target` for the reason
       Brightness spells out: the loop closes over it, so
       without it a knob turned mid-flight would do nothing
       until something else restarted the effect. Restarting
       picks up from the refs, so it continues rather than
       snapping. */
  }, [target, tune, instant]);

  return at;
}

/* Read once, the way the wheel and the pill nav do. A
   preference, not a live input. */
const stillness = () =>
  typeof window !== "undefined" &&
  !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/* ── inlined from lab/motion ──────────────────────── */
/* How long it takes, slower to faster, as a multiplier on
   whatever the component's own tuned duration is. 0 is a
   little over half again as slow, 100 is two and a half times
   as fast, 50 is exactly 1. */
const rate = (speed) => 1.6 - (speed / 100) * 1.2;

/* SHOTS — the five about-page photographs */
const SHOTS = [
  { name: 'cornell1',   src: cornell1 },
  { name: 'cornell2',   src: cornell2 },
  { name: 'miami1',     src: miami1 },
  { name: 'miami3',     src: miami3 },
  { name: 'florence',   src: florence },
];

/* ══ Carousel ═════════════════════════════════════════════
   Cards on a turntable that drift at rest, give under the
   pointer, and can be swiped round.

   NOTHING EVER LEAVES THE FRAME, and that is the whole
   arrangement. This was a row twice — cards in a line, with
   the ones at the ends either dissolving into a mask or being
   cut by the edge of a box — and both are answers to the same
   question: what happens to a card when it runs out of block?
   A ring does not ask it. The cards go ROUND: out to one
   side, back and small, round to the other side, forward
   again. The furthest a card ever gets is the radius, which
   is a number this component chose, so there is no edge to
   treat and no box to put it in.

   IT IS THEREFORE ENDLESS. A row has a first card and a last
   one and has to decide what to do at each; a ring has
   neither, so the swipe never runs out and never rubber-bands.
   Swipe once and the front card shrinks and goes to the back
   while the next one comes forward — which is the motion he
   described, and it falls out of the geometry rather than
   being animated on top of it.

   THE ANGLE IS NOT TAKEN MODULO ANYTHING. `turn` counts up
   and down without limit and the angle is `(i - turn) * step`.
   Wrapping it to 0..360 would send a card the long way round
   the moment it crossed the seam, which is the one visible bug
   this arrangement can have — the same note the Pro sheet's
   reel carries, for the same reason.

   THREE MOTIONS, THREE ELEMENTS, ONE TRANSFORM EACH. The slot
   carries where the card is on the ring, the floater carries
   the drift, the card carries the tilt. They are nested rather
   than composed into one string because they are owned by
   three different things — the drag, a CSS animation and a
   pair of springs — and a single element cannot be written by
   three authors without one of them losing. */

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const mix = (a, b, t) => a + (b - a) * t;

/* the card is the PICTURES' own ratio, near enough — 160x226
   is 0.708 against their 2:3, so `cover` trims about six per
   cent off the height. These are photographs with nothing at
   their top or bottom edge, and the card reading as a card
   rather than as a slat is worth the last few rows. */
const CARD_W = 224;
const CARD_H = 270;

/* ── the frame, and it is only a frame ─────────────────────
   No box, no clip, no mask. Nothing here hides its overflow,
   which is what makes the next decision affordable.

   476x340 is the shipping ring plus about eighteen pixels of
   margin. */
const STAGE_W = 500;
const STAGE_H = 320;

const ORBIT = 154;
/* ── how much smaller the back of the ring is ──────────────
   Read as a percentage of the way to half size: 100 puts the
   card at the back at 0.5, which is where this sits. */
const DEPTH = 130;
const DEPTH_MAX = 150;
const CORNER = 20;
const FLOAT = 15;
const SINK = 50;
const SETTLE = 50;

/* ── how far back the ring leans ───────────────────────────
   A card at the back sits this much higher than one at the
   front. Scale alone says smaller, which the eye can read as
   further away OR as literally smaller; a card that also
   rides UP as it recedes is unmistakably going back. */
const LEAN = 38;

/* how many px of drag turn the ring one position */
const PULL = 140;

/* how far ahead of the release the throw looks, in ms of
   travel. It is what makes a short fast flick move a card. */
const TOSS = 150;
/* and how many it may skip. A flick can carry two; past that
   the ring blurs and you have lost your place on it. */
const MOST = 2;

const BASE = 620;

/* ── the pictures ARE the count ────────────────────────────
   It was a 3..6 knob while the cards were coloured faces,
   which is a knob you can only have when the cards carry
   nothing: with photographs, one more card than pictures has
   to be one of them a second time, and the same picture twice
   on one ring reads as a bug rather than as a setting. */
const N = SHOTS.length;

/* ── which one is at the front when it opens ───────────────
   BY NAME, not by index. Falls back to the middle of the
   ring if the name is not there. */
const FRONT = "cornell1";
const OPENS_ON = (() => {
  const i = SHOTS.findIndex((s) => s.name === FRONT);
  return i < 0 ? Math.floor((N - 1) / 2) : i;
})();

/* ── every card sits at its own angle ──────────────────────
   Numbers that are not a pattern: no two the same, no
   symmetry to spot, and they do not alternate. */
const ANGLE = [-4.2, 2.6, -1.4, 3.8, 1.7];

/* the drift's periods, deliberately awkward so no two cards
   are ever doing the same thing. */
const PERIOD = [4.7, 5.9, 6.7, 5.3, 7.1, 6.1];

/* ── where a card sits, given where the ring is ────────────
   ONE function, read by the first paint and by the drag both.
   The drag writes transforms straight to the nodes — a render
   per pointermove and the ring visibly trails the finger — so
   there are two callers, and if they were two pieces of code
   they would drift apart the first time the geometry changed.

   `f` is the whole of it: 1 at the front, 0 at the back. */
const spotOf = (i, turn, orbit, depth) => {
  const th = (i - turn) * ((Math.PI * 2) / N);
  const f = (Math.cos(th) + 1) / 2;
  return {
    x: Math.sin(th) * orbit,
    y: -(1 - f) * LEAN - 18,
    s: mix(1 - clamp(depth, 0, DEPTH_MAX) / 200, 1, f),
    /* ── paint order is a z-index, by hand ──────────────
       Everything here is 2D — scale and offset, not
       translateZ — so nothing sorts itself. */
    z: Math.round(f * 100),
  };
};

const write = (el, sp, angle) => {
  /* NO OPACITY IS WRITTEN HERE. The cards used to fade with
     distance, which meant dragging dimmed and lit every one of
     them — the whole block pulsed on a gesture that should
     only move things round. */
  el.style.transform = `translate(-50%, -50%) translate(${sp.x.toFixed(2)}px, ${sp.y.toFixed(2)}px) rotate(${angle}deg) scale(${sp.s.toFixed(4)})`;
  el.style.zIndex = String(sp.z);
};

const out = (t) => 1 - (1 - t) ** 4;

export function Carousel({
  /* how far out to the sides the ring reaches, in px */
  orbit = ORBIT,
  /* how much smaller the back of the ring is, 0..100 */
  depth = DEPTH,
  corner = CORNER,
  /* how much they drift at rest, 0..100 */
  float = FLOAT,
  /* how deep the pointer presses, 0..100 */
  sink = SINK,
  /* how quickly a swipe settles, 0..100 */
  settle = SETTLE,
  /* seconds for one whole turn of the ring — 0 is off */
  spin = 0,
} = {}) {
  const still = stillness();

  const slots = useRef([]);
  /* ── where the ring is, and it is a REF ──────────────────
     A continuous position in card-steps. It changes every
     frame of a drag, which is exactly the value that must not
     be state — React renders when a knob moves, the ring is
     painted. */
  const turn = useRef(OPENS_ON);
  const raf = useRef(0);
  const drag = useRef(null);
  const [held, setHeld] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeIdx, setActiveIdx] = useState(OPENS_ON);
  const autoRaf = useRef(0);
  const autoStart = useRef(null);

  const paint = useCallback(() => {
    slots.current.forEach((el, i) =>
      el && write(el, spotOf(i, turn.current, orbit, depth), ANGLE[i % ANGLE.length]));
  }, [orbit, depth]);

  /* placed on mount, and again whenever a knob changes the
     arithmetic under it */
  useLayoutEffect(paint, [paint]);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  /* ── auto-advance progress bar ───────────────────────────
     Runs a RAF loop tracking elapsed time. When the bar fills
     it advances the ring one step. Pauses while the user holds
     a drag. Resets whenever the ring moves. */
  useEffect(() => {
    if (held) {
      cancelAnimationFrame(autoRaf.current);
      autoStart.current = null;
      return;
    }
    const tick = (now) => {
      if (!autoStart.current) autoStart.current = now;
      const elapsed = now - autoStart.current;
      const p = Math.min(1, elapsed / AUTO_ADVANCE_MS);
      setProgress(p);
      if (p >= 1) {
        autoStart.current = null;
        goRef.current(1);
        setActiveIdx(i => (i + 1) % N);
        autoRaf.current = requestAnimationFrame(tick);
      } else {
        autoRaf.current = requestAnimationFrame(tick);
      }
    };
    autoStart.current = null;
    setProgress(0);
    autoRaf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(autoRaf.current);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [held]);

  /* ── the ring turning itself ─────────────────────────────
     Its own frame loop and its own handle, deliberately not
     `raf` — that one belongs to the settle after a swipe. */
  useEffect(() => {
    if (!spin || still || held) return;
    let id = 0;
    let prev = 0;
    const step = (t) => {
      /* N cards over `spin` seconds is one whole revolution */
      if (prev) turn.current += ((t - prev) / 1000) * (N / spin);
      prev = t;
      paint();
      id = requestAnimationFrame(step);
    };
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [spin, still, held, paint]);

  /* ── the settle ──────────────────────────────────────────
     Quart-out from wherever the ring currently is to a whole
     position. It reads its start from the live value rather
     than from where the drag began, so a second swipe during
     one turns the ring further instead of snapping it back. */
  const glide = (to) => {
    cancelAnimationFrame(raf.current);
    const from = turn.current;
    setActiveIdx(((to % N) + N) % N);
    autoStart.current = null;
    setProgress(0);
    if (still || from === to) {
      turn.current = to;
      paint();
      return;
    }
    const ms = BASE * rate(clamp(settle, 0, 100));
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / ms);
      turn.current = mix(from, to, out(p));
      paint();
      if (p < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  };

  const goRef = useRef(null);
  const go = (d) => glide(Math.round(turn.current) + d);
  goRef.current = go;

  const down = (e) => {
    cancelAnimationFrame(raf.current);
    drag.current = {
      x0: e.clientX, t0: turn.current, last: e.clientX,
      t: e.timeStamp, vx: 0, moved: false,
    };
    setHeld(true);
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* not a live pointer */ }
  };

  const move = (e) => {
    const g = drag.current;
    if (!g) return;
    const dx = e.clientX - g.x0;
    if (!g.moved && Math.abs(dx) > 3) g.moved = true;

    /* px per ms, smoothed against the previous reading so one
       jittery frame cannot fake a flick */
    const dt = Math.max(1, e.timeStamp - g.t);
    g.vx = (g.vx + (e.clientX - g.last) / dt) / 2;
    g.last = e.clientX;
    g.t = e.timeStamp;

    /* ── no rubber band, because there is no end ─────────
       A row had to give at its first and last card. A ring
       has neither, so the drag is a plain one-to-one. */
    turn.current = g.t0 - dx / PULL;
    paint();
  };

  const up = () => {
    const g = drag.current;
    if (!g) return;
    drag.current = null;
    setHeld(false);
    /* where it would come to rest if it kept going, capped so
       a hard flick cannot spin the ring past where you can
       follow it */
    const carry = clamp((-g.vx * TOSS) / PULL, -MOST, MOST);
    const to = Math.round(turn.current + carry);
    glide(to);
  };

  const key = (e) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    go(d);
  };

  const r = clamp(corner, 0, 40);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
    <div className="car" style={{ width: STAGE_W, height: STAGE_H }}>
      <div
        className="car-track"
        data-held={held}
        role="group"
        aria-label="Card carousel"
        aria-roledescription="carousel"
        tabIndex={0}
        onKeyDown={key}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
      >
        {SHOTS.map((shot, i) => (
          <div
            key={shot.name}
            ref={(el) => { slots.current[i] = el; }}
            className="car-slot"
            style={{ width: CARD_W, height: CARD_H }}
          >
            {/* ── the drift ─────────────────────────────────
                Its own element, so the keyframes own this
                transform outright and neither the ring nor the
                tilt ever writes it. The period is per card and
                the amplitudes are the knob. */}
            <div
              className="car-float"
              style={{
                /* at Float 0 the keyframes come off rather than
                   running at zero amplitude. */
                animationName: float <= 0 ? "none" : undefined,
                animationDuration: `${PERIOD[i % PERIOD.length]}s`,
                '--lift': `${((clamp(float, 0, 100) / 100) * 16).toFixed(2)}px`,
                '--sway': `${((clamp(float, 0, 100) / 100) * 1.4).toFixed(2)}deg`,
              }}
            >
              <Card
                shot={shot.src}
                corner={r}
                sink={sink}
                /* a card under a finger that is turning the
                   ring is not being pressed, it is being
                   carried */
                off={held || still}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
    {/* Segmented progress pills */}
    <div style={{ display: 'flex', gap: 5, alignItems: 'center', marginTop: -26 }}>
      {SHOTS.map((_, i) => (
        <div
          key={i}
          style={{
            width: 30, height: 4, borderRadius: 2,
            background: 'rgba(0,0,0,0.12)',
            overflow: 'hidden',
            position: 'relative',
          }}
        >
          {i === activeIdx && (
            <div style={{
              position: 'absolute',
              inset: 0,
              background: '#1a1a1a',
              transformOrigin: 'left center',
              transform: `scaleX(${progress})`,
            }} />
          )}
        </div>
      ))}
    </div>
    </div>
  );
}

/* ── one card, and the press is its own ───────────────────
   A component per card rather than a loop, because the tilt is
   a pair of springs and a hook cannot be called n times from
   the parent. It costs nothing at rest: a spring at its target
   runs no loop at all. */
function Card({ shot, corner, sink, off }) {
  const skin = useRef(null);
  const [pt, setPt] = useState({ x: 0, y: 0 });
  const [on, setOn] = useState(false);
  const still = stillness();

  /* ── the state, and there is only this ───────────────────
     Where the pointer is, as -1..1 on each axis, sprung. The
     spring is on the POSITION rather than on the rotation, so
     the transform and both gradients are three readings of one
     number instead of three things animating toward the same
     place. */
  const live = on && !off;
  const sx = useSpring(live ? pt.x : 0, 50, still);
  const sy = useSpring(live ? pt.y : 0, 50, still);
  const lit = useSpring(live ? 1 : 0, 50, still);

  const deep = clamp(sink, 0, 100) / 100;
  const max = deep * 13;
  /* IT SINKS, IT DOES NOT LIFT — the tilt card's rule. The
     point you are over goes AWAY and the far side comes up. */
  const rx = -sy * max;
  const ry = sx * max;

  /* the pointer in the card's own terms, as a PERCENTAGE */
  const px = ((sx + 1) / 2) * 100;
  const py = ((sy + 1) / 2) * 100;
  const dark = deep * 0.5 * lit;
  /* the rim is a hint, not a highlight */
  const rim = deep * 0.16 * lit;

  const track = (e) => {
    const el = skin.current;
    if (!el) return;
    const b = el.getBoundingClientRect();
    setPt({
      x: clamp(((e.clientX - b.left) / b.width) * 2 - 1, -1, 1),
      y: clamp(((e.clientY - b.top) / b.height) * 2 - 1, -1, 1),
    });
    setOn(true);
  };

  return (
    <div
      ref={skin}
      className="car-card"
      onPointerMove={track}
      /* `out` with a containment test rather than `leave` */
      onPointerOut={(e) => {
        const el = skin.current;
        const to = e.relatedTarget;
        if (!el || !to || !el.contains(to)) setOn(false);
      }}
      onPointerCancel={() => setOn(false)}
      style={{
        borderRadius: corner,
        backgroundImage: `url(${shot})`,
        /* translateZ FIRST, so the retreat is measured in the
           room's axes rather than in the card's own */
        transform: `translateZ(${(-10 * deep * lit).toFixed(2)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`,
        /* ── ONE SHADOW, AND IT DOES NOT MOVE ─────────────
           It tightened as the card sank, which is the honest
           physics, and on four cards it was four shadows
           resizing as the pointer crossed them. */
        boxShadow: "0 12px 28px -10px rgba(var(--shadow-rgb), 0.28)",
      }}
    >
      {/* the dent, and the rim opposite it */}
      <span
        className="car-sheen"
        aria-hidden="true"
        style={{
          borderRadius: corner,
          backgroundImage: `radial-gradient(44% 36% at ${px.toFixed(1)}% ${py.toFixed(1)}%, rgba(9, 14, 28, ${dark.toFixed(3)}) 0%, rgba(9, 14, 28, 0) 100%), radial-gradient(54% 44% at ${(100 - px).toFixed(1)}% ${(100 - py).toFixed(1)}%, rgba(255, 255, 255, ${rim.toFixed(3)}) 0%, rgba(255, 255, 255, 0) 100%), linear-gradient(135deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.06) 40%, rgba(255,255,255,0) 70%)`,
        }}
      />
    </div>
  );
}
