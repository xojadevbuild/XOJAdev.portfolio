import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code2, ExternalLink, RefreshCw } from 'lucide-react';
import BlueprintGrid from './BlueprintGrid';
import { soundFX } from '../utils/sound';
import { DesignFigmaBadgeIcon, TelegramBadgeIcon, WebCodeBadgeIcon } from './BrandIcons';

gsap.registerPlugin(ScrollTrigger);

export default function RoadmapChoiceStage({ t, onOpenContact }) {
  const sectionRef = useRef(null);
  const statementRef = useRef(null);
  const explorerRef = useRef(null);

  const [loopNode, setLoopNode] = useState(0);
  const [selectedTrackId, setSelectedTrackId] = useState('bot');
  const [stageIdx, setStageIdx] = useState(0);
  const [typedChars, setTypedChars] = useState(0);

  const tracks = t.roadmap.tracks;
  const activeTrack = tracks.find((tr) => tr.id === selectedTrackId) || tracks[0];
  const stages = activeTrack.stages;
  const activeStage = stages[stageIdx] || stages[0];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.gf-about-portrait-card',
        { x: -48, opacity: 0, clipPath: 'inset(0 100% 0 0 round 18px)' },
        {
          x: 0,
          opacity: 1,
          clipPath: 'inset(0 0% 0 0 round 18px)',
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.gf-about-top',
            start: 'top 82%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        '.gf-about-lead',
        { x: 44, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.78,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.gf-about-top',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        '.gf-kpi-cell',
        { y: 34, scale: 0.9, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          stagger: 0.08,
          duration: 0.65,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.gf-kpi-bar',
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      if (statementRef.current) {
        gsap.fromTo(
          statementRef.current,
          { opacity: 0.25, scale: 0.92, y: 26 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: statementRef.current,
              start: 'top 86%',
              end: 'top 38%',
              scrub: 0.6,
            },
          }
        );
      }

      gsap.fromTo(
        '.gf-loop-strip',
        { scale: 0.95, opacity: 0, clipPath: 'inset(0 16% 0 16% round 16px)' },
        {
          scale: 1,
          opacity: 1,
          clipPath: 'inset(0 0% 0 0% round 16px)',
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.gf-loop-strip',
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        '.gf-duo-card',
        {
          x: (i) => (i === 0 ? -46 : i === 2 ? 46 : 0),
          y: (i) => (i === 1 ? 38 : 22),
          scale: 0.9,
          opacity: 0,
        },
        {
          x: 0,
          y: 0,
          scale: 1,
          opacity: 1,
          stagger: 0.09,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.gf-duo-row',
            start: 'top 82%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      if (explorerRef.current) {
        gsap.fromTo(
          explorerRef.current,
          { y: 40, scale: 0.94, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: explorerRef.current,
              start: 'top 86%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      gsap.fromTo(
        '.gf-deliv-cell',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.05,
          duration: 0.55,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.gf-deliverables-grid',
            start: 'top 88%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setLoopNode((prev) => (prev + 1) % t.roadmap.loopNodes.length);
    }, 1500);
    return () => clearInterval(id);
  }, [t.roadmap.loopNodes.length]);

  useEffect(() => {
    setTypedChars(0);
    const total = activeStage.code.length;
    const id = setInterval(() => {
      setTypedChars((prev) => {
        if (prev >= total) {
          clearInterval(id);
          return total;
        }
        return prev + 3;
      });
    }, 16);

    if (explorerRef.current) {
      gsap.fromTo(
        explorerRef.current,
        { scale: 0.96, opacity: 0.55 },
        { scale: 1, opacity: 1, duration: 0.38, ease: 'power3.out' }
      );
    }

    return () => clearInterval(id);
  }, [selectedTrackId, stageIdx, activeStage.code.length]);

  const handleSelectTrack = (id, silent = false) => {
    if (id === selectedTrackId) return;
    if (!silent) soundFX.chime(600, 0.22);
    setSelectedTrackId(id);
    setStageIdx(0);
  };

  const progressPct = Math.round(((stageIdx + 1) / stages.length) * 100);

  return (
    <section id="roadmap" className="gf-cream-section" ref={sectionRef}>
      <BlueprintGrid variant="light" />

      <div className="container">
        {/* 2A: About Lead + Portrait Cutout + 4-Column Hairline KPI Strip */}
        <div className="gf-about-top">
          <div className="gf-about-portrait-card" data-liquid="card">
            <img src="/images/studio-workspace.jpg" alt="XOJA Workspace" />
            <span className="gf-portrait-tag">{t.roadmap.eyebrow}</span>
          </div>

          <div className="gf-about-lead-col">
            <h2 className="gf-about-lead" data-liquid="text">
              {t.roadmap.aboutLead}
            </h2>

            <div className="gf-kpi-bar">
              {t.roadmap.kpis.map((kpi) => (
                <div key={kpi.label} className="gf-kpi-cell">
                  <span className="gf-kpi-prefix">{kpi.prefix}</span>
                  <div className="gf-kpi-num">
                    {kpi.value}
                    {kpi.suffix && <em>{kpi.suffix}</em>}
                  </div>
                  <span className="gf-kpi-label">{kpi.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 2B: Scroll-Highlight Architectural Statement */}
        <div className="gf-statement-block" ref={statementRef}>
          <span className="gf-micro-eyebrow dark" data-liquid="text">
            {t.roadmap.statementEyebrow}
          </span>
          <h3 className="gf-split-display lg light" data-liquid="text">
            <span className="gf-sans-block dark">{t.roadmap.statementBold}</span>{' '}
            <span className="gf-serif-coral">{t.roadmap.statementSerif}</span>
          </h3>
          <p className="gf-statement-sub">
            {t.roadmap.statementCtaNote}{' '}
            <button
              type="button"
              className="gf-inline-serif-link"
              data-liquid="btn"
              onClick={() => onOpenContact?.()}
            >
              {t.roadmap.statementCtaLink}
            </button>
          </p>
        </div>

        {/* 2C: Continuous Looping Pipeline Strip */}
        <div className="gf-loop-strip" data-liquid="card">
          <div className="gf-loop-head">
            <RefreshCw size={14} className="spin-icon" />
            <span>{t.roadmap.loopLabel}</span>
          </div>
          <div className="gf-loop-nodes">
            {t.roadmap.loopNodes.map((node, idx) => (
              <div key={node} className="gf-loop-item">
                <span
                  className={`gf-loop-pill ${loopNode === idx ? 'is-on' : ''}`}
                  data-liquid="btn"
                  onMouseEnter={() => {
                    setLoopNode(idx);
                    setStageIdx(idx % stages.length);
                  }}
                >
                  {node}
                </span>
                {idx < t.roadmap.loopNodes.length - 1 && (
                  <svg viewBox="0 0 42 16" className="gf-loop-arrow" aria-hidden="true">
                    <line x1="2" y1="8" x2="34" y2="8" className="gf-line-flow" />
                    <polyline points="29,3 36,8 29,13" className="gf-line-head" />
                  </svg>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* 2D: Gui Ferreira 3-Column Interactive Track Cards (Dark / Stone / Coral) */}
        <div className="gf-tracks-header">
          <h3 className="gf-split-display md light" data-liquid="text">
            <span className="gf-sans-block dark">{t.roadmap.themeHeadingBold}</span>{' '}
            <span className="gf-serif-coral">{t.roadmap.themeHeadingSerif}</span>
          </h3>
        </div>

        <div className="gf-duo-row">
          {tracks.map((tr) => {
            const expanded = tr.id === selectedTrackId;
            return (
              <button
                key={tr.id}
                type="button"
                aria-expanded={expanded}
                data-liquid="card"
                className={`gf-duo-card theme-${tr.theme} ${expanded ? 'is-expanded' : ''}`}
                onMouseEnter={() => handleSelectTrack(tr.id, true)}
                onClick={() => handleSelectTrack(tr.id)}
              >
                <div className="gf-duo-top">
                  <span className="gf-duo-num">{tr.num}</span>
                  <span className="gf-duo-icon">
                    {tr.id === 'bot' && <TelegramBadgeIcon size={22} />}
                    {tr.id === 'web' && <WebCodeBadgeIcon size={22} />}
                    {tr.id === 'combo' && <DesignFigmaBadgeIcon size={22} />}
                  </span>
                </div>

                <div className="gf-duo-mid">
                  <span className="gf-duo-badge">{tr.badge}</span>
                  <h4>{tr.title}</h4>
                  <p>{tr.subtitle}</p>
                </div>

                <div className="gf-duo-foot">
                  <span className="gf-duo-duration">{tr.duration}</span>
                  <div className="gf-duo-fan">
                    <img
                      src="/images/mediaplus-hero.png"
                      alt=""
                      className="fan-card c1"
                      aria-hidden="true"
                    />
                    <img
                      src="/images/mediaplus-catalog.png"
                      alt=""
                      className="fan-card c2"
                      aria-hidden="true"
                    />
                    <img src={tr.image} alt={tr.title} className="fan-card c3" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* 2E: Staged Explorer (Progress Bar + Typing Code + Product Preview) */}
        <div className="gf-staged-explorer" ref={explorerRef} data-liquid="card">
          <div className="gf-se-head">
            <div>
              <span className="gf-stage-pill">{activeStage.step}</span>
              <h4>{activeStage.title}</h4>
              <p>{activeStage.desc}</p>
            </div>

            <div className="gf-se-prog">
              <div className="gf-se-prog-meta">
                <span>
                  {stageIdx + 1} / {stages.length}
                </span>
                <span>{progressPct}%</span>
              </div>
              <div className="gf-se-prog-track">
                <div className="gf-se-prog-fill" style={{ width: `${progressPct}%` }} />
              </div>
            </div>
          </div>

          <div className="gf-se-tabs">
            {stages.map((st, idx) => (
              <button
                key={st.step}
                type="button"
                data-liquid="btn"
                className={`gf-se-tab ${idx === stageIdx ? 'is-on' : ''}`}
                onMouseEnter={() => setStageIdx(idx)}
                onClick={() => {
                  soundFX.tap(540 + idx * 45);
                  setStageIdx(idx);
                }}
              >
                {st.step}
              </button>
            ))}
          </div>

          <div className="gf-se-split">
            <div className="gf-code-pane">
              <div className="gf-pane-bar">
                <Code2 size={14} />
                <small>{activeStage.codeTitle}</small>
              </div>
              <pre className="gf-code-pre">
                <code>
                  {activeStage.code.slice(0, typedChars)}
                  <span className="code-caret">|</span>
                </code>
              </pre>
            </div>

            <div className="gf-preview-pane">
              <div className="gf-pane-bar light">
                <span className="dot" />
                <span className="dot" />
                <span className="dot" />
                <small>{activeStage.productLabel}</small>
                <ExternalLink size={12} style={{ marginLeft: 'auto' }} />
              </div>
              <div className="gf-prod-img">
                <img src={activeTrack.image} alt={activeTrack.title} />
              </div>
              <div className="gf-prod-foot">
                <strong>{activeTrack.title}</strong>
                <span>{activeTrack.duration}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 2F: Gui-Style 4-Column Hairline Deliverables Matrix */}
        <div className="gf-deliverables-block">
          <span className="gf-eyebrow-dash dark" data-liquid="text">
            <i />
            {t.roadmap.deliverablesLabel}
          </span>
          <div className="gf-deliverables-grid">
            {t.roadmap.deliverables.map((item) => (
              <div key={item.name} className="gf-deliv-cell">
                <h5>{item.name}</h5>
                <span>{item.meta}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
