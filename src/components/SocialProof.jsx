import { ClockIcon, LockClosedIcon, PrinterIcon, SignalSlashIcon } from '@heroicons/react/24/outline'
import { TESTIMONIALS } from '../config/media.js'
import { useLanguage } from '../i18n/context.js'
import { Reveal, RevealItem, RevealList } from './Reveal.jsx'

const PROOF_ICONS = [SignalSlashIcon, LockClosedIcon, ClockIcon, PrinterIcon]

export default function SocialProof() {
  const { t, lang } = useLanguage()

  return (
    <section aria-label={t.proof.label} className="on-dark bg-ink text-white">
      <RevealList as="ul" className="shell grid grid-cols-2 gap-x-6 gap-y-8 py-10 lg:grid-cols-4">
        {t.proof.items.map((item, i) => {
          const Icon = PROOF_ICONS[i]
          return (
            <RevealItem as="li" key={item.value} className="border-s-2 border-crimson ps-4">
              <div className="flex items-center gap-2">
                {Icon && <Icon className="size-5 shrink-0 text-crimson" aria-hidden="true" />}
                <p className="num font-display text-xl font-bold sm:text-2xl">{item.value}</p>
              </div>
              <p className="mt-1 text-sm text-white/70">{item.text}</p>
            </RevealItem>
          )
        })}
      </RevealList>

      {TESTIMONIALS.length > 0 && (
        <Reveal className="shell border-t border-white/15 py-12">
          <h2 className="text-2xl font-bold">{t.proof.reviews}</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((r) => (
              <figure key={r.name} className="rounded-xl bg-white/6 p-6">
                <blockquote>{r.quote[lang]}</blockquote>
                <figcaption className="mt-4 text-sm text-white/65">
                  {r.name}, {r.agency}
                </figcaption>
              </figure>
            ))}
          </div>
        </Reveal>
      )}
    </section>
  )
}
