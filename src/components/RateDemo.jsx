import { useState } from 'react'
import { useLanguage } from '../i18n/context.js'

const OLD_QTY = 10000
const OLD_RATE = 250
const NEW_QTY = 5000
const SOLD = 8000

const rupees = (n) => `${n < 0 ? '-' : ''}Rs. ${Math.abs(n).toLocaleString('en-PK', { maximumFractionDigits: 0 })}`

function Slider({ label, value, min, max, onChange }) {
  return (
    <label className="block">
      <span className="flex items-baseline justify-between gap-4 text-sm font-medium">
        {label}
        <span className="num whitespace-nowrap font-display text-xl font-bold">Rs. {value}</span>
      </span>
      <input
        type="range"
        dir="ltr"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2 h-6 w-full cursor-pointer accent-crimson"
      />
    </label>
  )
}

export default function RateDemo() {
  const { t } = useLanguage()
  const [newRate, setNewRate] = useState(265)
  const [sellRate, setSellRate] = useState(262)

  const average = (OLD_QTY * OLD_RATE + NEW_QTY * newRate) / (OLD_QTY + NEW_QTY)
  const guess = (sellRate - OLD_RATE) * SOLD
  const real = Math.round((sellRate - average) * SOLD)

  return (
    <div className="rounded-2xl border border-rule bg-sheet p-6 shadow-xl shadow-maroon/8 sm:p-8">
      <h3 className="text-2xl font-bold">{t.rate.title}</h3>
      <p className="mt-2 text-muted">{t.rate.body}</p>

      <div className="mt-6 space-y-5">
        <Slider label={t.rate.newRate} value={newRate} min={235} max={285} onChange={setNewRate} />
        <Slider label={t.rate.sellRate} value={sellRate} min={240} max={295} onChange={setSellRate} />
      </div>

      <dl className="mt-6 divide-y divide-rule rounded-lg border border-rule bg-paper/60 px-4">
        <div className="flex items-center justify-between gap-3 py-2.5">
          <dt className="text-sm">{t.rate.avg}</dt>
          <dd className="num whitespace-nowrap font-semibold">Rs. {average.toFixed(2)}</dd>
        </div>
        <div className="flex items-center justify-between gap-3 py-2.5">
          <dt className="text-sm">{t.rate.guess}</dt>
          <dd className="num whitespace-nowrap font-semibold text-muted">{rupees(guess)}</dd>
        </div>
        <div className="flex items-center justify-between gap-3 py-2.5">
          <dt className="text-sm font-bold">{t.rate.real}</dt>
          <dd className={`num text-lg font-bold ${real >= 0 ? 'text-credit' : 'text-crimson'}`}>{rupees(real)}</dd>
        </div>
        <div className="flex items-center justify-between gap-3 py-2.5">
          <dt className="text-sm">{t.rate.gap}</dt>
          <dd className="num whitespace-nowrap font-semibold text-crimson">{rupees(guess - real)}</dd>
        </div>
      </dl>

      {sellRate < newRate && (
        <p role="status" className="mt-4 rounded-lg bg-crimson/10 px-4 py-3 text-sm font-medium text-crimson-dark">
          {t.rate.below}
        </p>
      )}
      <p className="mt-4 text-sm text-muted">{t.rate.foot}</p>
    </div>
  )
}
