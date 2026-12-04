import { ArrowDownTrayIcon } from '@heroicons/react/20/solid'
import toast from 'react-hot-toast'
import { SITE, whatsappLink } from '../config/site.js'
import { useLanguage } from '../i18n/context.js'

const STYLES = {
  primary: 'bg-crimson text-white hover:bg-crimson-dark',
  light: 'bg-white text-maroon hover:bg-paper',
}

export default function DownloadButton({ short = false, variant = 'primary', className = '' }) {
  const { t } = useLanguage()
  const label = short ? t.download.short : t.download.long
  const classes = `inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0 ${
    short ? 'min-h-10 px-4 text-sm' : 'min-h-13 px-7 text-base shadow-sm hover:shadow-md'
  } ${STYLES[variant]} ${className}`
  const content = (
    <>
      <ArrowDownTrayIcon className="size-5 shrink-0" aria-hidden="true" />
      {label}
    </>
  )

  if (SITE.downloadUrl) {
    return (
      <a href={SITE.downloadUrl} rel="noopener noreferrer" className={classes}>
        {content}
      </a>
    )
  }

  const notify = () =>
    toast(
      <span>
        <strong className="block">{t.download.pendingTitle}</strong>
        <a
          className="font-semibold text-crimson underline"
          href={whatsappLink(t.download.message)}
          target="_blank"
          rel="noreferrer"
        >
          {t.download.pendingBody}
        </a>
      </span>,
      { id: 'download' },
    )

  return (
    <button type="button" onClick={notify} className={`cursor-pointer ${classes}`}>
      {content}
    </button>
  )
}
