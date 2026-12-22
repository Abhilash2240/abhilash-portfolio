import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  GitPullRequestClosed,
  Menu,
  X,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  EXPERIENCE,
  OPEN_SOURCE,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  SOCIAL_LINKS,
} from './data/portfolio';
import { DeveloperIdCard } from './components/DeveloperIdCard';
import { ProjectCard } from './components/ProjectCard';
import { ContactForm } from './components/ContactForm';

gsap.registerPlugin(ScrollTrigger);

const NAV = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
] as const;

const MARQUEE_ITEMS = [
  { text: 'PYTHON', outline: false },
  { text: 'FASTAPI', outline: true },
  { text: 'AI AGENTS', outline: false },
  { text: 'POSTGRESQL', outline: true },
  { text: 'SENTENCE-BERT', outline: false },
  { text: 'AUTOMATION', outline: true },
];

const TECH_TICKER = [
  'Python',
  'FastAPI',
  'PostgreSQL',
  'SQLite',
  'Node.js',
  'Sentence-BERT',
  'Gemini API',
  'OpenRouter',
  'Docker',
  'Pytest',
  'Playwright',
  'AWS',
  'Azure',
];

const PILLARS = [
  {
    num: '01',
    title: 'Backend',
    desc: 'FastAPI, REST APIs, Node.js, SQLite and PostgreSQL built with clear validation.',
  },
  {
    num: '02',
    title: 'AI / ML',
    desc: 'RAG, Sentence-BERT embeddings, AI agents, Gemini API and OpenRouter workflows.',
  },
  {
    num: '03',
    title: 'Foundations',
    desc: 'Strong grounding in DSA, OOP, SQL and applied machine learning.',
  },
];

export function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('top');
  const [heroPhotoIdx, setHeroPhotoIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (progressRef.current) {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        const pct = h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
        progressRef.current.style.transform = `scaleX(${pct.toFixed(4)})`;
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    NAV.forEach(({ href }) => {
      const el = document.getElementById(href.slice(1));
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
        tl.from('.hero-top-meta', { y: 12, opacity: 0, duration: 0.45 })
          .from(
            '.hero-line-inner',
            { yPercent: 112, opacity: 0, duration: 0.78, stagger: 0.08 },
            '-=0.25'
          )
          .from('.hero-intro > *', { y: 18, opacity: 0, duration: 0.5, stagger: 0.07 }, '-=0.4')
          .from('.hero-portrait-wrap', { y: 28, opacity: 0, scale: 0.96, duration: 0.72 }, '-=0.6');

        gsap.to('.hero-orbit', {
          y: 70,
          rotate: 18,
          ease: 'none',
          scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
        });

        gsap.utils.toArray<HTMLElement>('.reveal-item').forEach((el) => {
          gsap.from(el, {
            y: 30,
            opacity: 0,
            duration: 0.72,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: el, start: 'top 86%', once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>('.stagger-grid').forEach((grid) => {
          const cards = grid.querySelectorAll('.stagger-card');
          if (!cards.length) return;
          gsap.from(cards, {
            y: 22,
            opacity: 0,
            duration: 0.58,
            stagger: 0.07,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: grid, start: 'top 84%', once: true },
          });
        });
      }, rootRef);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div ref={rootRef}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      {/* ==================== HEADER ==================== */}
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#top" aria-label={`${PROFILE.name} home`}>
            <span className="brand-mark" aria-hidden="true">
              {PROFILE.initials}
            </span>
            <span>ABHILASH</span>
          </a>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={active === item.href.slice(1) ? 'active' : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a className="header-cta" href="#contact">
            <span className="live-dot" aria-hidden="true" />
            <span>Open for roles</span>
          </a>

          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        <div className="scroll-progress" ref={progressRef} aria-hidden="true" />
      </header>

      {menuOpen && (
        <div className="mobile-drawer" id="mobile-nav">
          <nav aria-label="Mobile navigation">
            {NAV.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                <span>{item.label}</span>
                <ArrowRight size={17} aria-hidden="true" />
              </a>
            ))}
            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeFilename}
              onClick={() => setMenuOpen(false)}
            >
              <span>Download Resume</span>
              <Download size={17} aria-hidden="true" />
            </a>
          </nav>
        </div>
      )}

      <main id="main">
        {/* ==================== HERO ==================== */}
        <section className="hero" id="top" aria-label="Introduction">
          <div className="hero-orbit" aria-hidden="true" />
          <div className="container">
            <div className="hero-top-meta">
              <span>(01) PORTFOLIO — 2027</span>
              <span>
                BACKEND &amp; AI/ML · INDEX 001{' '}
                <span className="hero-sparkle" aria-hidden="true">
                  ✦
                </span>
              </span>
              <span>WARANGAL, IN</span>
            </div>

            <div className="hero-stage">
              <h1 className="hero-mega" aria-label="Build. Deploy. Scale.">
                <span className="hero-line" aria-hidden="true">
                  <span className="hero-line-inner">BUILD.</span>
                </span>
                <span className="hero-line hero-line-2" aria-hidden="true">
                  <span className="hero-line-inner">DEPLOY.</span>
                </span>
                <span className="hero-line hero-line-3" aria-hidden="true">
                  <span className="hero-line-inner">SCALE.</span>
                </span>
              </h1>

              <div className="hero-bottom-grid">
                <div className="hero-intro">
                  <span className="hero-tag-pill">Code + AI</span>
                  <h2 className="hero-statement">
                    I build backends &amp; AI that refuse to be <em>ordinary.</em>
                  </h2>
                  <p className="hero-copy">
                    {PROFILE.name} — {PROFILE.role}. B.Tech CSE undergraduate at{' '}
                    {PROFILE.education.institution} ({PROFILE.education.period}).
                  </p>
                  <div className="hero-actions">
                    <a className="btn btn-dark" href="#projects">
                      <span>View Projects</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </a>
                    <a className="btn btn-outline" href="#contact">
                      <span>Contact</span>
                    </a>
                    <a
                      className="btn btn-outline"
                      href={PROFILE.resumePath}
                      download={PROFILE.resumeFilename}
                    >
                      <Download size={15} aria-hidden="true" />
                      <span>Download Resume</span>
                    </a>
                  </div>
                </div>

                <div className="hero-portrait-wrap">
                  <div className="hero-portrait-card">
                    {heroPhotoIdx < PROFILE.photoSources.length ? (
                      <img
                        src={PROFILE.photoSources[heroPhotoIdx]}
                        alt={PROFILE.name}
                        referrerPolicy="no-referrer"
                        onError={() => setHeroPhotoIdx((i) => i + 1)}
                      />
                    ) : (
                      <div
                        className="hero-portrait-fallback"
                        role="img"
                        aria-label={`${PROFILE.name} portrait placeholder`}
                      >
                        {PROFILE.initials}
                      </div>
                    )}
                  </div>
                  <div className="hero-portrait-meta" aria-hidden="true">
                    CGPA {PROFILE.education.cgpa} · CSE &rsquo;27
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== MARQUEE RIBBON ==================== */}
        <div className="marquee-band" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map((dup) => (
              <div className="marquee-group" key={dup}>
                {MARQUEE_ITEMS.map((item) => (
                  <span key={`${dup}-${item.text}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '28px' }}>
                    <span className={item.outline ? 'marquee-outline' : undefined}>
                      {item.text}
                    </span>
                    <span className="marquee-star">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* ==================== ABOUT + HANGING FLIPPABLE ID CARD ==================== */}
        <section className="section" id="about">
          <div className="container">
            <div className="section-meta">(02) ABOUT — {PROFILE.name}</div>

            <div className="about-layout">
              <div className="reveal-item">
                <h2 className="about-title">
                  A little
                  <em>about me.</em>
                </h2>

                <p className="about-lead">{PROFILE.about}</p>

                <div className="about-edu-row">
                  <span>Education</span>
                  <p>
                    {PROFILE.education.degree}, {PROFILE.education.institution}{' '}
                    ({PROFILE.education.period}) · CGPA {PROFILE.education.cgpa}
                  </p>
                </div>

                <div className="pillars-grid stagger-grid">
                  {PILLARS.map((p) => (
                    <div className="pillar-card stagger-card" key={p.num}>
                      <span className="pillar-num">{p.num}</span>
                      <h3>{p.title}</h3>
                      <p>{p.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="reveal-item">
                <DeveloperIdCard />
              </div>
            </div>
          </div>
        </section>

        {/* ==================== FEATURED PROJECTS ==================== */}
        <section className="section section-divider" id="projects">
          <div className="container">
            <div className="work-header reveal-item">
              <div>
                <div className="section-meta">(03) SELECTED WORK — 5 PROJECTS</div>
                <h2 className="work-title">
                  Featured <em>Projects.</em>
                </h2>
              </div>
              <a
                className="btn btn-outline btn-sm"
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
              >
                <span>All on GitHub</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>

            <div className="projects-stack">
              {PROJECTS.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* ==================== SKILLS + TECH TICKER ==================== */}
        <section className="section section-divider" id="skills">
          <div className="container">
            <div className="section-meta">(04) SKILLS — CORE STACK</div>
            <h2 className="work-title reveal-item" style={{ marginBottom: '36px' }}>
              Tools &amp; <em>craft.</em>
            </h2>

            <div className="skills-grid stagger-grid">
              {SKILL_GROUPS.map((group, idx) => (
                <div className="skill-box stagger-card" key={group.category}>
                  <div className="skill-box-head">
                    <h3>{group.category}</h3>
                    <span className="skill-index">0{idx + 1}</span>
                  </div>
                  <div className="skill-pills">
                    {group.items.map((item) => (
                      <span className="skill-pill" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="tech-ticker" aria-hidden="true">
            <div className="tech-ticker-track">
              {[0, 1].map((dup) => (
                <div className="tech-ticker-group" key={dup}>
                  {TECH_TICKER.map((t) => (
                    <span key={`${dup}-${t}`}>{t}</span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== EXPERIENCE ==================== */}
        <section className="section" id="experience">
          <div className="container">
            <div className="section-meta">(05) EXPERIENCE</div>
            <h2 className="work-title reveal-item" style={{ marginBottom: '32px' }}>
              Hackathons &amp; <em>internships.</em>
            </h2>

            <div className="exp-list stagger-grid">
              {EXPERIENCE.map((item) => (
                <article
                  className="exp-row stagger-card"
                  key={`${item.organization}-${item.title}`}
                >
                  <div>
                    <div className="exp-year">{item.year}</div>
                    <div className="exp-org">{item.organization}</div>
                  </div>
                  <div style={{ display: 'grid', gap: '8px' }}>
                    <h3>{item.title}</h3>
                    <p>{item.summary}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== OPEN SOURCE ==================== */}
        <section className="section section-divider" id="open-source">
          <div className="container">
            <div className="section-meta">(06) OPEN SOURCE</div>

            <article className="oss-banner reveal-item">
              <div className="oss-head">
                <div className="oss-title">
                  <GitPullRequestClosed size={22} aria-hidden="true" />
                  <span>
                    {OPEN_SOURCE.repo} <span style={{ color: 'var(--muted)' }}>/ {OPEN_SOURCE.reference}</span>
                  </span>
                </div>
                <span className="oss-status">{OPEN_SOURCE.status}</span>
              </div>
              <p style={{ color: 'var(--ink-2)', maxWidth: '64ch' }}>{OPEN_SOURCE.summary}</p>
              <div>
                <a
                  className="btn btn-outline btn-sm"
                  href={OPEN_SOURCE.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>View Pull Request</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </article>
          </div>
        </section>

        {/* ==================== CERTIFICATIONS ==================== */}
        <section className="section section-divider" id="certifications">
          <div className="container">
            <div className="section-meta">(07) CERTIFICATIONS</div>

            <div className="certs-grid stagger-grid">
              {CERTIFICATIONS.map((cert) => (
                <article className="cert-item stagger-card" key={cert.title}>
                  <span className="cert-tag">{cert.code}</span>
                  <h3>{cert.title}</h3>
                  <p>{cert.issuer}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ==================== DARK CONTACT FOOTER ==================== */}
      <footer className="contact-dark" id="contact">
        <div className="container">
          <div className="contact-dark-grid">
            <div className="reveal-item">
              <div className="section-meta">GET IN TOUCH</div>
              <a className="contact-email-big" href={`mailto:${PROFILE.email}`}>
                {PROFILE.email}
              </a>
              <div>
                <button
                  type="button"
                  className="dark-copy-btn"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                >
                  {copied ? <Check size={13} /> : <Copy size={13} />}
                  <span>{copied ? 'Email copied' : 'Copy email'}</span>
                </button>
              </div>

              <div className="dark-socials">
                {SOCIAL_LINKS.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                ))}
                <a href={PROFILE.resumePath} download={PROFILE.resumeFilename}>
                  <span>Download Resume</span>
                  <Download size={14} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="reveal-item">
              <ContactForm />
            </div>
          </div>

          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
            </span>
            <button
              type="button"
              className="to-top-dark"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <span>Back to top</span>
              <ArrowUp size={13} aria-hidden="true" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
