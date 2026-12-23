import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp, ArrowUpRight, Check, Copy, Mail, RotateCw } from 'lucide-react';
import BlueprintGrid from './BlueprintGrid';
import { XOJA_CONFIG } from '../data/content';
import { soundFX } from '../utils/sound';
import MacBook3D from './MacBook3D';
import { DesignFigmaBadgeIcon, TelegramBadgeIcon, WebCodeBadgeIcon } from './BrandIcons';

gsap.registerPlugin(ScrollTrigger);

export default function Laptop360Finale({ t, onScrollSection, onOpenContact, onBackTop }) {
  const sectionRef = useRef(null);
  const approachRef = useRef(0);
  const [spinTrigger, setSpinTrigger] = useState(0);
  const [selected, setSelected] = useState(['bot', 'web']);
  const [name, setName] = useState('');
  const [note, setNote] = useState('');
  const [copied, setCopied] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: '.gf-macbook-grid',
        start: 'top 96%',
        end: 'top 36%',
        scrub: true,
        onUpdate: (self) => {
          approachRef.current = self.progress;
        },
      });

      gsap.fromTo(
        '.gf-order-header',
        { x: -38, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.72,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.gf-order-header',
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        '.gf-order-panel',
        { x: 46, scale: 0.94, opacity: 0 },
        {
          x: 0,
          scale: 1,
          opacity: 1,
          duration: 0.78,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.gf-macbook-grid',
            start: 'top 84%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        '.gf-sig-top',
        { y: 36, opacity: 0, clipPath: 'inset(0 0 22% 0)' },
        {
          y: 0,
          opacity: 1,
          clipPath: 'inset(0 0 0% 0)',
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.gf-sig-footer',
            start: 'top 86%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const toggleMod = (id) => {
    soundFX.tap(560);
    setSelected((prev) =>
      prev.includes(id) ? (prev.length > 1 ? prev.filter((x) => x !== id) : prev) : [...prev, id]
    );
  };

  const chosen = t.contact.modules.filter((m) => selected.includes(m.id));
  const minDays = Math.max(3, chosen.reduce((acc, m) => acc + Math.floor(m.days * 0.75), 0));
  const maxDays = minDays + 2;
  const daysText = `${minDays}–${maxDays} ${t.contact.daysUnit}`;

  const brief = [
    t.contact.briefTitle,
    `${t.contact.briefClient}: ${name || '—'}`,
    `${t.contact.briefScope}: ${chosen.map((m) => m.label).join(' + ')}`,
    `${t.contact.briefTime}: ${daysText}`,
    `${t.contact.briefNote}: ${note || '—'}`,
  ].join('\n');

  const mailHref = `mailto:${XOJA_CONFIG.email}?subject=${encodeURIComponent(
    `XOJA Order: ${chosen.map((m) => m.label).join(' + ')}`
  )}&body=${encodeURIComponent(brief)}`;

  const handleCopy = async () => {
    soundFX.chime(660, 0.25);
    try {
      await navigator.clipboard.writeText(brief);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = mailHref;
    }
  };

  const handleCopyEmail = async () => {
    soundFX.chime(660, 0.22);
    try {
      await navigator.clipboard.writeText(XOJA_CONFIG.email);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${XOJA_CONFIG.email}`;
    }
  };

  return (
    <footer id="contact" className="gf-footer-section" ref={sectionRef}>
      <BlueprintGrid variant="dark" />
      {/* Gui Ferreira Curved Coral Architectural Wave Divider */}
      <div className="gf-coral-arch-top" aria-hidden="true">
        <svg viewBox="0 0 1440 86" preserveAspectRatio="none">
          <path d="M0,0 L1440,0 L1440,14 Q720,92 0,14 Z" fill="#f3efe6" />
          <path
            d="M0,14 Q720,92 1440,14"
            fill="none"
            stroke="#ff4d22"
            strokeWidth="5"
          />
        </svg>
      </div>

      <div className="container">
        {/* 4A: Order Intro + 360 Spin Trigger */}
        <div className="gf-order-header">
          <div>
            <span className="gf-eyebrow-dash" data-liquid="text">
              <i />
              {t.contact.eyebrow}
            </span>
            <h2 className="gf-split-display lg" data-liquid="text">
              <span className="gf-sans-block">{t.contact.titleBold}</span>{' '}
              <span className="gf-serif-coral">{t.contact.titleSerif}</span>
            </h2>
          </div>

          <div className="gf-spin-row">
            <span
              role="button"
              tabIndex={0}
              className="gf-hover-orbit-pill"
              data-liquid="btn"
              onMouseEnter={() => {
                soundFX.chime(660, 0.22);
                setSpinTrigger((n) => n + 1);
              }}
              onClick={() => {
                soundFX.chime(660, 0.22);
                setSpinTrigger((n) => n + 1);
              }}
            >
              <RotateCw size={14} />
              <span>{t.contact.spinBtn}</span>
            </span>
          </div>
        </div>

        {/* 4B: 3D MacBook Pro 360° + Architectural Hairline Order Composer */}
        <div className="gf-macbook-grid">
          <div className="gf-macbook-stage">
            <MacBook3D
              approachRef={approachRef}
              spinTrigger={spinTrigger}
              modules={chosen.map((m) => m.label)}
              daysText={daysText}
              clientName={name}
              note={note}
            />
          </div>

          <div className="gf-order-panel">
            <div className="gf-order-chips">
              {t.contact.modules.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  data-liquid="btn"
                  className={`gf-mod-chip ${selected.includes(m.id) ? 'is-on' : ''}`}
                  onClick={() => toggleMod(m.id)}
                >
                  {m.id === 'bot' && <TelegramBadgeIcon size={15} />}
                  {m.id === 'web' && <WebCodeBadgeIcon size={15} />}
                  {m.id === 'design' && <DesignFigmaBadgeIcon size={15} />}
                  <span>{m.label}</span>
                </button>
              ))}
            </div>

            <div className="gf-est-row">
              <span>{t.contact.est}</span>
              <strong>{daysText}</strong>
            </div>

            <div className="gf-order-fields">
              <input
                type="text"
                className="gf-dark-line-input"
                placeholder={t.contact.namePh}
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <textarea
                rows={3}
                className="gf-dark-line-input"
                placeholder={t.contact.notePh}
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </div>

            <pre className="gf-brief-box">{brief}</pre>

            <div className="gf-order-btns">
              <button
                type="button"
                className="gf-btn-coral"
                data-liquid="btn"
                onClick={handleCopy}
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                <span>{copied ? t.contact.copied : t.contact.copy}</span>
              </button>
              <a href={mailHref} className="gf-btn-outline" data-liquid="btn">
                <Mail size={16} />
                <span>{t.contact.emailBtn}</span>
              </a>
            </div>
          </div>
        </div>

        {/* 4C: Gui Ferreira Signature Footer Block + Rotating Stamp CTA */}
        <div className="gf-sig-footer">
          <div className="gf-sig-top">
            <div className="gf-sig-left">
              <span className="gf-sig-script">XOJA</span>
              <h3 className="gf-split-display md" data-liquid="text">
                <span className="gf-sans-block">{t.contact.footerStatementBold}</span>{' '}
                <span className="gf-serif-coral">{t.contact.footerStatementSerif}</span>
              </h3>
              <div className="gf-dual-ctas">
                <a
                  href={XOJA_CONFIG.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gf-btn-outline"
                  data-liquid="btn"
                >
                  github.com/xojadevbuild ↗
                </a>
              </div>
            </div>

            <button
              type="button"
              className="gf-stamp-cta"
              data-liquid="btn"
              onClick={() => {
                soundFX.chime(660, 0.25);
                onOpenContact?.();
              }}
              aria-label={t.intro.ctaPrimary}
            >
              <svg viewBox="0 0 180 180" className="gf-stamp-svg spin-slow" aria-hidden="true">
                <defs>
                  <path
                    id="xojaStampPath"
                    d="M90,90 m-68,0 a68,68 0 1,1 136,0 a68,68 0 1,1 -136,0"
                  />
                </defs>
                <text>
                  <textPath href="#xojaStampPath" startOffset="0%" textLength="410">
                    {t.contact.stampText}
                  </textPath>
                </text>
              </svg>
              <span className="gf-stamp-core">
                <ArrowUpRight size={22} />
              </span>
            </button>
          </div>

          <div className="gf-sig-links-grid">
            <div>
              <span className="gf-col-title">{t.contact.pagesTitle}</span>
              <ul>
                <li>
                  <button type="button" onClick={() => onScrollSection?.('#intro')}>
                    {t.nav.intro}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onScrollSection?.('#roadmap')}>
                    {t.nav.roadmap}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onScrollSection?.('#portfolio')}>
                    {t.nav.portfolio}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onScrollSection?.('#contact')}>
                    {t.nav.contact}
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <span className="gf-col-title">{t.contact.socialTitle}</span>
              <ul>
                <li>
                  <a href={XOJA_CONFIG.github} target="_blank" rel="noopener noreferrer">
                    GITHUB
                  </a>
                </li>
                <li>
                  <a href={XOJA_CONFIG.telegram} target="_blank" rel="noopener noreferrer">
                    TELEGRAM
                  </a>
                </li>
                <li>
                  <a href={`mailto:${XOJA_CONFIG.email}`}>EMAIL</a>
                </li>
              </ul>
            </div>
          </div>

          {/* Wellspin-inspired Giant Frosted Glass Display Email Sign-Off */}
          <div className="gf-giant-email-wrap">
            <button
              type="button"
              className="gf-giant-email"
              data-liquid="text"
              onClick={handleCopyEmail}
              title="Click to copy email"
            >
              <span>{emailCopied ? t.contact.copied : XOJA_CONFIG.email}</span>
            </button>
          </div>

          <div className="gf-sig-bottom">
            <span>{t.contact.copyright}</span>
            <button
              type="button"
              className="gf-back-top"
              data-liquid="btn"
              onClick={() => {
                soundFX.chime(587.33, 0.2);
                onBackTop?.();
              }}
            >
              <span>{t.contact.topBtn}</span>
              <ArrowUp size={14} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
