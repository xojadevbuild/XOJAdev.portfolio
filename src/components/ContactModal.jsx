import { useState } from 'react';
import { Check, X } from 'lucide-react';
import { XOJA_CONFIG } from '../data/content';
import { soundFX } from '../utils/sound';

export default function ContactModal({ open, onClose, t }) {
  const [tab, setTab] = useState('contact'); // 'contact' | 'partner'
  const [name, setName] = useState('');
  const [tg, setTg] = useState('');
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [sent, setSent] = useState(false);

  if (!open) return null;

  const m = t.contact.modal;

  const handleSubmit = async (e) => {
    e.preventDefault();
    soundFX.chime(660, 0.25);

    const bodyText = [
      `XOJA (${tab.toUpperCase()}) Brief`,
      `Name: ${name || '—'}`,
      `Telegram/Phone: ${tg || '—'}`,
      `Email: ${email || '—'}`,
      `Message: ${msg || '—'}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(bodyText);
    } catch {
      // Clipboard fallback handled cleanly by mailto link
    }

    setSent(true);
    setTimeout(() => setSent(false), 2600);

    window.location.href = `mailto:${XOJA_CONFIG.email}?subject=${encodeURIComponent(
      `XOJA Inquiry (${tab}): ${name || 'Client'}`
    )}&body=${encodeURIComponent(bodyText)}`;
  };

  return (
    <div className="gf-modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="gf-split-modal" onClick={(e) => e.stopPropagation()}>
        {/* Left Dark Editorial Panel */}
        <div className="gf-sm-left">
          <div className="gf-sm-tabs">
            <button
              type="button"
              data-liquid="btn"
              className={tab === 'contact' ? 'is-on' : ''}
              onClick={() => {
                soundFX.tap(540);
                setTab('contact');
              }}
            >
              {m.tabContact}
            </button>
            <button
              type="button"
              data-liquid="btn"
              className={tab === 'partner' ? 'is-on' : ''}
              onClick={() => {
                soundFX.tap(580);
                setTab('partner');
              }}
            >
              {m.tabPartner}
            </button>
          </div>

          <div className="gf-sm-headline">
            <h2 className="gf-split-display">
              <span className="gf-sans-block">{m.headingBold}</span>
              <span className="gf-serif-coral">{m.headingSerif}</span>
            </h2>
            <p>{tab === 'contact' ? m.subContact : m.subPartner}</p>
          </div>

          <div className="gf-sm-watermark" aria-hidden="true">
            XOJA
          </div>
        </div>

        {/* Right Warm Cream Form Panel (Gui Ferreira minimal underline inputs) */}
        <form className="gf-sm-right" onSubmit={handleSubmit}>
          <button
            type="button"
            className="gf-modal-close"
            data-liquid="btn"
            onClick={onClose}
            aria-label="Close"
          >
            <X size={18} />
          </button>

          <label className="gf-line-field">
            <span>{m.nameLabel}</span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Aziz / Studio"
            />
          </label>

          <div className="gf-line-row">
            <label className="gf-line-field">
              <span>{m.telegramLabel}</span>
              <input
                type="text"
                value={tg}
                onChange={(e) => setTg(e.target.value)}
                placeholder="@username"
              />
            </label>
            <label className="gf-line-field">
              <span>{m.emailLabel}</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
              />
            </label>
          </div>

          <label className="gf-line-field">
            <span>{m.msgLabel}</span>
            <textarea
              rows={3}
              value={msg}
              onChange={(e) => setMsg(e.target.value)}
              placeholder={t.contact.notePh}
            />
          </label>

          <div className="gf-sm-submit-row">
            {sent && (
              <span className="gf-sm-sent">
                <Check size={15} /> {m.sentNote}
              </span>
            )}
            <button type="submit" className="gf-btn-coral" data-liquid="btn">
              {m.sendBtn}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
