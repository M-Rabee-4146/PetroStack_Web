import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Bars3Icon, LanguageIcon, XMarkIcon } from '@heroicons/react/24/outline'
import logo from '../assets/logo-horizontal.png'
import { useLanguage } from '../i18n/context.js'
import DownloadButton from './DownloadButton.jsx'

export default function Header() {
  const { t, toggle } = useLanguage()
  const [open, setOpen] = useState(false)
const links = ['problem', 'features', 'steps', 'license', 'faq']

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper/95 backdrop-blur-sm">
      <div className="shell flex h-18 items-center justify-between gap-3">
        <Link to="/#top" aria-label="PetroStack">
          <img
            src={logo}
            alt="PetroStack Oil Agency Management"
            width="900"
            height="246"
            className="h-8 w-auto sm:h-10"
          />
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-muted lg:flex">
          {links.map((id) => (
            <Link key={id} to={`/#${id}`} className="transition-colors duration-200 hover:text-crimson">
              {t.nav[id]}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggle}
            aria-label={t.switchAria}
            className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full border border-rule bg-sheet px-3 text-sm font-semibold transition-all duration-200 ease-out hover:border-crimson hover:text-crimson active:scale-[0.98]"
          >
            <LanguageIcon className="size-4" aria-hidden="true" />
            {t.switchLabel}
          </button>
          <DownloadButton short className="max-sm:hidden" />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={t.nav.menu}
            className="grid size-10 cursor-pointer place-items-center rounded-full border border-rule lg:hidden"
          >
            {open ? <XMarkIcon className="size-5" /> : <Bars3Icon className="size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            className="overflow-hidden border-t border-rule lg:hidden"
          >
            <div className="shell flex flex-col gap-1 py-3">
              {links.map((id) => (
                <Link key={id} to={`/#${id}`} onClick={() => setOpen(false)} className="py-2 font-medium">
                  {t.nav[id]}
                </Link>
              ))}
              <DownloadButton className="mt-2 sm:hidden" />
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
