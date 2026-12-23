import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import BlueprintGrid from './BlueprintGrid';
import { DesignFigmaBadgeIcon, TelegramBadgeIcon, WebCodeBadgeIcon } from './BrandIcons';

gsap.registerPlugin(ScrollTrigger);

export default function IntroSection({ t, onOpenContact, onScrollRoadmap }) {
  const wrapRef = useRef(null);
  const portalRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (portalRef.current) {
        gsap.fromTo(
          portalRef.current,
          { scale: 0.82, rotate: -6, opacity: 0.9 },
          {
            scale: 1.08,
            rotate: 6,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: wrapRef.current,
              start: 'top top',
              end: 'bottom center',
              scrub: 0.7,
            },
          }
        );
      }

      gsap.fromTo(
        '.gf-hero-copy',
        { scale: 1, opacity: 1, y: 0 },
        {
          scale: 0.92,
          opacity: 0.25,
          y: -26,
          ease: 'none',
          scrollTrigger: {
            trigger: '.gf-hero',
            start: 'center 42%',
            end: 'bottom top',
            scrub: 0.6,
          },
        }
      );

      gsap.fromTo(
        '.gf-manifesto-inner',
        { opacity: 0, scale: 0.86, y: 36, clipPath: 'inset(14% 0% 14% 0%)' },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.gf-manifesto',
            start: 'top 84%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapRef}>
      {/* ACT 1A: Full-Bleed Architectural Hero + Orbital Portal */}
      <section id="intro" className="gf-hero">
        <BlueprintGrid variant="dark" />
        <div className="gf-hero-bg-media" aria-hidden="true">
          <img src="/images/studio-workspace.jpg" alt="" />
          <div className="gf-hero-scrim" />
        </div>

        <div className="container gf-hero-grid">
          <div className="gf-hero-copy">
            <span className="gf-eyebrow-dash" data-liquid="text">
              <i />
              <span className="gf-figma-select">
                XOJA
                <em className="gf-handle tl" />
                <em className="gf-handle tr" />
                <em className="gf-handle bl" />
                <em className="gf-handle br" />
                <small className="gf-dim-tag">{t.intro.badgeTag}</small>
              </span>
            </span>

            <h1 className="gf-hero-title" data-liquid="text">
              <span className="gf-sans-block">{t.intro.titleBold}</span>
              <span className="gf-serif-coral">{t.intro.titleSerif}</span>
            </h1>

            <div className="gf-hero-meta" data-liquid="text">
              <span className="gf-coral-rule" />
              <p>{t.intro.metricLine}</p>
            </div>

            <div className="gf-hero-stack">
              <span className="gf-stack-item is-figma lq-surface" data-liquid="card">
                <TelegramBadgeIcon size={16} />
                <span>{t.intro.pills[0].label}</span>
                <small className="gf-comp-dim">{t.intro.pills[0].dim}</small>
              </span>
              <span className="gf-stack-item is-figma lq-surface" data-liquid="card">
                <WebCodeBadgeIcon size={16} />
                <span>{t.intro.pills[1].label}</span>
                <small className="gf-comp-dim">{t.intro.pills[1].dim}</small>
              </span>
              <span className="gf-stack-item is-figma lq-surface" data-liquid="card">
                <DesignFigmaBadgeIcon size={16} />
                <span>{t.intro.pills[2].label}</span>
                <small className="gf-comp-dim">{t.intro.pills[2].dim}</small>
              </span>
            </div>

            <div className="gf-hero-actions">
              <button
                type="button"
                className="gf-btn-coral"
                data-liquid="btn"
                onClick={() => onOpenContact?.()}
              >
                {t.intro.ctaPrimary}
              </button>
              <button
                type="button"
                className="gf-btn-outline"
                data-liquid="btn"
                onClick={() => onScrollRoadmap?.()}
              >
                {t.intro.ctaSecondary}
              </button>
            </div>
          </div>

          {/* Gui-Inspired Circular Orbital Portal */}
          <div className="gf-hero-portal-col">
            <div className="gf-portal-stage" ref={portalRef} data-liquid="card">
              <div className="gf-portal-orbit-dash" aria-hidden="true" />
              <div className="gf-portal-orbit-coral" aria-hidden="true" />

              <svg
                viewBox="0 0 320 320"
                className="gf-portal-ring-svg spin-slow"
                aria-hidden="true"
              >
                <defs>
                  <path
                    id="xojaPortalCircle"
                    d="M160,160 m-136,0 a136,136 0 1,1 272,0 a136,136 0 1,1 -272,0"
                  />
                </defs>
                <text>
                  <textPath href="#xojaPortalCircle" startOffset="0%">
                    {t.intro.portalRing}
                  </textPath>
                </text>
              </svg>

              <div className="gf-portal-disc">
                <img src="/images/hero-sculpture.jpg" alt="XOJA Interactive Sculpture" />
                <span className="gf-portal-script" aria-hidden="true">
                  XOJA
                </span>
              </div>

              <span className="gf-portal-chip">{t.intro.portalCaption}</span>
            </div>
          </div>
        </div>

        {/* Bottom Dual-Track Ticker strip inside Hero Transition */}
        <div className="gf-hero-marquee" aria-hidden="true">
          <div className="gf-marquee-track">
            <span>{t.intro.portalRing.repeat(3)}</span>
            <span>{t.intro.portalRing.repeat(3)}</span>
          </div>
        </div>
      </section>

      {/* ACT 1B: Editorial Manifesto Band (Gui Ferreira dark center block) */}
      <section className="gf-manifesto">
        <BlueprintGrid variant="dark" />
        <div className="container gf-manifesto-inner">
          <span className="gf-micro-eyebrow" data-liquid="text">
            {t.intro.manifestoEyebrow}
          </span>

          <h2 className="gf-split-display lg" data-liquid="text">
            <span className="gf-sans-block">{t.intro.manifestoBold}</span>{' '}
            <span className="gf-serif-coral">{t.intro.manifestoSerif}</span>
          </h2>

          <p className="gf-serif-lead" data-liquid="text">
            {t.intro.manifestoSub}
          </p>
        </div>
      </section>
    </div>
  );
}
