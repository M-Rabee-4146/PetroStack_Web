import { DocumentMinusIcon, ExclamationTriangleIcon, ArrowTrendingDownIcon } from '@heroicons/react/24/outline'
import { useLanguage } from '../i18n/context.js'
import { Reveal, RevealItem, RevealList } from './Reveal.jsx'

const ICONS = [DocumentMinusIcon, ArrowTrendingDownIcon, ExclamationTriangleIcon]

export default function Problem() {
  const { t } = useLanguage()

  return (
    <section id="problem" className="py-20 sm:py-28">
      <div className="shell grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <Reveal className="lg:sticky lg:top-28">
          <h2 className="h-section">{t.problem.title}</h2>
          <p className="mt-4 text-lg text-muted">{t.problem.body}</p>
        </Reveal>

        <RevealList as="ul" className="divide-y divide-rule border-y border-rule">
          {t.problem.items.map((item, i) => {
            const Icon = ICONS[i]
            return (
              <RevealItem as="li" key={item.title} className="flex gap-4 py-7">
                <Icon className="mt-1 size-7 shrink-0 text-crimson" aria-hidden="true" />
                <div>
                  <h3 className="text-xl font-bold">{item.title}</h3>
                  <p className="mt-2 text-muted">{item.text}</p>
                  <p className="mt-3 font-semibold text-crimson-dark">{item.cost}</p>
                </div>
              </RevealItem>
            )
          })}
        </RevealList>
      </div>
    </section>
  )
}
