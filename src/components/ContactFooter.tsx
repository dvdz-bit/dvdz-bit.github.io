import { useState } from 'react'
import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react'
import { SITE_CONFIG, UI_COPY, type Lang } from '../data/content'
import { Reveal } from './Reveal'

interface ContactFooterProps {
  lang: Lang
  onChangeLang: (lang: Lang) => void
}

export function ContactFooter({ lang, onChangeLang }: ContactFooterProps) {
  const [copied, setCopied] = useState(false)
  const copy = UI_COPY.contact

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email)
    } catch {
      const input = document.createElement('input')
      input.value = SITE_CONFIG.email
      document.body.appendChild(input)
      input.select()
      document.execCommand('copy')
      document.body.removeChild(input)
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2200)
  }

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <Reveal>
          <div className="contact-inner">
            <h2 className="contact-heading">{copy.heading[lang]}</h2>
            <p className="contact-note">{copy.note[lang]}</p>

            <div className="contact-actions">
              <button type="button" className="btn-primary" onClick={handleCopyEmail}>
                {copied ? (
                  <Check size={15} strokeWidth={1.9} aria-hidden="true" />
                ) : (
                  <Copy size={15} strokeWidth={1.7} aria-hidden="true" />
                )}
                <span>{copied ? copy.copied[lang] : copy.copyEmail[lang]}</span>
              </button>

              <div className="contact-links">
                <a href={`mailto:${SITE_CONFIG.email}`} className="contact-link">
                  <span>{SITE_CONFIG.email}</span>
                  <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
                </a>

                <a
                  href={`/axa-ilas/?lang=${lang === 'en' ? 'en' : 'sc'}`}
                  className="contact-link"
                >
                  <span>{lang === 'zh' ? 'AXA 投连险投研台' : 'AXA ILAS Research'}</span>
                  <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
                </a>

                <a
                  href={SITE_CONFIG.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-link"
                >
                  <span>GitHub</span>
                  <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        <footer className="site-footer">
          <span>{copy.copyright[lang]}</span>

          <div className="footer-right">
            <div className="lang-toggle" role="group" aria-label="Footer language switcher">
              <button
                type="button"
                className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
                onClick={() => onChangeLang('en')}
              >
                EN
              </button>
              <span className="lang-sep" aria-hidden="true">
                /
              </span>
              <button
                type="button"
                className={`lang-btn ${lang === 'zh' ? 'active' : ''}`}
                onClick={() => onChangeLang('zh')}
              >
                中文
              </button>
            </div>

            <a href="#top" className="back-to-top">
              <span>{copy.backToTop[lang]}</span>
              <ArrowUp size={13} strokeWidth={1.7} aria-hidden="true" />
            </a>
          </div>
        </footer>
      </div>
    </section>
  )
}
