import { useState, type PointerEvent } from 'react';
import { ArrowUpRight, RotateCw } from 'lucide-react';
import { PROFILE, SOCIAL_LINKS } from '../data/portfolio';

export function DeveloperIdCard() {
  const [photoIdx, setPhotoIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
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

  const handleLeave = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = '';
  };

  return (
    <div className="lanyard-stage" aria-label="Interactive developer ID card">
      <div className="lanyard-rig">
        <div className="lanyard-strap" aria-hidden="true" />
        <div className="lanyard-clip" aria-hidden="true" />

        <div
          className="id-tilt-shell"
          onPointerMove={handleMove}
          onPointerLeave={handleLeave}
          onClick={() => setFlipped((f) => !f)}
          role="button"
          tabIndex={0}
          aria-pressed={flipped}
          aria-label="Developer ID card. Activate to flip."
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

            {/* Back Face (Vermilion accent, straight from recording!) */}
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

              <div
                className="id-back-links"
                onClick={(e) => e.stopPropagation()}
              >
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

      <div className="id-controls">
        <span className="id-hint">Hover to tilt · Click to flip</span>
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
