import { useState } from 'react'
import { motion } from 'framer-motion'
import { CloudArrowUpIcon, LockClosedIcon } from '@heroicons/react/24/outline'
import logo from '../../assets/logo-horizontal.png'

// All values below are sample data used to illustrate the screens.
const frame = 'app-ui font-body text-ink'

export function LedgerVisual() {
  const rows = [
    ['01 Dec', 'Opening balance', '', '210,000'],
    ['02 Dec', 'Sale, diesel 1,000 L', '+ 275,200', '485,200'],
    ['03 Dec', 'Payment received', '- 200,000', '285,200'],
    ['03 Dec', 'Sale, 20W-50 x 10', '+ 52,000', '337,200'],
  ]
  return (
    <div
      dir="ltr"
      className={`${frame} ruled overflow-x-auto rounded-xl border border-rule shadow-xl shadow-maroon/10`}
    >
      <div className="flex h-20 items-center justify-between gap-3 border-b-2 border-crimson bg-sheet px-5">
        <div>
          <p className="font-bold">Al-Noor Transport</p>
          <p className="text-xs text-muted">Customer ledger, sample</p>
        </div>
        <p className="num font-bold text-credit">Rs. 337,200 Dr</p>
      </div>
      <table className="w-full text-xs sm:text-sm">
        <tbody>
          {rows.map(([date, what, change, balance]) => (
            <tr key={what} className="h-10">
              <td className="num border-e-2 border-crimson/50 px-3 whitespace-nowrap text-muted">{date}</td>
              <td className="px-3">{what}</td>
              <td className={`num px-2 whitespace-nowrap ${change.startsWith('-') ? 'text-credit' : ''}`}>{change}</td>
              <td className="num px-3 text-right font-semibold">{balance}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="h-10" />
    </div>
  )
}

export function ProfitVisual() {
  const items = [
    ['Petrol (PMG)', '12,000 L', 60, false],
    ['Diesel (HSD)', '18,000 L', 90, false],
    ['20W-50, 4 L', '14 cans, low', 12, true],
  ]
  return (
    <div dir="ltr" className={`${frame} rounded-xl bg-sheet p-6 shadow-xl shadow-maroon/10`}>
      <div className="space-y-5">
        {items.map(([name, qty, level, low]) => (
          <div key={name}>
            <div className="flex justify-between gap-3 text-sm">
              <span className="font-semibold">{name}</span>
              <span className={`num ${low ? 'font-bold text-crimson' : 'text-muted'}`}>{qty}</span>
            </div>
            <div className="mt-2 h-3 overflow-hidden rounded-full bg-paper-deep">
              <div className={`h-full rounded-full ${low ? 'bg-crimson' : 'bg-ink'}`} style={{ width: `${level}%` }} />
            </div>
          </div>
        ))}
      </div>
      <div className="num mt-6 rounded-lg bg-paper p-4 text-center text-xs sm:text-sm">
        (10,000 × 250 + 5,000 × 265) ÷ 15,000 = <strong>Rs. 255.00 / L</strong>
      </div>
    </div>
  )
}

export function LiquidityVisual() {
  const rows = [
    ['Payments in', '+ 9,410,250', 'text-credit'],
    ['Purchases paid', '- 5,904,850', 'text-crimson'],
    ['Expenses paid', '- 385,000', 'text-crimson'],
  ]
  return (
    <div dir="ltr" className={`${frame} overflow-hidden rounded-xl bg-sheet shadow-xl shadow-maroon/10`}>
      <dl className="divide-y divide-rule px-6">
        {rows.map(([k, v, c]) => (
          <div key={k} className="flex justify-between py-4">
            <dt>{k}</dt>
            <dd className={`num font-semibold ${c}`}>{v}</dd>
          </div>
        ))}
      </dl>
      <div className="flex flex-wrap items-center justify-between gap-2 bg-ink px-6 py-5 text-white">
        <span>Available balance</span>
        <span className="num font-display text-2xl font-bold">Rs. 3,120,400</span>
      </div>
    </div>
  )
}

export function BackupVisual() {
  return (
    <div dir="ltr" className="app-ui flex h-full min-h-[11.5rem] flex-col justify-between gap-3 font-body">
      {[
        [LockClosedIcon, 'agency-backup.oab', 'Encrypted file on your PC or USB'],
        [CloudArrowUpIcon, 'Google Drive', 'Optional, in your own account'],
      ].map((row) => {
        const [Icon, title, sub] = row
        return (
          <div key={title} className="flex flex-1 items-center gap-4 rounded-xl border border-white/15 bg-white/8 p-4 transition-colors duration-200 hover:bg-white/12">
            <Icon className="size-7 shrink-0" aria-hidden="true" />
            <div>
              <p className="font-semibold">{title}</p>
              <p className="text-sm text-white/65">{sub}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export function AuditVisual() {
  const log = [
    ['14:22', 'Bilal', 'added a sale'],
    ['14:40', 'Admin', 'edited a purchase'],
    ['15:05', 'Admin', 'changed Bilal’s access'],
  ]
  return (
    <ul
      dir="ltr"
      className="app-ui flex h-full min-h-[11.5rem] flex-col justify-center divide-y divide-white/12 rounded-xl border border-white/15 bg-white/8 px-5 font-body text-sm"
    >
      {log.map(([time, who, what]) => (
        <li key={time} className="flex gap-4 py-3.5">
          <span className="num text-white/60">{time}</span>
          <span>
            <strong>{who}</strong> {what}
          </span>
        </li>
      ))}
    </ul>
  )
}

const SIZES = { A4: 'w-40 h-52', A5: 'w-32 h-42', '80mm': 'w-20 h-52' }

export function PrintVisual() {
  const [size, setSize] = useState('A4')
  return (
    <div dir="ltr" className={`${frame} flex h-full min-h-[21.5rem] flex-col justify-between rounded-xl bg-paper-deep p-5`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1.5">
          {Object.keys(SIZES).map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={size === s}
              onClick={() => setSize(s)}
              className={`cursor-pointer rounded-full px-3.5 py-1 text-xs font-semibold transition-all duration-200 ${
                size === s ? 'bg-ink text-white shadow-sm' : 'bg-sheet text-ink hover:bg-white hover:text-crimson'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-muted">
          <span className="rounded-md border border-rule bg-sheet px-2 py-0.5">Print</span>
          <span className="rounded-md border border-crimson/25 bg-crimson/8 px-2 py-0.5 text-crimson">PDF</span>
        </div>
      </div>
      <div className="mt-4 flex flex-1 items-center justify-center">
        <motion.div layout className={`${SIZES[size]} rounded-sm bg-white p-3 shadow-lg ring-1 ring-black/5`}>
          <motion.img layout="position" src={logo} alt="" className="w-full" />
          <div className="mt-3 space-y-2" aria-hidden="true">
            {[100, 75, 90, 60, 85].map((w) => (
              <div key={w} className="h-1.5 rounded bg-ink/12" style={{ width: `${w}%` }} />
            ))}
            <div className="ms-auto mt-4 h-2.5 w-1/2 rounded bg-crimson" />
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export function KeysVisual() {
  const keys = [
    ['F1', 'Dashboard'],
    ['F2', 'Sales'],
    ['F3', 'Purchases'],
    ['F5', 'Parties'],
    ['Ctrl N', 'New entry'],
    ['Ctrl P', 'Print / PDF'],
  ]
  return (
    <div dir="ltr" className={`${frame} grid h-full min-h-[21.5rem] grid-cols-2 gap-3 rounded-xl bg-paper-deep p-5 sm:grid-cols-3`}>
      {keys.map(([k, label]) => (
        <div
          key={k}
          className="flex flex-col items-center justify-center rounded-xl border border-b-4 border-rule bg-sheet py-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-crimson/40"
        >
          <kbd className="font-display text-2xl font-bold">{k}</kbd>
          <span className="mt-1 text-xs text-muted">{label}</span>
        </div>
      ))}
    </div>
  )
}
