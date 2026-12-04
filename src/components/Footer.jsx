import { Link } from 'react-router-dom'
import logo from '../assets/logo-horizontal.png'
import { SITE, whatsappLink } from '../config/site.js'
import { useLanguage } from '../i18n/context.js'
import { GitHubIcon, InstagramIcon, WhatsAppIcon } from './icons/BrandIcons.jsx'

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="bg-paper pt-14 pb-8">
      <div className="shell grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <img src={logo} alt="PetroStack Oil Agency Management" loading="lazy" className="h-12 w-auto" />
          <p className="mt-4 max-w-sm text-sm text-muted">{t.footer.about}</p>
        </div>
        <nav aria-label={t.footer.page}>
          <p className="font-bold">{t.footer.page}</p>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            {['problem', 'features', 'steps', 'license', 'faq'].map((id) => (
              <li key={id}>
                <Link to={`/#${id}`} className="transition-colors duration-200 hover:text-crimson">
                  {t.nav[id]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="font-bold">{t.footer.contact}</p>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li>
              <a
                href={whatsappLink(t.faq.message)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition-colors duration-200 hover:text-crimson"
              >
                <WhatsAppIcon className="size-4 shrink-0 text-[#25D366]" />
                WhatsApp <span className="num">{SITE.phoneDisplay}</span>
              </a>
            </li>
            <li>
              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition-colors duration-200 hover:text-crimson"
              >
                <InstagramIcon className="size-4 shrink-0 text-[#E1306C]" />
                Instagram <span className="num">{SITE.instagramHandle}</span>
              </a>
            </li>
            <li>
              <a
                href={SITE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition-colors duration-200 hover:text-crimson"
              >
                <GitHubIcon className="size-4 shrink-0 text-ink" />
                GitHub <span className="num">{SITE.githubHandle}</span>
              </a>
            </li>
            <li>
              {t.footer.developed}: {SITE.developer}
            </li>
          </ul>
        </div>
      </div>
      <div className="shell mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-6 text-sm text-muted">
        <p>
          © <span className="num">{new Date().getFullYear()}</span> PetroStack. {t.footer.rights}
        </p>
        <nav aria-label={t.footer.legal} className="flex items-center gap-6">
          <Link to="/terms" className="transition-colors duration-200 hover:text-crimson">
            {t.footer.terms}
          </Link>
          <Link to="/privacy" className="transition-colors duration-200 hover:text-crimson">
            {t.footer.privacy}
          </Link>
        </nav>
      </div>
    </footer>
  )
}
