import { useState } from 'react'
import {
  CheckCircleIcon,
  ClipboardDocumentCheckIcon,
  ClipboardDocumentIcon,
  KeyIcon,
  LockClosedIcon,
  ShieldCheckIcon,
} from '@heroicons/react/24/outline'
import toast from 'react-hot-toast'
import { SITE, whatsappLink } from '../config/site.js'
import { useLanguage } from '../i18n/context.js'
import { WhatsAppIcon } from './icons/BrandIcons.jsx'
import { Reveal, RevealItem, RevealList } from './Reveal.jsx'

const SAMPLE_MACHINE_ID = 'PS-8F4A-29C1-7E04'
const SAMPLE_JWT =
  'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJhZ2VuY3kiOiJBbGktT2lsLUFnZW5jeSIsIm1hY2hpbmVJZCI6IlBTLThGNEEtMjlDMS03RTA0In0.petrostack_rs256_sig'

const STEP_ICONS = [ClipboardDocumentIcon, WhatsAppIcon, KeyIcon]

export default function LicenseActivation() {
  const { t } = useLanguage()
  const l = t.license

  const [copied, setCopied] = useState(false)
  const [tokenInput, setTokenInput] = useState('')
  const [activated, setActivated] = useState(false)

  const handleCopyMachineId = async () => {
    try {
      await navigator.clipboard.writeText(SAMPLE_MACHINE_ID)
    } catch {
      // Fallback for non-HTTPS local preview
    }
    setCopied(true)
    toast.success(l.toastCopied)
    setTimeout(() => setCopied(false), 2500)
  }

  const handleSimulateActivate = (e) => {
    e.preventDefault()
    if (!tokenInput.trim()) {
      toast.error(l.toastEmpty)
      return
    }
    setActivated(true)
    toast.success(l.toastVerified)
  }

  return (
    <section id="license" className="border-y border-rule bg-paper-deep py-20 sm:py-28">
      <div className="shell grid items-center gap-12 lg:grid-cols-[1fr_0.95fr] lg:gap-16">
        <div>
          <Reveal>
            <h2 className="h-section">{l.title}</h2>
            <p className="mt-4 max-w-lg text-lg text-muted">{l.body}</p>
          </Reveal>

          <RevealList as="ol" className="mt-10 divide-y divide-rule border-y border-rule">
            {l.steps.map((step, i) => {
              const Icon = STEP_ICONS[i]
              return (
                <RevealItem as="li" key={step.title} className="flex items-start gap-4 py-5">
                  <Icon className="mt-0.5 size-6 shrink-0 text-crimson" aria-hidden="true" />
                  <div>
                    <h3 className="text-lg font-bold">{step.title}</h3>
                    <p className="mt-1 text-sm text-muted">{step.text}</p>
                  </div>
                </RevealItem>
              )
            })}
          </RevealList>

          <Reveal delay={0.1} className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
            {l.guarantees.map((item) => (
              <span key={item} className="inline-flex items-center gap-1.5 font-medium text-ink">
                <CheckCircleIcon className="size-4 shrink-0 text-credit" aria-hidden="true" />
                {item}
              </span>
            ))}
          </Reveal>

          <Reveal delay={0.15} className="mt-8">
            <a
              href={whatsappLink(`${l.whatsappMsg} ${SAMPLE_MACHINE_ID}`)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-crimson px-6 text-sm font-semibold text-white transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-crimson-dark hover:shadow-md"
            >
              <WhatsAppIcon className="size-5" />
              {l.whatsappBtn}
              <span className="num">({SITE.phoneDisplay})</span>
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div
            className="app-ui rounded-2xl border border-rule bg-sheet p-6 shadow-[0_18px_50px_-15px_rgba(31,35,40,0.12)] sm:p-7"
            dir="ltr"
          >
            <div className="flex items-center justify-between border-b border-rule pb-4">
              <div className="flex items-center gap-3">
                <div className="grid size-9 place-items-center rounded-lg bg-crimson/10 text-crimson">
                  <ShieldCheckIcon className="size-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-bold text-ink">{l.previewTitle}</p>
                  <p className="text-xs text-muted">{l.previewSub}</p>
                </div>
              </div>

              <span
                className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                  activated ? 'bg-credit/12 text-credit' : 'bg-paper-deep text-muted'
                }`}
              >
                {activated ? l.verifiedBadge : l.trialBadge}
              </span>
            </div>

            <div className="mt-5">
              <label className="block text-xs font-semibold text-muted">{l.machineLabel}</label>
              <div className="mt-1.5 flex items-center justify-between gap-2 rounded-xl border border-rule bg-paper px-3.5 py-2.5">
                <code className="num font-mono text-sm font-semibold tracking-wider text-ink">
                  {SAMPLE_MACHINE_ID}
                </code>
                <button
                  type="button"
                  onClick={handleCopyMachineId}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-rule bg-sheet px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-crimson hover:text-crimson"
                >
                  {copied ? (
                    <>
                      <ClipboardDocumentCheckIcon className="size-4 text-credit" aria-hidden="true" />
                      {l.copiedLabel}
                    </>
                  ) : (
                    <>
                      <ClipboardDocumentIcon className="size-4" aria-hidden="true" />
                      {l.copyLabel}
                    </>
                  )}
                </button>
              </div>
            </div>

            <form onSubmit={handleSimulateActivate} className="mt-5">
              <div className="flex items-center justify-between">
                <label htmlFor="demo-license-key" className="text-xs font-semibold text-muted">
                  {l.pasteLabel}
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setTokenInput(SAMPLE_JWT)
                    setActivated(false)
                  }}
                  className="cursor-pointer text-xs font-semibold text-crimson hover:underline"
                >
                  {l.fillDemo}
                </button>
              </div>

              <textarea
                id="demo-license-key"
                rows={3}
                value={tokenInput}
                onChange={(e) => {
                  setTokenInput(e.target.value)
                  if (activated) setActivated(false)
                }}
                placeholder="eyJhbGciOiJSUzI1NiIs..."
                className="mt-1.5 w-full resize-none rounded-xl border border-rule bg-paper p-3 font-mono text-xs text-ink placeholder:text-muted/50 focus:border-crimson focus:outline-none"
              />

              <button
                type="submit"
                className="mt-4 inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-ink px-4 text-sm font-semibold text-white transition-colors hover:bg-crimson"
              >
                <LockClosedIcon className="size-4" aria-hidden="true" />
                {l.activateBtn}
              </button>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
