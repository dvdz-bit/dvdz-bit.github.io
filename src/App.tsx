import { useEffect, useState } from 'react'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { SelectedWork } from './components/SelectedWork'
import { FieldJournal } from './components/FieldJournal'
import { Experience } from './components/Experience'
import { About } from './components/About'
import { ContactFooter } from './components/ContactFooter'
import { CaseStudyDrawer } from './components/CaseStudyDrawer'
import { Lightbox } from './components/Lightbox'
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
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)
  const [activePhoto, setActivePhoto] = useState<PhotoItem | null>(null)

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : 'en'
    document.documentElement.dataset.lang = lang
    document.title =
      lang === 'zh'
        ? 'David Zhang — 个人志 · 专业思考与影像记录'
        : 'David Zhang — Personal Monograph, Systems & Field Journal'
  }, [lang])

  const openPhotoById = (id: string) => {
    const match = PHOTO_JOURNAL.find((p) => p.id === id)
    if (match) setActivePhoto(match)
  }

  return (
    <>
      <Header lang={lang} onChangeLang={setLang} />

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
          onChangeChapter={setActiveChapter}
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
    </>
  )
}

export default App
