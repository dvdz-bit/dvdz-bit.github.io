import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowUpRight,
  Compass,
  Copy,
  FileText,
  Globe,
  Image as ImageIcon,
  Map as MapIcon,
  Search,
  X,
} from 'lucide-react'
import {
  PHOTO_JOURNAL,
  PROJECTS,
  SITE_CONFIG,
  type Lang,
  type PhotoItem,
  type ProjectItem,
} from '../data/content'

interface CommandPaletteProps {
  open: boolean
  lang: Lang
  onClose: () => void
  onChangeLang: (lang: Lang) => void
  onSelectProject: (project: ProjectItem) => void
  onSelectPhoto: (photo: PhotoItem) => void
  onJumpJournalMode: (mode: 'grid' | 'map') => void
}

interface PaletteCommand {
  id: string
  group: 'nav' | 'actions' | 'notes' | 'photos'
  title: string
  subtitle?: string
  keywords: string
  thumb?: string
  kind: 'nav' | 'map' | 'action' | 'note' | 'photo' | 'external'
  run: () => void
}

const COPY = {
  placeholder: {
    en: 'Jump to section, search 23 places & frames, or run action…',
    zh: '跳转章节、搜索 23 张影像与地点（如 班夫 / 维港 / 滑雪），或执行操作…',
  },
  empty: {
    en: 'No matching destinations or photographs.',
    zh: '没有找到匹配的页面、笔记或影像。',
  },
  groups: {
    nav: { en: 'Navigation', zh: '页面跳转' },
    actions: { en: 'Quick Actions', zh: '快捷操作' },
    notes: { en: 'Writing & Systems', zh: '思考与方法' },
    photos: { en: 'Field Journal (23)', zh: '影像与足迹 (23)' },
  },
  hints: {
    move: { en: 'Navigate', zh: '切换' },
    select: { en: 'Open', zh: '确认' },
    close: { en: 'Close', zh: '关闭' },
  },
  copied: { en: 'Copied email to clipboard', zh: '已复制邮箱至剪贴板' },
}

export function CommandPalette({
  open,
  lang,
  onClose,
  onChangeLang,
  onSelectProject,
  onSelectPhoto,
  onJumpJournalMode,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const [toast, setToast] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    if (!open) {
      setQuery('')
      setActiveIndex(0)
      setToast(null)
      return
    }

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.setTimeout(() => inputRef.current?.focus(), 20)

    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [open])

  const allCommands = useMemo<PaletteCommand[]>(() => {
    const scrollTo = (hash: string) => {
      onClose()
      window.setTimeout(() => {
        const el = document.querySelector(hash)
        el?.scrollIntoView({ behavior: 'smooth' })
      }, 40)
    }

    const copyEmail = async () => {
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
      setToast(COPY.copied[lang])
      window.setTimeout(() => {
        setToast(null)
        onClose()
      }, 850)
    }

    const navCommands: PaletteCommand[] = [
      {
        id: 'nav-map',
        group: 'nav',
        kind: 'map',
        title: lang === 'zh' ? '打开足迹地图模式' : 'Open Interactive Footprint Map',
        subtitle: lang === 'zh' ? '沿 11 处坐标探索全部 23 张影像' : 'Explore 11 stops across Rockies, HK & East China',
        keywords: 'map footprint 地图 足迹 坐标 rockies hk',
        run: () => {
          onJumpJournalMode('map')
          scrollTo('#journal')
        },
      },
      {
        id: 'nav-gallery',
        group: 'nav',
        kind: 'nav',
        title: lang === 'zh' ? '影像与生活志（画廊模式）' : 'Field Journal (Gallery View)',
        subtitle: lang === 'zh' ? '02 · 全部 23 张实拍影像' : '02 · Curated editorial gallery',
        keywords: 'gallery photos journal 影像 画廊 照片',
        run: () => {
          onJumpJournalMode('grid')
          scrollTo('#journal')
        },
      },
      {
        id: 'nav-value',
        group: 'nav',
        kind: 'nav',
        title: lang === 'zh' ? '思考与方法' : 'Perspectives & Systems',
        subtitle: '01 · #value',
        keywords: 'work writing perspectives 思考 方法 跨境金融',
        run: () => scrollTo('#value'),
      },
      {
        id: 'nav-trajectory',
        group: 'nav',
        kind: 'nav',
        title: lang === 'zh' ? '轨迹' : 'Trajectory',
        subtitle: '03 · #trajectory',
        keywords: 'trajectory experience 轨迹 经历',
        run: () => scrollTo('#trajectory'),
      },
      {
        id: 'nav-now',
        group: 'nav',
        kind: 'nav',
        title: lang === 'zh' ? '此刻（近况）' : 'Now (Lately)',
        subtitle: '04 · #now',
        keywords: 'now lately recent status 此刻 近况 动态 理财 规划',
        run: () => scrollTo('#now'),
      },
      {
        id: 'nav-about',
        group: 'nav',
        kind: 'nav',
        title: lang === 'zh' ? '关于' : 'About',
        subtitle: '05 · #about',
        keywords: 'about bio 关于',
        run: () => scrollTo('#about'),
      },
    ]

    const actionCommands: PaletteCommand[] = [
      {
        id: 'act-axa-ilas',
        group: 'actions',
        kind: 'external',
        title: lang === 'zh' ? '打开 AXA 安盛投连险量化投研台' : 'Open AXA HK ILAS Research Desk',
        subtitle: '/axa-ilas/ · Yahoo Finance + 5D Quant',
        keywords: 'axa ilas fund quant yahoo market 投连险 安盛 基金 量化 大盘',
        run: () => {
          window.location.href = `/axa-ilas/?lang=${lang === 'en' ? 'en' : 'sc'}`
          onClose()
        },
      },
      {
        id: 'act-lang',
        group: 'actions',
        kind: 'action',
        title: lang === 'zh' ? '切换语言至 English (EN)' : 'Switch Language to 中文 (ZH)',
        subtitle: lang === 'zh' ? '当前：中文' : 'Current: English',
        keywords: 'language english chinese 切换 语言 中英文 en zh',
        run: () => {
          onChangeLang(lang === 'zh' ? 'en' : 'zh')
          onClose()
        },
      },
      {
        id: 'act-email',
        group: 'actions',
        kind: 'action',
        title: lang === 'zh' ? '复制邮箱地址' : 'Copy Email Address',
        subtitle: SITE_CONFIG.email,
        keywords: 'email copy contact 邮箱 复制 联系',
        run: copyEmail,
      },
      {
        id: 'act-github',
        group: 'actions',
        kind: 'external',
        title: 'GitHub · dvdz-bit',
        subtitle: SITE_CONFIG.links.github,
        keywords: 'github code repo 代码',
        run: () => {
          window.open(SITE_CONFIG.links.github, '_blank', 'noopener,noreferrer')
          onClose()
        },
      },
    ]

    const noteCommands: PaletteCommand[] = PROJECTS.map((project) => ({
      id: `note-${project.id}`,
      group: 'notes',
      kind: 'note',
      title: project.title[lang],
      subtitle: `${project.categoryLabel[lang]} · ${project.year}`,
      keywords: `${project.title.en} ${project.title.zh} ${project.categoryLabel.en} ${project.categoryLabel.zh} ${project.subtitle.en} ${project.subtitle.zh}`,
      run: () => {
        onClose()
        onSelectProject(project)
      },
    }))

    const photoCommands: PaletteCommand[] = PHOTO_JOURNAL.map((photo) => ({
      id: `photo-${photo.id}`,
      group: 'photos',
      kind: 'photo',
      title: photo.title[lang],
      subtitle: `${photo.location[lang]} · ${photo.tag[lang]}`,
      thumb: photo.src,
      keywords: `${photo.title.en} ${photo.title.zh} ${photo.location.en} ${photo.location.zh} ${photo.tag.en} ${photo.tag.zh} ${photo.chapterLabel.en} ${photo.chapterLabel.zh}`,
      run: () => {
        onClose()
        onSelectPhoto(photo)
      },
    }))

    return [...navCommands, ...actionCommands, ...noteCommands, ...photoCommands]
  }, [lang, onChangeLang, onClose, onJumpJournalMode, onSelectPhoto, onSelectProject])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) {
      // Clean default view: all nav, all actions, first 4 notes, and top 5 signature photos
      return [
        ...allCommands.filter((c) => c.group === 'nav'),
        ...allCommands.filter((c) => c.group === 'actions'),
        ...allCommands.filter((c) => c.group === 'notes'),
        ...allCommands.filter((c) => c.group === 'photos').slice(0, 5),
      ]
    }
    return allCommands.filter((cmd) =>
      `${cmd.title} ${cmd.subtitle ?? ''} ${cmd.keywords}`.toLowerCase().includes(q)
    )
  }, [allCommands, query])

  useEffect(() => {
    setActiveIndex(0)
  }, [query, open])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        )
      } else if (e.key === 'Enter') {
        e.preventDefault()
        filtered[activeIndex]?.run()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, filtered, activeIndex, onClose])

  if (!open) return null

  const groups: PaletteCommand['group'][] = ['nav', 'actions', 'notes', 'photos']

  const renderIcon = (cmd: PaletteCommand) => {
    if (cmd.thumb) {
      return (
        <span className="cmd-thumb">
          <img src={cmd.thumb} alt="" />
        </span>
      )
    }
    if (cmd.kind === 'map') return <MapIcon size={15} strokeWidth={1.6} />
    if (cmd.kind === 'nav') return <Compass size={15} strokeWidth={1.6} />
    if (cmd.kind === 'note') return <FileText size={15} strokeWidth={1.6} />
    if (cmd.kind === 'photo') return <ImageIcon size={15} strokeWidth={1.6} />
    if (cmd.kind === 'external') return <ArrowUpRight size={15} strokeWidth={1.6} />
    if (cmd.id === 'act-lang') return <Globe size={15} strokeWidth={1.6} />
    return <Copy size={15} strokeWidth={1.6} />
  }

  return (
    <div
      className="cmd-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="cmd-panel">
        <div className="cmd-search-row">
          <Search size={16} strokeWidth={1.7} className="cmd-search-icon" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            className="cmd-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={COPY.placeholder[lang]}
            aria-label={COPY.placeholder[lang]}
          />
          <button
            type="button"
            className="cmd-close-btn"
            onClick={onClose}
            aria-label="Close command palette"
          >
            <X size={15} strokeWidth={1.7} />
          </button>
        </div>

        <div className="cmd-results" role="listbox">
          {toast ? (
            <div className="cmd-toast">{toast}</div>
          ) : filtered.length === 0 ? (
            <div className="cmd-empty">{COPY.empty[lang]}</div>
          ) : (
            groups.map((groupKey) => {
              const items = filtered.filter((c) => c.group === groupKey)
              if (items.length === 0) return null
              return (
                <div key={groupKey} className="cmd-group">
                  <div className="cmd-group-label">{COPY.groups[groupKey][lang]}</div>
                  {items.map((cmd) => {
                    const globalIdx = filtered.findIndex((c) => c.id === cmd.id)
                    const isActive = globalIdx === activeIndex
                    return (
                      <button
                        key={cmd.id}
                        type="button"
                        role="option"
                        aria-selected={isActive}
                        className={`cmd-item ${isActive ? 'active' : ''}`}
                        onMouseEnter={() => setActiveIndex(globalIdx)}
                        onClick={() => cmd.run()}
                      >
                        <span className="cmd-item-icon" aria-hidden="true">
                          {renderIcon(cmd)}
                        </span>
                        <span className="cmd-item-text">
                          <span className="cmd-item-title">{cmd.title}</span>
                          {cmd.subtitle && (
                            <span className="cmd-item-sub">{cmd.subtitle}</span>
                          )}
                        </span>
                      </button>
                    )
                  })}
                </div>
              )
            })
          )}
        </div>

        <div className="cmd-footer">
          <span className="cmd-key-hint">
            <kbd>↑</kbd>
            <kbd>↓</kbd> {COPY.hints.move[lang]}
          </span>
          <span className="cmd-key-hint">
            <kbd>↵</kbd> {COPY.hints.select[lang]}
          </span>
          <span className="cmd-key-hint">
            <kbd>ESC</kbd> {COPY.hints.close[lang]}
          </span>
        </div>
      </div>
    </div>
  )
}
