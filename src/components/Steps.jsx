import {
  ArrowDownTrayIcon,
  ClipboardDocumentListIcon,
  DocumentCheckIcon,
  KeyIcon,
} from '@heroicons/react/24/outline'
import { useLanguage } from '../i18n/context.js'
import DownloadButton from './DownloadButton.jsx'
import { Reveal, RevealItem, RevealList } from './Reveal.jsx'

const STEP_ICONS = [ArrowDownTrayIcon, ClipboardDocumentListIcon, DocumentCheckIcon, KeyIcon]

export default function Steps() {
  const { t } = useLanguage()

  return (
    <section id="steps" className="py-20 sm:py-28">
      <div className="shell">
        <Reveal>
          <h2 className="h-section">{t.steps.title}</h2>
          <p className="mt-4 text-lg text-muted">{t.steps.body}</p>
        </Reveal>

        <RevealList as="ol" className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {t.steps.items.map((step, i) => {
            const Icon = STEP_ICONS[i] || KeyIcon
            return (
              <RevealItem as="li" key={step.title} className="relative">
                {i < t.steps.items.length - 1 && (
                  <span
                    className="absolute start-14 end-[-2rem] top-6 hidden border-t-2 border-dashed border-crimson/35 lg:block"
                    aria-hidden="true"
                  />
                )}
                <div className="relative flex items-center">
                  <span className="num relative z-10 grid size-12 shrink-0 place-items-center rounded-full bg-crimson font-display text-xl font-bold text-white shadow-sm">
                    {i + 1}
                  </span>
                </div>
                <h3 className="mt-5 flex items-center gap-2 text-xl font-bold">
                  <Icon className="size-5 shrink-0 text-crimson" aria-hidden="true" />
                  {step.title}
                </h3>
                <p className="mt-2 max-w-xs text-muted">{step.text}</p>
              </RevealItem>
            )
          })}
        </RevealList>

        <Reveal delay={0.1} className="mt-12">
          <DownloadButton className="max-sm:w-full" />
        </Reveal>
      </div>
    </section>
  )
}
