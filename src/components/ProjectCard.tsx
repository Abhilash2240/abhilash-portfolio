import { ArrowUpRight, Code2 } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
}

const POSTER_THEMES = [
  'poster-theme-accent',
  'poster-theme-dark',
  'poster-theme-paper',
  'poster-theme-cream',
  'poster-theme-dark',
] as const;

const POSTER_LABELS = [
  <>No. <em>01</em></>,
  <>AI <em>02</em></>,
  <>NLP <em>03</em></>,
  <>MDM <em>04</em></>,
  <>APP <em>05</em></>,
];

export function ProjectCard({ project, index }: ProjectCardProps) {
  const theme = POSTER_THEMES[index % POSTER_THEMES.length];

  return (
    <article className="project-poster-card reveal-item">
      <div className={`poster-art ${theme}`} aria-hidden="true">
        <svg className="poster-orbit-svg" viewBox="0 0 220 220" fill="none">
          <circle cx="110" cy="110" r="88" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="110" cy="110" rx="102" ry="40" transform="rotate(-24 110 110)" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="110" cy="110" r="18" fill="currentColor" />
        </svg>

        <div className="poster-art-top">
          <span>{project.index} / 05</span>
          {project.badge ? (
            <span className="poster-badge">{project.badge}</span>
          ) : (
            <span className="poster-badge">{project.stack[0]}</span>
          )}
        </div>

        <div className="poster-glyph">{POSTER_LABELS[index] ?? project.index}</div>

        <div className="poster-steps">
          {project.diagramSteps.slice(0, 3).map((step) => (
            <span className="poster-step-chip" key={step.label}>
              {step.label}
            </span>
          ))}
        </div>
      </div>

      <div className="poster-body">
        <div className="poster-head">
          <h3 className="poster-name">{project.name}</h3>
          {project.badge && <span className="hero-tag-pill">{project.badge}</span>}
        </div>

        <p className="poster-tagline">{project.tagline}</p>
        <p className="poster-desc">{project.description}</p>

        {project.metrics && (
          <div className="poster-metrics" aria-label={`${project.name} key figures`}>
            {project.metrics.map((m) => (
              <div className="poster-metric" key={m.label}>
                <strong>{m.value}</strong>
                <span>{m.label}</span>
              </div>
            ))}
          </div>
        )}

        <div className="poster-stack" aria-label="Technology stack">
          {project.stack.map((tech) => (
            <span className="stack-chip" key={tech}>
              {tech}
            </span>
          ))}
        </div>

        <div className="poster-actions">
          {project.liveUrl && (
            <a
              className="btn btn-dark btn-sm"
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
            >
              <span>Live Demo</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
          <a
            className="btn btn-outline btn-sm"
            href={project.codeUrl}
            target="_blank"
            rel="noreferrer"
          >
            <Code2 size={15} aria-hidden="true" />
            <span>View Code</span>
          </a>
        </div>
      </div>
    </article>
  );
}
