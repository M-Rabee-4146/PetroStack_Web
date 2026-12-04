import { CheckCircleIcon } from '@heroicons/react/20/solid'
import {
  BookOpenIcon,
  ChartBarIcon,
  CommandLineIcon,
  PrinterIcon,
  ScaleIcon,
  ShieldCheckIcon,
  UserGroupIcon,
} from '@heroicons/react/24/outline'
import { SCREENSHOTS } from '../config/media.js'
import { useLanguage } from '../i18n/context.js'
import { Reveal } from './Reveal.jsx'
import {
  AuditVisual,
  BackupVisual,
  KeysVisual,
  LedgerVisual,
  LiquidityVisual,
  PrintVisual,
  ProfitVisual,
} from './mockups/FeatureVisuals.jsx'

function Copy({ icon, feature }) {
  const Icon = icon
  return (
    <div>
      {Icon && <Icon className="mb-4 size-8 text-crimson in-[.on-dark]:text-white" aria-hidden="true" />}
      <h3 className="text-2xl font-bold sm:text-3xl">{feature.title}</h3>
      <p className="mt-3 max-w-md opacity-80">{feature.text}</p>
      <p className="mt-4 flex items-start gap-2 font-semibold">
        <CheckCircleIcon className="mt-1 size-5 shrink-0 text-crimson in-[.on-dark]:text-white" aria-hidden="true" />
        {feature.benefit}
      </p>
    </div>
  )
}

export default function Features() {
  const { t } = useLanguage()
  const f = t.features
  const main = [
    { key: 'ledger', icon: BookOpenIcon, Visual: LedgerVisual },
    { key: 'profit', icon: ScaleIcon, Visual: ProfitVisual },
    { key: 'liquidity', icon: ChartBarIcon, Visual: LiquidityVisual },
  ]

  return (
    <section id="features">
      <div className="bg-paper-deep py-20 sm:py-28">
        <div className="shell">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="h-section">{f.title}</h2>
            <p className="mt-4 text-lg text-muted">{f.body}</p>
          </Reveal>

          <div className="mt-16 space-y-20">
            {main.map((item, i) => {
              const { key, icon, Visual } = item
              return (
                <Reveal key={key}>
                  <article className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
                    <div className={i % 2 ? 'lg:order-2' : ''}>
                      <Copy icon={icon} feature={f[key]} />
                    </div>
                    <div className="min-w-0">
                      {SCREENSHOTS[key] ? (
                        <img
                          src={SCREENSHOTS[key]}
                          alt={f[key].title}
                          loading="lazy"
                          className="w-full rounded-xl shadow-xl"
                        />
                      ) : (
                        <Visual />
                      )}
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>

      <div className="on-dark bg-gradient-to-br from-crimson to-maroon py-20 text-white sm:py-28">
        <div className="shell">
          <Reveal>
            <h2 className="h-section max-w-xl">{f.safetyTitle}</h2>
          </Reveal>
          <div className="mt-12 grid items-stretch gap-14 lg:grid-cols-2">
            {[
              { key: 'backup', icon: ShieldCheckIcon, Visual: BackupVisual },
              { key: 'audit', icon: UserGroupIcon, Visual: AuditVisual },
            ].map((item, i) => {
              const { key, icon, Visual } = item
              return (
                <Reveal key={key} delay={i * 0.08} className="h-full">
                  <article className="flex h-full min-w-0 flex-col justify-between gap-8">
                    <Copy icon={icon} feature={f[key]} />
                    <Visual />
                  </article>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>

      <div className="bg-sheet py-20 sm:py-24">
        <div className="shell grid items-stretch gap-14 lg:grid-cols-2">
          {[
            { key: 'print', icon: PrinterIcon, Visual: PrintVisual },
            { key: 'keys', icon: CommandLineIcon, Visual: KeysVisual },
          ].map((item, i) => {
            const { key, icon, Visual } = item
            return (
              <Reveal key={key} delay={i * 0.08} className="h-full">
                <article className="flex h-full min-w-0 flex-col justify-between gap-8">
                  <Copy icon={icon} feature={f[key]} />
                  <Visual />
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
