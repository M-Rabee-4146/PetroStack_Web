import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeftIcon } from '@heroicons/react/20/solid'
import Footer from '../components/Footer.jsx'
import Header from '../components/Header.jsx'
import { Reveal } from '../components/Reveal.jsx'
import { useLanguage } from '../i18n/context.js'

export default function LegalPage({ docKey }) {
  const { t } = useLanguage()
  const doc = t.legal[docKey]

  useEffect(() => {
    document.title = `${doc.title} | PetroStack`
    const meta = document.querySelector('meta[name="description"]')
    if (meta) meta.setAttribute('content', doc.description)
  }, [doc.title, doc.description])

  return (
    <>
      <Header />
      <main id="top" className="bg-sheet py-16 sm:py-24">
        <div className="shell max-w-3xl">
          <Reveal>
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-muted transition-colors duration-200 hover:text-crimson"
            >
              <ArrowLeftIcon className="size-4 rtl:rotate-180" aria-hidden="true" />
              {t.legal.backHome}
            </Link>

            <h1 className="mt-6 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">{doc.title}</h1>
            <p className="mt-3 text-sm text-muted">{t.legal.updated}</p>
            <p className="mt-5 text-lg text-ink">{doc.intro}</p>
          </Reveal>

          <div className="mt-10 divide-y divide-rule border-y border-rule">
            {doc.sections.map((section, i) => (
              <Reveal key={section.heading} delay={i * 0.05} className="py-6">
                <h2 className="text-xl font-bold">{section.heading}</h2>
                <p className="mt-2 leading-relaxed text-muted">{section.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
