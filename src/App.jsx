import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { Globe, Menu, Volume2, VolumeX, X } from 'lucide-react';
import { COPY, XOJA_CONFIG } from './data/content';
import { soundFX } from './utils/sound';
import LiquidCursor from './components/LiquidCursor';
import IntroSection from './components/IntroSection';
import RoadmapChoiceStage from './components/RoadmapChoiceStage';
import PortfolioVaultSection from './components/PortfolioVaultSection';
import Laptop360Finale from './components/Laptop360Finale';
import ContactModal from './components/ContactModal';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [lang, setLang] = useState(() => localStorage.getItem('xoja_lang') || 'uz');
  const [soundOn, setSoundOn] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [headerLight, setHeaderLight] = useState(false);
  const [activeSection, setActiveSection] = useState('#intro');
  const [langOpen, setLangOpen] = useState(false);
  const langGroupRef = useRef(null);
  const lenisRef = useRef(null);

  useEffect(() => {
    if (!langOpen) return undefined;
    const onOutside = (e) => {
      if (langGroupRef.current && !langGroupRef.current.contains(e.target)) {
        setLangOpen(false);
      }
    };
    window.addEventListener('pointerdown', onOutside);
    return () => window.removeEventListener('pointerdown', onOutside);
  }, [langOpen]);

  const t = COPY[lang] || COPY.uz;

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.08,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Switch fixed header ink cleanly over cream vs charcoal bands
    const st = ScrollTrigger.create({
      trigger: '#roadmap',
      start: 'top 60px',
      end: 'bottom 60px',
      onEnter: () => setHeaderLight(true),
      onLeave: () => setHeaderLight(false),
      onEnterBack: () => setHeaderLight(true),
      onLeaveBack: () => setHeaderLight(false),
    });

    // Track active section cleanly for both top nav & slide-out drawer
    const sectionTriggers = ['#intro', '#roadmap', '#portfolio', '#contact'].map((secId) =>
      ScrollTrigger.create({
        trigger: secId,
        start: 'top 45%',
        end: 'bottom 45%',
        onEnter: () => setActiveSection(secId),
        onEnterBack: () => setActiveSection(secId),
      })
    );

    return () => {
      st.kill();
      sectionTriggers.forEach((tr) => tr.kill());
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  const scrollToSection = (selector) => {
    soundFX.tap(600);
    setMenuOpen(false);
    const el = document.querySelector(selector);
    if (!el) return;
    if (lenisRef.current) lenisRef.current.scrollTo(el);
    else el.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const savedPref = localStorage.getItem('xoja_sound');
    if (savedPref === 'off') return undefined;

    const unlockAmbient = (e) => {
      // Avoid overriding an explicit mute click on the toggle button itself
      if (e.target?.closest?.('.gf-sound-toggle')) return;
      soundFX.setEnabled(true);
      setSoundOn(true);
      localStorage.setItem('xoja_sound', 'on');
      window.removeEventListener('pointerdown', unlockAmbient);
      window.removeEventListener('keydown', unlockAmbient);
    };

    window.addEventListener('pointerdown', unlockAmbient, { passive: true });
    window.addEventListener('keydown', unlockAmbient, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', unlockAmbient);
      window.removeEventListener('keydown', unlockAmbient);
      soundFX.stopAmbient();
    };
  }, []);

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    soundFX.setEnabled(next);
    localStorage.setItem('xoja_sound', next ? 'on' : 'off');
  };

  const cycleLang = () => {
    const order = ['uz', 'ru', 'en'];
    const next = order[(order.indexOf(lang) + 1) % order.length];
    soundFX.tap(540);
    setLang(next);
    localStorage.setItem('xoja_lang', next);
  };

  const navItems = [
    { id: '#intro', label: t.nav.intro },
    { id: '#roadmap', label: t.nav.roadmap },
    { id: '#portfolio', label: t.nav.portfolio },
    { id: '#contact', label: t.nav.contact },
  ];

  return (
    <div className="gf-shell">
      <LiquidCursor />

      {/* Gui-Ferreira Top Architectural Navigation */}
      <header className={`gf-nav ${headerLight ? 'is-on-light' : 'is-on-dark'}`}>
        <div className="gf-nav-inner">
          <div className="gf-nav-left">
            <button
              type="button"
              className="gf-menu-btn"
              data-liquid="btn"
              onClick={() => {
                soundFX.tap(560);
                setMenuOpen(true);
              }}
              aria-label={t.nav.menuLabel}
            >
              <Menu size={16} />
            </button>

            <button
              type="button"
              className="gf-brand-script"
              data-liquid="btn"
              onClick={() => scrollToSection('#intro')}
            >
              XOJA
            </button>
          </div>

          <nav className="gf-nav-links" aria-label="Primary navigation">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                data-liquid="btn"
                className={activeSection === item.id ? 'is-active' : ''}
                onClick={() => scrollToSection(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="gf-nav-right">
            <div
              ref={langGroupRef}
              className={`gf-lang-click-group ${langOpen ? 'is-open' : ''}`}
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                className="gf-lang-current"
                data-liquid="btn"
                aria-expanded={langOpen}
                onClick={() => {
                  soundFX.tap(540);
                  setLangOpen((o) => !o);
                }}
              >
                <Globe size={14} />
                <span>{lang.toUpperCase()}</span>
              </button>
              {langOpen && (
                <div className="gf-lang-drawer">
                  {['uz', 'ru', 'en'].map((c) => (
                    <button
                      key={c}
                      type="button"
                      data-liquid="btn"
                      className={lang === c ? 'is-on' : ''}
                      onClick={() => {
                        soundFX.tap(560);
                        setLang(c);
                        localStorage.setItem('xoja_lang', c);
                        setLangOpen(false);
                      }}
                    >
                      {c.toUpperCase()}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              className={`gf-icon-toggle gf-sound-toggle ${soundOn ? 'is-playing' : ''}`}
              data-liquid="btn"
              onClick={toggleSound}
              aria-pressed={soundOn}
              aria-label="Ambient musiqa va ovoz"
              title={soundOn ? 'Musiqani o‘chirish' : 'Ambient musiqani yoqish'}
            >
              {soundOn ? <Volume2 size={14} /> : <VolumeX size={14} />}
              {soundOn && (
                <span className="gf-eq-bars" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
              )}
            </button>

            <a
              href={XOJA_CONFIG.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="gf-handle-link"
              data-liquid="btn"
            >
              {XOJA_CONFIG.handle}
            </a>

            <button
              type="button"
              className="gf-btn-coral nav-cta"
              data-liquid="btn"
              onClick={() => {
                soundFX.chime(620, 0.2);
                setContactOpen(true);
              }}
            >
              {t.nav.cta}
            </button>
          </div>
        </div>
      </header>

      {/* Slide-out Left Editorial Menu Drawer (matching Gui Ferreira overlay) */}
      {menuOpen && (
        <div className="gf-drawer-backdrop" onClick={() => setMenuOpen(false)}>
          <aside className="gf-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="gf-drawer-head">
              <span>{t.nav.menuLabel}</span>
              <button
                type="button"
                className="gf-drawer-close"
                data-liquid="btn"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
              >
                <X size={18} />
              </button>
            </div>

            <nav className="gf-drawer-links">
              {navItems.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  data-liquid="btn"
                  className={activeSection === item.id ? 'is-active' : ''}
                  onClick={() => scrollToSection(item.id)}
                >
                  <small>0{idx + 1}</small>
                  <span>{item.label}</span>
                  <i className="gf-drawer-dot" aria-hidden="true" />
                </button>
              ))}
            </nav>

            <div className="gf-drawer-foot">
              <button
                type="button"
                className="gf-btn-coral gf-drawer-cta"
                data-liquid="btn"
                onClick={() => {
                  setMenuOpen(false);
                  setContactOpen(true);
                }}
              >
                {t.nav.cta} ↗
              </button>
              <div className="gf-drawer-langs">
                {['uz', 'ru', 'en'].map((c) => (
                  <button
                    key={c}
                    type="button"
                    data-liquid="btn"
                    className={lang === c ? 'is-on' : ''}
                    onClick={() => {
                      setLang(c);
                      localStorage.setItem('xoja_lang', c);
                    }}
                  >
                    {c.toUpperCase()}
                  </button>
                ))}
              </div>
              <p>{XOJA_CONFIG.email}</p>
            </div>
          </aside>
        </div>
      )}

      {/* Main Sequential Sections: Intro -> Roadmap -> Portfolio -> Bog'lanish */}
      <main>
        <IntroSection
          t={t}
          onOpenContact={() => setContactOpen(true)}
          onScrollRoadmap={() => scrollToSection('#roadmap')}
        />
        <RoadmapChoiceStage
          t={t}
          onOpenContact={() => setContactOpen(true)}
        />
        <PortfolioVaultSection
          t={t}
          onOpenContact={() => setContactOpen(true)}
        />
        <Laptop360Finale
          t={t}
          onScrollSection={scrollToSection}
          onOpenContact={() => setContactOpen(true)}
          onBackTop={() => scrollToSection('#intro')}
        />
      </main>

      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
        t={t}
      />
    </div>
  );
}
