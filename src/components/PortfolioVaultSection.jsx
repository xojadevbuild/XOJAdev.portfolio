import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Layers, X } from 'lucide-react';
import BlueprintGrid from './BlueprintGrid';
import { soundFX } from '../utils/sound';

gsap.registerPlugin(ScrollTrigger);

export default function PortfolioVaultSection({ t, onOpenContact }) {
  const sectionRef = useRef(null);
  const chronoStageRef = useRef(null);
  const projects = t.portfolio.projects;
  const chronoSteps = t.portfolio.chronoSteps;

  const [activeIdx, setActiveIdx] = useState(0);
  const [chronoIdx, setChronoIdx] = useState(0);
  const [inspected, setInspected] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Dramatic Zoom-In -> Full -> Zoom-Out on Banner
      gsap.fromTo(
        '.gf-vault-banner-inner',
        { scale: 0.78, opacity: 0.15, clipPath: 'inset(14% 6% 14% 6%)' },
        {
          scale: 1,
          opacity: 1,
          clipPath: 'inset(0% 0% 0% 0%)',
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.gf-vault-banner',
            start: 'top 90%',
            end: 'center 52%',
            scrub: 0.65,
          },
        }
      );

      // Portfolio Cards directional Zoom-Up & Fade
      gsap.fromTo(
        '.gf-vault-card',
        {
          x: (i) => (i % 2 === 0 ? -24 : 24),
          y: (i) => (i % 2 === 0 ? 44 : 62),
          scale: 0.86,
          opacity: 0,
        },
        {
          x: 0,
          y: 0,
          scale: 1,
          opacity: 1,
          stagger: 0.09,
          duration: 0.78,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.gf-vault-grid',
            start: 'top 86%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // MediaPlus 3D & Chronology stage Zoom-In reveal
      gsap.fromTo(
        '.gf-chrono-shell',
        { scale: 0.88, opacity: 0, y: 42 },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.gf-chrono-shell',
            start: 'top 86%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        '.gf-belt-wrap',
        { scale: 0.9, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.gf-belt-section',
            start: 'top 88%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (chronoStageRef.current) {
      gsap.fromTo(
        chronoStageRef.current,
        { scale: 0.94, rotateY: -8, opacity: 0.45 },
        { scale: 1, rotateY: 0, opacity: 1, duration: 0.42, ease: 'power3.out' }
      );
    }
  }, [chronoIdx]);

  const activeProject = projects[activeIdx] || projects[0];
  const activeChrono = chronoSteps[chronoIdx] || chronoSteps[0];
  const progressPct = ((activeIdx + 1) / projects.length) * 100;

  const openProject = (proj, idx) => {
    soundFX.chime(600, 0.2);
    setActiveIdx(idx);
    setInspected(proj);
  };

  return (
    <section id="portfolio" className="gf-vault-section" ref={sectionRef}>
      {/* 3A: Full-Bleed Architectural Banner */}
      <div className="gf-vault-banner">
        <BlueprintGrid variant="dark" />
        <img src="/images/studio-workspace.jpg" alt="" className="gf-vault-banner-img" aria-hidden="true" />
        <div className="gf-vault-banner-scrim" aria-hidden="true" />
        <div className="container gf-vault-banner-inner">
          <h2 className="gf-split-display xl" data-liquid="text">
            <span className="gf-sans-block">{t.portfolio.bannerBold}</span>{' '}
            <span className="gf-serif-coral">{t.portfolio.bannerSerif}</span>
          </h2>
        </div>
      </div>

      {/* 3B: Moving Marquee Ribbon */}
      <div className="gf-vault-marquee-bar" aria-hidden="true">
        <div className="gf-marquee-track slow">
          <span>{t.portfolio.marquee.repeat(4)}</span>
          <span>{t.portfolio.marquee.repeat(4)}</span>
        </div>
      </div>

      {/* 3C: MediaPlus Flagship Ecosystem Vault */}
      <div className="gf-vault-stage">
        <BlueprintGrid variant="dark" />
        <div className="container">
          <div className="gf-vault-head">
            <span className="gf-eyebrow-dash" data-liquid="text">
              <i />
              {t.portfolio.vaultLabel}
            </span>
            <p className="gf-vault-hint" data-liquid="text">
              {t.portfolio.vaultHint}
            </p>
          </div>

          <div className="gf-vault-grid">
            {projects.map((proj, idx) => {
              const isActive = idx === activeIdx;
              return (
                <article
                  key={proj.id}
                  className={`gf-vault-card ${isActive ? 'is-active' : ''}`}
                  data-liquid="card"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => openProject(proj, idx)}
                >
                  <span className="gf-vault-ghost-num" aria-hidden="true">
                    {proj.num}
                  </span>

                  <div className="gf-vault-frame" style={{ '--card-accent': proj.accent }}>
                    <img src={proj.image} alt={proj.title} />
                    <span className="gf-vault-time-pill">{proj.timeline}</span>
                  </div>

                  <div className="gf-vault-card-body">
                    <span className="gf-vault-tag">{proj.tag}</span>
                    <h3 data-liquid="text">{proj.title}</h3>
                    <p>{proj.summary}</p>
                    <p className="gf-vault-hover-outcome">{proj.outcome}</p>
                    <div className="gf-vault-stack-row">
                      {proj.stack.map((st) => (
                        <span key={st} className="gf-stack-badge">
                          {st}
                        </span>
                      ))}
                    </div>
                    <span className="gf-vault-link">{t.portfolio.viewBtn}</span>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="gf-vault-progress-row">
            <span className="gf-mono-idx">{activeProject.num}</span>
            <div className="gf-vault-bar-track">
              <div className="gf-vault-bar-fill" style={{ width: `${progressPct}%` }} />
            </div>
            <span className="gf-mono-idx">0{projects.length}</span>
          </div>

          {/* 3C-2: MediaPlus Interactive 3D & Chronology Timeline Showcase */}
          <div className="gf-chrono-shell">
            <div className="gf-chrono-top">
              <div>
                <span className="gf-eyebrow-dash" data-liquid="text">
                  <i />
                  {t.portfolio.chronoEyebrow}
                </span>
                <h3 className="gf-split-display md" data-liquid="text">
                  <span className="gf-sans-block">{t.portfolio.chronoTitleBold}</span>{' '}
                  <span className="gf-serif-coral">{t.portfolio.chronoTitleSerif}</span>
                </h3>
              </div>
              <span className="gf-chrono-metric">
                <Layers size={14} /> {activeChrono.metric}
              </span>
            </div>

            <div className="gf-chrono-tabs">
              {chronoSteps.map((st, idx) => (
                <button
                  key={st.step}
                  type="button"
                  data-liquid="btn"
                  className={`gf-chrono-tab ${idx === chronoIdx ? 'is-on' : ''}`}
                  onMouseEnter={() => setChronoIdx(idx)}
                  onClick={() => {
                    soundFX.tap(580 + idx * 40);
                    setChronoIdx(idx);
                  }}
                >
                  <small>{st.step}</small>
                  <strong>{st.cardTag}</strong>
                </button>
              ))}
            </div>

            <div className="gf-chrono-3d-stage" ref={chronoStageRef} data-liquid="card">
              <div className="gf-chrono-info">
                <span className="gf-chrono-badge">{activeChrono.step}</span>
                <h4>{activeChrono.title}</h4>
                <p>{activeChrono.desc}</p>
              </div>
              <div className="gf-chrono-visual-3d">
                <img src={activeChrono.previewImage} alt={activeChrono.title} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3D: Dual-Row Stack & Capabilities Belt */}
      <div className="gf-belt-section">
        <BlueprintGrid variant="light" />
        <div className="container">
          <span className="gf-micro-eyebrow dark" data-liquid="text">
            {t.portfolio.beltLabel}
          </span>
        </div>

        <div className="gf-belt-wrap" aria-hidden="true">
          <div className="gf-belt-row top">
            <div className="gf-belt-track">
              {[...t.portfolio.beltTop, ...t.portfolio.beltTop].map((item, i) => (
                <span key={`bt-${i}`} className="gf-belt-item">
                  {item} <em>✦</em>
                </span>
              ))}
            </div>
          </div>

          <div className="gf-belt-row bottom">
            <div className="gf-belt-track reverse">
              {[...t.portfolio.beltBottom, ...t.portfolio.beltBottom].map((item, i) => (
                <span key={`bb-${i}`} className="gf-belt-item coral">
                  {item} <em>✦</em>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Project Architecture Modal */}
      {inspected && (
        <div
          className="gf-modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setInspected(null)}
        >
          <div className="gf-project-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="gf-modal-close"
              data-liquid="btn"
              onClick={() => setInspected(null)}
              aria-label={t.portfolio.closeBtn}
            >
              <X size={18} />
            </button>

            <div className="gf-pm-visual" style={{ '--card-accent': inspected.accent }}>
              <span className="gf-pm-num">{inspected.num}</span>
              <img src={inspected.image} alt={inspected.title} />
            </div>

            <div className="gf-pm-info">
              <span className="gf-vault-tag">{inspected.tag}</span>
              <h3>{inspected.title}</h3>
              <p className="gf-pm-summary">{inspected.summary}</p>
              <div className="gf-pm-outcome">
                <strong>Natija / Tizim:</strong>
                <p>{inspected.outcome}</p>
              </div>
              <div className="gf-vault-stack-row">
                {inspected.stack.map((st) => (
                  <span key={st} className="gf-stack-badge dark">
                    {st}
                  </span>
                ))}
              </div>
              <div className="gf-pm-foot">
                <span className="gf-pm-days">{inspected.timeline}</span>
                <div className="gf-pm-actions">
                  {inspected.liveUrl && (
                    <a
                      href={inspected.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="gf-pm-live-link"
                      data-liquid="btn"
                    >
                      <span>{t.portfolio.liveBtn || 'Live ↗'}</span>
                    </a>
                  )}
                  <button
                    type="button"
                    className="gf-btn-coral"
                    data-liquid="btn"
                    onClick={() => {
                      setInspected(null);
                      onOpenContact?.();
                    }}
                  >
                    <span>{t.intro.ctaPrimary}</span>
                    <ArrowUpRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
