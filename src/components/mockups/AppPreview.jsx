import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArchiveBoxIcon, ChartPieIcon, UsersIcon } from '@heroicons/react/20/solid'
import mark from '../../assets/logo-mark.png'
import { SCREENSHOTS } from '../../config/media.js'

// Sample data only. Net worth = balance + receivables + stock value - payables.
const TABS = [
  { id: 'dashboard', label: 'Dashboard', icon: ChartPieIcon },
  { id: 'parties', label: 'Parties', icon: UsersIcon },
  { id: 'stock', label: 'Stock', icon: ArchiveBoxIcon },
]

const PARTIES = [
  ['Al-Noor Transport', 'Customer', 'Rs. 485,200', 'Dr'],
  ['City Fuel Depot', 'Supplier', 'Rs. 1,240,000', 'Cr'],
  ['Madina Fleet', 'Vehicle', 'Rs. 192,750', 'Dr'],
  ['Hamza Lubricants', 'Customer', 'Rs. 86,400', 'Dr'],
  ['Sadiq & Sons', 'Supplier', 'Rs. 460,000', 'Cr'],
]

const STOCK = [
  ['Petrol (PMG)', '12,000 L', '254.20', '3,050,400'],
  ['Diesel (HSD)', '18,000 L', '266.85', '4,803,300'],
  ['20W-50, 4 L', '14 cans', '4,150', '58,100'],
  ['Hydraulic 68', '32 drums', '68,500', '2,192,000'],
]

const BARS = [38, 52, 46, 64, 58, 75, 69, 88, 72, 94, 83, 100]

function DashboardView() {
  return (
    <div className="space-y-3">
      <div className="rounded-lg bg-gradient-to-br from-crimson to-crimson-dark p-4 text-white">
        <p className="text-xs opacity-85">Business net worth</p>
        <p className="num mt-1 text-2xl font-bold sm:text-3xl">Rs. 18,364,200</p>
        <div className="mt-3 grid grid-cols-3 gap-2 border-t border-white/25 pt-3 text-[11px] sm:text-xs">
          {[
            ['Balance', '3,120,400'],
            ['Receivables', '6,840,000'],
            ['Payables', '1,700,000'],
          ].map(([k, v]) => (
            <div key={k}>
              <p className="opacity-75">{k}</p>
              <p className="num font-semibold">{v}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="rounded-lg border border-black/8 bg-white p-4">
        <div className="flex justify-between text-xs">
          <span className="font-semibold">Sales, last 12 days</span>
          <span className="num text-muted">Stock value Rs. 10,103,800</span>
        </div>
        <div className="mt-3 flex h-24 items-end gap-1.5" aria-hidden="true">
          {BARS.map((h, i) => (
            <motion.i
              key={i}
              initial={{ height: 0 }}
              animate={{ height: `${h}%` }}
              transition={{ delay: 0.35 + i * 0.035, duration: 0.5 }}
              className={`flex-1 rounded-t-sm ${i === BARS.length - 1 ? 'bg-crimson' : 'bg-ink/15'}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

function Table({ head, rows, render }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-black/8 bg-white">
      <table className="w-full text-left text-[11px] sm:text-xs">
        <thead className="bg-black/3 text-muted">
          <tr>
            {head.map((h) => (
              <th key={h} className="px-2.5 py-2.5 font-medium sm:px-3">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-black/6">{rows.map(render)}</tbody>
      </table>
    </div>
  )
}

const VIEWS = {
  dashboard: <DashboardView />,
  parties: (
    <Table
      head={['Party', 'Type', 'Balance']}
      rows={PARTIES}
      render={([name, type, amount, side]) => (
        <tr key={name}>
          <td className="px-2.5 py-3 font-semibold sm:px-3">{name}</td>
          <td className="px-2.5 py-3 text-muted sm:px-3">{type}</td>
          <td className={`num px-2.5 py-3 font-semibold sm:px-3 ${side === 'Dr' ? 'text-credit' : 'text-crimson'}`}>
            {amount} {side}
          </td>
        </tr>
      )}
    />
  ),
  stock: (
    <Table
      head={['Product', 'Quantity', 'Avg cost', 'Value']}
      rows={STOCK}
      render={([name, qty, cost, value]) => (
        <tr key={name}>
          <td className="px-2.5 py-3 font-semibold sm:px-3">{name}</td>
          <td className={`num px-2.5 py-3 sm:px-3 ${qty === '14 cans' ? 'font-semibold text-crimson' : ''}`}>
            {qty}
            {qty === '14 cans' && ' (low)'}
          </td>
          <td className="num px-2.5 py-3 sm:px-3">{cost}</td>
          <td className="num px-2.5 py-3 sm:px-3">{value}</td>
        </tr>
      )}
    />
  ),
}

export default function AppPreview() {
  const [tab, setTab] = useState('dashboard')

  return (
    <div
      dir="ltr"
      lang="en"
      className="app-ui overflow-hidden rounded-xl border border-black/10 bg-[#f4f5f6] font-body shadow-2xl shadow-maroon/30"
    >
      <div className="flex items-center justify-between border-b border-black/8 bg-white px-3 py-2">
        <div className="flex items-center gap-2">
          <img src={mark} alt="" className="h-5 w-auto" />
          <span className="text-xs font-bold">PetroStack</span>
        </div>
        <span className="rounded-full bg-paper px-2 py-0.5 text-[10px] font-medium text-muted">Sample data</span>
      </div>
      <div className="flex gap-1 border-b border-black/8 bg-white px-2 py-1.5">
        {TABS.map((item) => {
          const { id, label } = item
          const Icon = item.icon
          return (
            <button
              key={id}
              type="button"
              aria-pressed={tab === id}
              onClick={() => setTab(id)}
              className={`relative flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold ${tab === id ? 'text-white' : 'text-muted hover:text-ink'}`}
            >
              {tab === id && <motion.span layoutId="tab-pill" className="absolute inset-0 rounded-md bg-ink" />}
              <Icon className="relative size-3.5" aria-hidden="true" />
              <span className="relative">{label}</span>
            </button>
          )
        })}
      </div>
      <div className="min-h-[18.5rem] p-3">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={tab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {SCREENSHOTS[tab] ? (
              <img src={SCREENSHOTS[tab]} alt={`PetroStack ${tab} screen`} className="w-full rounded-lg" />
            ) : (
              VIEWS[tab]
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
