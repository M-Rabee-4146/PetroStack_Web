import { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { Toaster } from 'react-hot-toast'
import Loading from './components/Loading.jsx'
import { useLanguage } from './i18n/context.js'
import LanguageProvider from './i18n/LanguageProvider.jsx'
import LandingPage from './pages/LandingPage.jsx'
import LegalPage from './pages/LegalPage.jsx'

function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname, hash])

  return null
}

function AppShell() {
  const { lang } = useLanguage()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 450)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <ScrollManager />
      <AnimatePresence>{loading && <Loading full />}</AnimatePresence>

      <AnimatePresence mode="wait">
        <motion.div
          key={lang}
          initial={{ opacity: 0.7 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0.7 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/terms" element={<LegalPage docKey="terms" />} />
            <Route path="/privacy" element={<LegalPage docKey="privacy" />} />
            <Route path="*" element={<LandingPage />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <MotionConfig reducedMotion="user">
          <AppShell />
          <Toaster position="top-center" toastOptions={{ duration: 6000, style: { maxWidth: 420 } }} />
        </MotionConfig>
      </LanguageProvider>
    </BrowserRouter>
  )
}
