import { useEffect, useState } from 'react'
import { LanguageContext } from './context.js'
import en from './en.js'
import ur from './ur.js'

const DICTIONARY = { en, ur }
const KEY = 'petrostack-lang'

const readSaved = () => {
  try {
    return localStorage.getItem(KEY) === 'ur' ? 'ur' : 'en'
  } catch {
    return 'en'
  }
}

export default function LanguageProvider({ children }) {
  const [lang, setLang] = useState(readSaved)

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr'
    try {
      localStorage.setItem(KEY, lang)
    } catch {
      // storage can be blocked; the page still works
    }
  }, [lang])

  const toggle = () => setLang((l) => (l === 'en' ? 'ur' : 'en'))

  return <LanguageContext.Provider value={{ lang, toggle, t: DICTIONARY[lang] }}>{children}</LanguageContext.Provider>
}
