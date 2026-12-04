import { motion } from 'framer-motion'
import { useLanguage } from '../i18n/context.js'
import DownloadButton from './DownloadButton.jsx'
import AppPreview from './mockups/AppPreview.jsx'

const rise = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  const { t } = useLanguage()

  return (
    <section className="overflow-hidden">
      <motion.div
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.12 } } }}
        className="shell grid items-center gap-14 pt-14 pb-20 lg:grid-cols-2 lg:pt-20 lg:pb-28"
      >
        <div>
          <motion.h1
            variants={rise}
            className="text-[2.5rem] leading-[1.04] font-extrabold tracking-[-0.025em] sm:text-6xl lg:text-[3.5rem]"
          >
            {t.hero.title}
          </motion.h1>
          <motion.p variants={rise} className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
            {t.hero.body}
          </motion.p>
          <motion.div variants={rise} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <DownloadButton className="max-sm:w-full" />
            <a
              href="#steps"
              className="font-semibold underline decoration-crimson decoration-2 underline-offset-8 hover:text-crimson"
            >
              {t.hero.seeHow}
            </a>
          </motion.div>
          <motion.p variants={rise} className="mt-5 max-w-md text-sm text-muted">
            {t.hero.note}
          </motion.p>
        </div>

        {/* Framed desktop app preview */}
        <motion.div variants={rise} className="relative min-w-0">
          <div className="rounded-2xl bg-gradient-to-b from-sheet to-paper-deep p-2.5 ring-1 ring-ink/10 shadow-[0_24px_60px_-15px_rgba(31,35,40,0.16)] sm:p-3.5">
            <div className="overflow-hidden rounded-xl ring-1 ring-ink/8">
              <AppPreview />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
