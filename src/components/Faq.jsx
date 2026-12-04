import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { PlusIcon } from '@heroicons/react/24/outline'
import { whatsappLink } from '../config/site.js'
import { useLanguage } from '../i18n/context.js'
import { WhatsAppIcon } from './icons/BrandIcons.jsx'
import { Reveal, RevealItem, RevealList } from './Reveal.jsx'

export default function Faq() {
  const { t } = useLanguage()
  const [open, setOpen] = useState(0)

  return (
    <section id="faq" className="bg-sheet py-20 sm:py-28">
      <div className="shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <h2 className="h-section">{t.faq.title}</h2>
          <p className="mt-4 text-muted">{t.faq.body}</p>
          <a
            href={whatsappLink(t.faq.message)}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center gap-2 font-semibold underline decoration-crimson decoration-2 underline-offset-8 transition-colors duration-200 hover:text-crimson"
          >
            <WhatsAppIcon className="size-4 text-[#25D366]" />
            {t.faq.ask}
          </a>
        </Reveal>

        <RevealList className="divide-y divide-rule border-y border-rule">
          {t.faq.items.map((item, i) => {
            const isOpen = open === i
            return (
              <RevealItem key={i}>
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-start text-lg font-semibold"
                  >
                    {item.q}
                    <PlusIcon
                      className={`size-5 shrink-0 text-crimson transition-transform ${isOpen ? 'rotate-45' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-a-${i}`}
                      role="region"
                      aria-labelledby={`faq-q-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-xl pb-6 text-muted">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </RevealItem>
            )
          })}
        </RevealList>
      </div>
    </section>
  )
}
