import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { SITE_CONFIG, UI_COPY, type Lang } from '../data/content'
import { BrandMark } from './BrandMark'

interface HeaderProps {
  lang: Lang
  onChangeLang: (lang: Lang) => void
  onOpenCommand: () => void
}

export function Header({ lang, onChangeLang, onOpenCommand }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const ilasHref = `/axa-ilas/?lang=${lang === 'en' ? 'en' : 'sc'}`

  const navItems = [
    { href: '#value', label: UI_COPY.nav.value[lang] },
    { href: '#journal', label: UI_COPY.nav.journal[lang] },
    { href: '#trajectory', label: UI_COPY.nav.trajectory[lang] },
    { href: '#now', label: UI_COPY.nav.now[lang] },
    { href: '#about', label: UI_COPY.nav.about[lang] },
    { href: ilasHref, label: UI_COPY.nav.researchLab[lang] },
  ]

  return (
    <header className="site-header">
      <div className="container header-inner">
        <BrandMark name={SITE_CONFIG.brandName[lang]} />

        <div className="header-right">
          <nav className="header-nav" aria-label="Primary">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-controls">
            <button
              type="button"
              className="cmd-trigger-btn"
              onClick={onOpenCommand}
              aria-label={lang === 'zh' ? '打开快捷命令面板 (Cmd+K)' : 'Open command palette (Cmd+K)'}
              title="⌘K"
            >
              <span>⌘K</span>
            </button>

            <div className="lang-toggle" role="group" aria-label="Language switcher">
              <button
                type="button"
                className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
                onClick={() => onChangeLang('en')}
                aria-pressed={lang === 'en'}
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
                aria-pressed={lang === 'zh'}
              >
                中文
              </button>
            </div>

            <span className="header-divider" aria-hidden="true" />

            <a href="#contact" className="header-cta">
              {UI_COPY.nav.connect[lang]}
            </a>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={18} strokeWidth={1.6} /> : <Menu size={18} strokeWidth={1.6} />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <nav className="mobile-drawer" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a href="#contact" onClick={() => setMobileOpen(false)}>
            {UI_COPY.nav.connect[lang]}
          </a>
        </nav>
      )}
    </header>
  )
}
