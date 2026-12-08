import { useEffect, useState } from 'react'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { SelectedWork } from './components/SelectedWork'
import { FieldJournal, type JournalViewMode } from './components/FieldJournal'
import { Experience } from './components/Experience'
import { About } from './components/About'
import { ContactFooter } from './components/ContactFooter'
import { CaseStudyDrawer } from './components/CaseStudyDrawer'
import { Lightbox } from './components/Lightbox'
import { CommandPalette } from './components/CommandPalette'
import {
  PHOTO_JOURNAL,
  type Lang,
  type PhotoChapter,
  type PhotoItem,
  type ProjectItem,
  type WorkCategory,
} from './data/content'

export function App() {
  const [lang, setLang] = useState<Lang>('zh')
  const [activeCategory, setActiveCategory] = useState<WorkCategory>('all')
  const [activeChapter, setActiveChapter] = useState<PhotoChapter>('all')
  const [journalViewMode, setJournalViewMode] = useState<JournalViewMode>('grid')
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)
  const [activePhoto, setActivePhoto] = useState<PhotoItem | null>(null)
  const [cmdOpen, setCmdOpen] = useState(false)

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en'
    document.documentElement.dataset.lang = lang
    document.title =
      lang === 'zh'
        ? 'David Zhang | 跨境金融 · 笔记 · 摄影'
        : 'David Zhang | Cross-Border Finance · Writing · Photography'
  }, [lang])

  // Global Cmd+K / Ctrl+K shortcut for Linear-style Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setCmdOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const openPhotoById = (id: string) => {
    const match = PHOTO_JOURNAL.find((p) => p.id === id)
    if (match) setActivePhoto(match)
  }

  return (
    <>
      <Header
        lang={lang}
        onChangeLang={setLang}
        onOpenCommand={() => setCmdOpen(true)}
      />

      <main>
        <Hero
          lang={lang}
          onOpenHeroPhoto={() => openPhotoById('hk-central-dusk')}
        />
        <SelectedWork
          lang={lang}
          activeCategory={activeCategory}
          onChangeCategory={setActiveCategory}
          onSelectProject={setSelectedProject}
        />
        <FieldJournal
          lang={lang}
          activeChapter={activeChapter}
          viewMode={journalViewMode}
          onChangeChapter={setActiveChapter}
          onChangeViewMode={setJournalViewMode}
          onSelectPhoto={setActivePhoto}
        />
        <Experience lang={lang} />
        <About
          lang={lang}
          onOpenAboutPhoto={() => openPhotoById('jiangnan-westlake-ink')}
        />
      </main>

      <ContactFooter lang={lang} onChangeLang={setLang} />

      <CaseStudyDrawer
        lang={lang}
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
      />

      <Lightbox
        lang={lang}
        photos={PHOTO_JOURNAL}
        activePhoto={activePhoto}
        onClose={() => setActivePhoto(null)}
        onSelectPhoto={setActivePhoto}
      />

      <CommandPalette
        open={cmdOpen}
        lang={lang}
        onClose={() => setCmdOpen(false)}
        onChangeLang={setLang}
        onSelectProject={setSelectedProject}
        onSelectPhoto={setActivePhoto}
        onJumpJournalMode={(mode) => {
          setJournalViewMode(mode)
          if (mode === 'grid') setActiveChapter('all')
        }}
      />
    </>
  )
}

export default App
