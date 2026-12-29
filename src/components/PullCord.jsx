import { useEffect, useRef, useState, useCallback } from "react";
import { useTheme } from "../hooks/useTheme";

/**
 * PullCord — hanging-cord theme switch (desktop only; mobile uses Navbar button).
 * Physics sleep once the cord settles at rest so idle pages run zero rAF loops.
 */
const SVG_W = 190;
const SVG_H = 380;
const AX = SVG_W - 32;
const AY = 0;
const N = 9;
const SEG = 22;
const REST_Y = AY + (N - 1) * SEG; // 176px
const TRIGGER = 42;
const FOCAL = 340;

const GRAV = 0.45;
const FRIC = 0.982;
const ITER = 10;

function createInitialNodes() {
  return Array.from({ length: N }, (_, i) => ({
    x: AX,
    y: AY + i * SEG,
    z: 0,
    ox: AX,
    oy: AY + i * SEG,
    oz: 0,
  }));
}

function project(p) {
  const s = FOCAL / (FOCAL + p.z);
  return { x: AX + (p.x - AX) * s, y: AY + p.y * s, s };
}

export default function PullCord() {
  const { theme, toggleTheme } = useTheme();

  const nodesRef = useRef(createInitialNodes());
  const isDragRef = useRef(false);
  const primedRef = useRef(false);
  const dTRef = useRef({ x: AX, y: REST_Y, z: 0 });
  const lastPRef = useRef({ x: 0, y: 0 });
  const downTimeRef = useRef(0);
  const svgRef = useRef(null);
  const rafRef = useRef(null);
  const animRafRef = useRef(null);
  const calmFramesRef = useRef(0);
  const wakeRef = useRef(() => {});

  const [pts, setPts] = useState(() =>
    Array.from({ length: N }, (_, i) => ({ x: AX, y: AY + i * SEG, z: 0 }))
  );
  const [isPrimed, setIsPrimed] = useState(false);
  const [interacted, setInteracted] = useState(false);

  const toSVG = useCallback((cx, cy) => {
    const svg = svgRef.current;
    if (!svg) return { x: cx, y: cy };
    const ctm = svg.getScreenCTM();
    if (!ctm) return { x: cx, y: cy };
    const pt = svg.createSVGPoint();
    pt.x = cx;
    pt.y = cy;
    return pt.matrixTransform(ctm.inverse());
  }, []);

  useEffect(() => {
    let isDisposed = false;

    const tick = () => {
      if (isDisposed) return;

      const ns = nodesRef.current;
      let maxDelta = 0;

      // Verlet integration
      for (let i = 1; i < ns.length; i += 1) {
        if (isDragRef.current && i === ns.length - 1) {
          ns[i].x = dTRef.current.x;
          ns[i].ox = dTRef.current.x;
          ns[i].y = dTRef.current.y;
          ns[i].oy = dTRef.current.y;
          ns[i].z = dTRef.current.z;
          ns[i].oz = dTRef.current.z;
          continue;
        }
        const vx = (ns[i].x - ns[i].ox) * FRIC;
        const vy = (ns[i].y - ns[i].oy) * FRIC;
        const vz = (ns[i].z - ns[i].oz) * FRIC;
        ns[i].ox = ns[i].x;
        ns[i].oy = ns[i].y;
        ns[i].oz = ns[i].z;
        ns[i].x += vx;
        ns[i].y += vy + GRAV;
        ns[i].z += vz;
        const delta = Math.abs(vx) + Math.abs(vy) + Math.abs(vz);
        if (delta > maxDelta) maxDelta = delta;
      }

      // Jakobsen distance constraints
      for (let it = 0; it < ITER; it += 1) {
        ns[0].x = AX;
        ns[0].y = AY;
        ns[0].z = 0;

        for (let i = 0; i < ns.length - 1; i += 1) {
          const a = ns[i];
          const b = ns[i + 1];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dz = b.z - a.z;
          const dist = Math.hypot(dx, dy, dz) || 0.0001;
          const diff = ((dist - SEG) / dist) * 0.5;
          const cx = dx * diff;
          const cy = dy * diff;
          const cz = dz * diff;

          if (i === 0) {
            b.x -= cx * 2;
            b.y -= cy * 2;
            b.z -= cz * 2;
          } else if (isDragRef.current && i + 1 === ns.length - 1) {
            a.x += cx * 2;
            a.y += cy * 2;
            a.z += cz * 2;
            b.x = dTRef.current.x;
            b.y = dTRef.current.y;
            b.z = dTRef.current.z;
          } else {
            a.x += cx;
            a.y += cy;
            a.z += cz;
            b.x -= cx;
            b.y -= cy;
            b.z -= cz;
          }
        }

        ns[0].x = AX;
        ns[0].y = AY;
        ns[0].z = 0;
      }

      const tail = ns[ns.length - 1];
      const nextPrimed = tail.y > REST_Y + TRIGGER;
      if (nextPrimed !== primedRef.current) {
        primedRef.current = nextPrimed;
        setIsPrimed(nextPrimed);
      }

      // Check if cord has settled at rest so we can sleep rAF
      if (!isDragRef.current && maxDelta < 0.04) {
        calmFramesRef.current += 1;
      } else {
        calmFramesRef.current = 0;
      }

      if (calmFramesRef.current >= 24) {
        const resting = createInitialNodes();
        nodesRef.current = resting;
        setPts(resting.map((p) => ({ x: p.x, y: p.y, z: p.z })));
        rafRef.current = null;
        return;
      }

      setPts(ns.map((p) => ({ x: p.x, y: p.y, z: p.z })));
      rafRef.current = requestAnimationFrame(tick);
    };

    wakeRef.current = () => {
      if (isDisposed) return;
      calmFramesRef.current = 0;
      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    return () => {
      isDisposed = true;
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      if (animRafRef.current !== null) {
        cancelAnimationFrame(animRafRef.current);
        animRafRef.current = null;
      }
    };
  }, []);

  const runAnimatedPull = useCallback(() => {
    if (animRafRef.current !== null) {
      cancelAnimationFrame(animRafRef.current);
      animRafRef.current = null;
    }

    isDragRef.current = true;
    dTRef.current = { x: AX, y: REST_Y, z: 0 };
    wakeRef.current();

    let startMs = null;
    const pullY = REST_Y + 60;

    const animStep = (now) => {
      if (startMs === null) startMs = now;
      const t = Math.min((now - startMs) / 160, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      dTRef.current.y = REST_Y + (pullY - REST_Y) * ease;

      if (t < 1) {
        animRafRef.current = requestAnimationFrame(animStep);
      } else {
        animRafRef.current = null;
        toggleTheme();
        isDragRef.current = false;
        primedRef.current = false;
        setIsPrimed(false);
        const ns = nodesRef.current;
        for (let i = 1; i < ns.length; i += 1) {
          const f = i / (ns.length - 1);
          ns[i].oy = ns[i].y + 4.5 * f;
        }
        wakeRef.current();
      }
    };

    animRafRef.current = requestAnimationFrame(animStep);
  }, [toggleTheme]);

  const onDown = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore pointer capture errors
    }

    if (animRafRef.current !== null) {
      cancelAnimationFrame(animRafRef.current);
      animRafRef.current = null;
    }

    isDragRef.current = true;
    primedRef.current = false;
    setIsPrimed(false);
    setInteracted(true);
    downTimeRef.current = performance.now();
    lastPRef.current = { x: e.clientX, y: e.clientY };
    wakeRef.current();
  }, []);

  const onMove = useCallback(
    (e) => {
      if (!isDragRef.current) return;

      if (e.shiftKey) {
        const dy = e.clientY - lastPRef.current.y;
        dTRef.current.z = Math.max(-150, Math.min(180, dTRef.current.z - dy * 1.8));
      } else {
        const sp = toSVG(e.clientX, e.clientY);
        const dxA = sp.x - AX;
        dTRef.current.x =
          AX + Math.sign(dxA) * 96 * (1 - Math.exp(-Math.abs(dxA) / 72));

        if (sp.y < REST_Y) {
          const up = REST_Y - sp.y;
          dTRef.current.y = Math.max(AY + 8, REST_Y - 76 * (1 - Math.exp(-up / 60)));
        } else {
          const dn = sp.y - REST_Y;
          dTRef.current.y = REST_Y + 104 * (1 - Math.exp(-dn / 80));
        }
      }

      lastPRef.current = { x: e.clientX, y: e.clientY };
      wakeRef.current();
    },
    [toSVG]
  );

  const onUp = useCallback(
    (e) => {
      if (!isDragRef.current) return;
      try {
        e.currentTarget?.releasePointerCapture?.(e.pointerId);
      } catch {
        // Ignore pointer release errors
      }

      const elapsed = performance.now() - downTimeRef.current;
      const tail = nodesRef.current[nodesRef.current.length - 1];
      const totalMov = Math.abs(tail.y - REST_Y);

      if (elapsed < 260 && totalMov < 12) {
        runAnimatedPull();
        return;
      }

      isDragRef.current = false;
      if (primedRef.current) {
        toggleTheme();
      }
      primedRef.current = false;
      setIsPrimed(false);
      dTRef.current.z = 0;
      wakeRef.current();
    },
    [runAnimatedPull, toggleTheme]
  );

  const onWheel = useCallback((e) => {
    if (!isDragRef.current) return;
    e.preventDefault();
    dTRef.current.z = Math.max(-150, Math.min(180, dTRef.current.z - e.deltaY * 0.4));
    wakeRef.current();
  }, []);

  const onKeyDown = useCallback(
    (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault();
      setInteracted(true);
      runAnimatedPull();
    },
    [runAnimatedPull]
  );

  const proj = pts.map(project);
  const tailP = proj[proj.length - 1];
  const prevP = proj[proj.length - 2] ?? { x: tailP.x, y: tailP.y - SEG };
  const segAngle = Math.atan2(tailP.y - prevP.y, tailP.x - prevP.x) * (180 / Math.PI) - 90;
  const kScale = Math.max(0.6, Math.min(1.4, tailP.s));
  const strokeW = (2 * tailP.s).toFixed(2);

  const cordPath = proj.reduce((acc, p, i) => {
    if (i === 0) return `M ${p.x.toFixed(2)} ${p.y.toFixed(2)}`;
    const prev = proj[i - 1];
    const mx = ((prev.x + p.x) / 2).toFixed(2);
    const my = ((prev.y + p.y) / 2).toFixed(2);
    return `${acc} Q ${prev.x.toFixed(2)} ${prev.y.toFixed(2)}, ${mx} ${my}`;
  }, "");

  const isDark = theme === "dark";
  // Neutral cord and bead; stroke switches to cobalt ink accent when pulled past trigger
  const cordColor = isDark ? "#7f899c" : "#64748b";
  const labelColor = isDark ? "#9aa3b5" : "#475569";
  const primedStroke = isDark ? "#58a6ff" : "#0969da";

  return (
    <aside
      aria-label="Theme switcher pull cord"
      className="hidden md:block fixed top-0 right-6 lg:right-10 z-40 pointer-events-none select-none"
      style={{ width: SVG_W, height: SVG_H }}
    >
      <svg
        ref={svgRef}
        width={SVG_W}
        height={SVG_H}
        viewBox={`0 0 ${SVG_W} ${SVG_H}`}
        overflow="visible"
        className="block"
      >
        <defs>
          <radialGradient id="pc-knob" cx="36%" cy="32%" r="65%" fx="30%" fy="25%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="45%" stopColor="#eef0f5" />
            <stop offset="82%" stopColor="#cbd2df" />
            <stop offset="100%" stopColor="#7f899c" />
          </radialGradient>

          <filter id="pc-shadow" x="-60%" y="-60%" width="220%" height="220%">
            <feDropShadow dx="0" dy="1.5" stdDeviation="2" floodColor="rgba(0,0,0,0.32)" />
          </filter>
        </defs>

        <path
          d={cordPath}
          fill="none"
          stroke={cordColor}
          strokeWidth={strokeW}
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <g
          transform={`translate(${tailP.x.toFixed(2)},${tailP.y.toFixed(2)}) scale(${kScale.toFixed(3)})`}
          className="pointer-events-auto cursor-grab active:cursor-grabbing rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-400 light:focus-visible:outline-primary-600"
          style={{ touchAction: "none" }}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          onWheel={onWheel}
          onKeyDown={onKeyDown}
          role="button"
          tabIndex={0}
          aria-pressed={!isDark}
          aria-label={`Switch to ${isDark ? "light" : "dark"} mode. Drag or press Enter.`}
        >
          <circle cx={0} cy={10} r={28} fill="transparent" />
          <rect
            x="-2"
            y={-14}
            width="4"
            height="7"
            rx="1.5"
            fill="#64748b"
            transform={`rotate(${segAngle.toFixed(1)})`}
          />
          <circle
            cx="0"
            cy="0"
            r={8.5}
            fill="url(#pc-knob)"
            stroke={isPrimed ? primedStroke : "#7f899c"}
            strokeWidth={isPrimed ? "1.6" : "0.9"}
            filter="url(#pc-shadow)"
          />
          <circle cx="-2.4" cy="-2.4" r="2" fill="#ffffff" opacity="0.85" />
        </g>
      </svg>

      {/* Quiet mono hint */}
      <div
        aria-hidden="true"
        className="absolute pointer-events-none flex items-center gap-1.5"
        style={{
          top: REST_Y - 12,
          right: SVG_W - AX + 14,
          opacity: interacted ? 0 : 0.9,
          transition: "opacity 0.3s cubic-bezier(0.22, 1, 0.36, 1)",
          transform: `translateY(${Math.max(0, (tailP.y - REST_Y) * 0.3).toFixed(1)}px)`,
        }}
      >
        <span
          className="font-mono text-[11px] font-medium whitespace-nowrap"
          style={{ color: labelColor }}
        >
          Pull cord
        </span>
      </div>
    </aside>
  );
}
