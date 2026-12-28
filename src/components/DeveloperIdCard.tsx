import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { ArrowUpRight, RotateCw } from 'lucide-react';
import { PROFILE, SOCIAL_LINKS } from '../data/portfolio';

const BASE_STRAP = 76;
const DRAG_THRESHOLD = 6;

export function DeveloperIdCard() {
  const [photoIdx, setPhotoIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const strapRef = useRef<HTMLDivElement>(null);
  const pulledRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);

  const stateRef = useRef({
    dragging: false,
    moved: false,
    pointerId: -1,
    startX: 0,
    startY: 0,
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    raf: 0,
  });

  const applyTransform = (x: number, y: number) => {
    const strapLen = Math.max(40, Math.hypot(x, BASE_STRAP + y));
    const angleRad = Math.atan2(-x, BASE_STRAP + y);
    const angleDeg = (angleRad * 180) / Math.PI;

    if (strapRef.current) {
      strapRef.current.style.height = `${strapLen.toFixed(1)}px`;
      strapRef.current.style.transform = `rotate(${angleDeg.toFixed(2)}deg)`;
    }
    if (pulledRef.current) {
      const cardSwing = angleDeg * 0.7;
      pulledRef.current.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${cardSwing.toFixed(2)}deg)`;
    }
  };

  const resetTransforms = () => {
    if (strapRef.current) {
      strapRef.current.style.height = '';
      strapRef.current.style.transform = '';
    }
    if (pulledRef.current) {
      pulledRef.current.style.transform = '';
    }
  };

  const startSpringBack = () => {
    const s = stateRef.current;
    cancelAnimationFrame(s.raf);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      s.x = 0;
      s.y = 0;
      s.vx = 0;
      s.vy = 0;
      resetTransforms();
      return;
    }

    const stiffness = 0.16;
    const damping = 0.76;

    const tick = () => {
      s.vx = (s.vx - s.x * stiffness) * damping;
      s.vy = (s.vy - s.y * stiffness) * damping;
      s.x += s.vx;
      s.y += s.vy;

      applyTransform(s.x, s.y);

      if (
        Math.abs(s.x) > 0.25 ||
        Math.abs(s.y) > 0.25 ||
        Math.abs(s.vx) > 0.25 ||
        Math.abs(s.vy) > 0.25
      ) {
        s.raf = requestAnimationFrame(tick);
      } else {
        s.x = 0;
        s.y = 0;
        s.vx = 0;
        s.vy = 0;
        resetTransforms();
      }
    };

    s.raf = requestAnimationFrame(tick);
  };

  useEffect(() => {
    const s = stateRef.current;
    return () => cancelAnimationFrame(s.raf);
  }, []);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    // Allow clicking social links on the back face without starting a drag
    if ((e.target as HTMLElement).closest('a')) return;
    if (e.button !== 0 && e.pointerType === 'mouse') return;

    const s = stateRef.current;
    cancelAnimationFrame(s.raf);
    s.dragging = true;
    s.moved = false;
    s.pointerId = e.pointerId;
    s.startX = e.clientX - s.x;
    s.startY = e.clientY - s.y;
    s.vx = 0;
    s.vy = 0;

    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    if (tiltRef.current) tiltRef.current.style.transform = '';
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const s = stateRef.current;

    if (s.dragging && e.pointerId === s.pointerId) {
      const rawX = e.clientX - s.startX;
      const rawY = e.clientY - s.startY;

      if (Math.hypot(rawX, rawY) > DRAG_THRESHOLD) {
        s.moved = true;
      }

      // Soft rubber-band resistance so pulling feels physical
      const nx = Math.tanh(rawX / 115) * 115;
      const ny =
        rawY >= 0 ? Math.tanh(rawY / 145) * 150 : Math.tanh(rawY / 45) * 18;

      s.vx = nx - s.x;
      s.vy = ny - s.y;
      s.x = nx;
      s.y = ny;
      applyTransform(nx, ny);
      return;
    }

    // Gentle hover 3D tilt when not dragging
    if (
      e.pointerType !== 'mouse' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `rotateX(${(-py * 12).toFixed(2)}deg) rotateY(${(px * 12).toFixed(2)}deg)`;
  };

  const finishDrag = (e: PointerEvent<HTMLDivElement>) => {
    const s = stateRef.current;
    if (!s.dragging || e.pointerId !== s.pointerId) return;

    s.dragging = false;
    setIsDragging(false);

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    if (!s.moved) {
      // Quick click/tap flips the card
      setFlipped((f) => !f);
      resetTransforms();
      s.x = 0;
      s.y = 0;
    } else {
      startSpringBack();
    }
  };

  const handleLeave = (e: PointerEvent<HTMLDivElement>) => {
    if (!stateRef.current.dragging) {
      e.currentTarget.style.transform = '';
    }
  };

  return (
    <div className="lanyard-stage" aria-label="Interactive developer ID card">
      <div className={`lanyard-rig${isDragging ? ' is-dragging' : ''}`}>
        <div className="lanyard-strap" ref={strapRef} aria-hidden="true" />
        <div className="lanyard-pulled" ref={pulledRef}>
          <div className="lanyard-clip" aria-hidden="true" />

          <div
            ref={tiltRef}
            className="id-tilt-shell"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finishDrag}
            onPointerCancel={finishDrag}
            onPointerLeave={handleLeave}
            role="button"
            tabIndex={0}
            aria-pressed={flipped}
            aria-label="Developer ID card. Drag to pull, click or press Enter to flip."
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setFlipped((f) => !f);
              }
            }}
          >
            <div className={`id-flip-inner${flipped ? ' flipped' : ''}`}>
              {/* Front Face */}
              <div className="id-face id-front">
                <div>
                  <div className="id-punch" aria-hidden="true" />
                  <div className="id-top-strip">
                    <span>{PROFILE.name.split(' ')[1]} · DEV</span>
                    <span style={{ color: 'var(--accent)' }}>● 2027</span>
                  </div>
                </div>

                <div className="id-front-photo">
                  {photoIdx < PROFILE.photoSources.length ? (
                    <img
                      src={PROFILE.photoSources[photoIdx]}
                      alt={PROFILE.name}
                      draggable={false}
                      referrerPolicy="no-referrer"
                      onError={() => setPhotoIdx((i) => i + 1)}
                    />
                  ) : (
                    <div
                      className="id-front-monogram"
                      role="img"
                      aria-label={`${PROFILE.name} initials placeholder`}
                    >
                      {PROFILE.initials}
                    </div>
                  )}
                </div>

                <div className="id-front-info">
                  <h3>{PROFILE.name}</h3>
                  <p className="id-front-role">{PROFILE.role}</p>
                  <div className="id-front-foot">
                    <span>SR University</span>
                    <span>{PROFILE.shortLocation}</span>
                  </div>
                </div>
              </div>

              {/* Back Face (Vermilion accent) */}
              <div className="id-face id-back">
                <div>
                  <div className="id-punch" aria-hidden="true" />
                  <div className="id-top-strip">
                    <span>ID // BACK</span>
                    <span>CGPA {PROFILE.education.cgpa}</span>
                  </div>
                </div>

                <p className="id-back-quote">
                  &ldquo;Build it clean. Test it well. Keep a human in the loop.&rdquo;
                </p>

                <div className="id-back-links">
                  {SOCIAL_LINKS.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="id-controls">
        <span className="id-hint">Pull &amp; drag · Click to flip</span>
        <button
          type="button"
          className="flip-btn"
          onClick={() => setFlipped((f) => !f)}
        >
          <RotateCw size={13} aria-hidden="true" />
          <span>Flip card</span>
        </button>
      </div>
    </div>
  );
}
