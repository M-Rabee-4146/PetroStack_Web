import mark from '../assets/logo-mark-white.png'
import { SITE, whatsappLink } from '../config/site.js'
import { useLanguage } from '../i18n/context.js'
import DownloadButton from './DownloadButton.jsx'
import { WhatsAppIcon } from './icons/BrandIcons.jsx'
import { Reveal } from './Reveal.jsx'

export default function FinalCta() {
  const { t } = useLanguage()

  return (
    <section className="on-dark relative overflow-hidden bg-gradient-to-br from-crimson to-maroon py-20 text-white sm:py-28">
      <img
        src={mark}
        alt=""
        loading="lazy"
        className="pointer-events-none absolute -end-16 -bottom-24 w-96 opacity-10"
      />
      <Reveal className="shell relative">
        <h2 className="max-w-3xl text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-6xl">{t.cta.title}</h2>
        <p className="mt-6 max-w-lg text-lg text-white/80">{t.cta.body}</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <DownloadButton variant="light" />
          <a
            href={whatsappLink(t.cta.message)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full border border-white/45 px-7 font-semibold transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-white/10"
          >
            <WhatsAppIcon className="size-5" />
            {t.cta.whatsapp}
            <span className="num">{SITE.phoneDisplay}</span>
          </a>
        </div>
      </Reveal>
    </section>
  )
}
