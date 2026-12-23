import { motion } from 'framer-motion'
import mark from '../assets/logo-mark-white.png'
import { useLanguage } from '../i18n/context.js'
import DownloadButton from './DownloadButton.jsx'
import AppPreview from './mockups/AppPreview.jsx'

const rise = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  const { t } = useLanguage()

  return (
    <section className="on-dark relative overflow-hidden bg-gradient-to-br from-crimson to-maroon text-white">
      {/* Subtle watermark mark matching FinalCta */}
      <img
        src={mark}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -start-20 -bottom-28 w-[28rem] opacity-[0.07]"
      />

      <motion.div
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.09 } } }}
        className="shell relative grid items-center gap-14 pt-14 pb-20 lg:grid-cols-2 lg:pt-20 lg:pb-28"
      >
        <div>
          <motion.h1
            variants={rise}
            className="text-[2.5rem] leading-[1.04] font-extrabold tracking-[-0.025em] text-white sm:text-6xl lg:text-[3.5rem]"
          >
            {t.hero.title}
          </motion.h1>
          <motion.p variants={rise} className="mt-6 max-w-lg text-lg leading-relaxed text-white/85">
            {t.hero.body}
          </motion.p>
          <motion.div variants={rise} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <DownloadButton variant="light" className="shadow-lg shadow-black/20 max-sm:w-full" />
            <a
              href="#steps"
              className="font-semibold text-white underline decoration-white/50 decoration-2 underline-offset-8 transition-colors hover:decoration-white"
            >
              {t.hero.seeHow}
            </a>
          </motion.div>
          <motion.p variants={rise} className="mt-5 max-w-md text-sm text-white/70">
            {t.hero.note}
          </motion.p>
        </div>

        {/* Crisp white app window floating over a glass/ledger backing */}
        <motion.div variants={rise} className="relative min-w-0">
          <div
            className="absolute -inset-x-3 -top-5 -bottom-5 rotate-2 rounded-2xl border border-white/15 bg-white/10 backdrop-blur-xs sm:-inset-x-5"
            aria-hidden="true"
          >
            <div className="absolute inset-y-0 start-4 border-s-2 border-dashed border-white/25" />
          </div>
          <div
            className="absolute -inset-x-1 -top-2.5 -bottom-2.5 -rotate-1 rounded-xl bg-white/95 shadow-xl sm:-inset-x-2.5"
            aria-hidden="true"
          />
          <div className="relative shadow-2xl shadow-black/35 rounded-xl">
            <AppPreview />
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}