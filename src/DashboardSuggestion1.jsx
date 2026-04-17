import React from 'react'

const outcomeData = [
  { label: 'Booked Meeting', count: 3,   pct: 1,  color: 'bg-emerald-500' },
  { label: 'Follow Up',      count: 13,  pct: 2,  color: 'bg-blue-500'    },
  { label: 'Disqualified',   count: 25,  pct: 4,  color: 'bg-red-500'     },
  { label: 'No Outcome',     count: 18,  pct: 3,  color: 'bg-slate-500'   },
  { label: 'Gatekeeper',     count: 95,  pct: 17, color: 'bg-amber-500'   },
  { label: "Didn't Pick Up", count: 95,  pct: 17, color: 'bg-orange-500'  },
  { label: 'Voicemail',      count: 292, pct: 51, color: 'bg-purple-500'  },
  { label: 'Failed',         count: 15,  pct: 3,  color: 'bg-pink-500'    },
  { label: 'Pending',        count: 8,   pct: 1,  color: 'bg-cyan-500'    },
  { label: 'Remove from List', count: 4, pct: 1,  color: 'bg-rose-400'    },
]

const campaigns = [
  {
    name: 'DevOps Live London',
    status: 'Running',
    calls: 200,
    connectPct: '26%',
    meetings: 3,
    responsePct: '2%',
  },
]

function StatCard({ label, value }) {
  return (
    <div className="bg-gray-800 rounded-xl p-5 flex flex-col gap-1 border border-gray-700">
      <span className="text-gray-400 text-sm font-medium uppercase tracking-wide">
        {label}
      </span>
      <span className="text-white text-3xl font-bold">{value}</span>
    </div>
  )
}

function StatusBadge({ status }) {
  const colors = {
    Running: 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40',
    Paused:  'bg-amber-500/20  text-amber-400  border border-amber-500/40',
    Stopped: 'bg-red-500/20    text-red-400    border border-red-500/40',
  }
  return (
    <span
      className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
        colors[status] ?? 'bg-gray-600 text-gray-300'
      }`}
    >
      {status}
    </span>
  )
}

export default function DashboardSuggestion1() {
  const [section, setSection] = React.useState('Campaigns')
  const sections = ['Campaigns', 'Call Outcomes']

  return (
    <div className="min-h-screen bg-gray-950 text-white px-6 py-8 font-sans">
      {/* Issue / Solution card */}
      <div className="bg-gray-800 border border-gray-700 rounded-xl px-5 py-4 mb-6 flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <span className="text-xs font-semibold uppercase tracking-wide text-red-400">Issue</span>
          <p className="text-gray-300 text-sm mt-1">The dashboard presents too much data at once — metrics, outcomes, and table are all visible simultaneously, making it hard to scan and extract meaningful insights quickly.</p>
        </div>
        <div className="w-px bg-gray-700 hidden sm:block" />
        <div className="flex-1">
          <span className="text-xs font-semibold uppercase tracking-wide text-emerald-400">Solution</span>
          <p className="text-gray-300 text-sm mt-1">Organise the dashboard into focused category tabs — Overview, Call Outcomes, and Campaigns — so users see only the data relevant to their current task instead of everything at once.</p>
        </div>
      </div>

      {/* Header + inline stat widgets */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white tracking-tight mb-4">
          Dashboard <span className="text-gray-400 font-normal">All Campaigns</span>
        </h1>
        <div className="flex flex-wrap gap-3">
          {[
            { label: 'Total Calls',     value: '568'  },
            { label: 'Connect Rate',    value: '29%'  },
            { label: 'Booked Meetings', value: '3'    },
            { label: 'Response Rate',   value: '0.5%' },
          ].map(({ label, value }) => (
            <div key={label} className="flex items-center gap-2.5 bg-gray-800 border border-gray-700 rounded-lg px-4 py-2">
              <span className="text-gray-400 text-xs">{label}</span>
              <span className="text-white font-bold text-sm">{value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Category tabs */}
        <div className="flex gap-1 border-b border-gray-700 mb-8">
          {sections.map((s) => (
            <button
              key={s}
              onClick={() => setSection(s)}
              className={`px-4 py-2.5 text-sm font-medium transition-colors border-b-2 -mb-px ${
                section === s
                  ? 'border-violet-500 text-white'
                  : 'border-transparent text-gray-400 hover:text-gray-200'
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Call Outcomes */}
        {section === 'Call Outcomes' && (
          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <div className="flex flex-col gap-3">
              {[...outcomeData].sort((a, b) => b.pct - a.pct).map((item) => (
                <div key={item.label} className="flex items-center gap-3">
                  {/* Label */}
                  <span className="text-gray-300 text-xs w-36 flex-shrink-0 text-right">{item.label}</span>
                  {/* Bar track */}
                  <div className="flex-1 bg-gray-700 rounded-full h-3 overflow-hidden">
                    <div
                      className={`${item.color} h-full rounded-full`}
                      style={{ width: `${item.pct}%` }}
                    />
                  </div>
                  {/* Count + % */}
                  <div className="flex items-center gap-1.5 w-24 flex-shrink-0">
                    <span className="text-white text-xs font-medium">{item.count}</span>
                    <span className="text-gray-500 text-xs">({item.pct}%)</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Campaigns */}
        {section === 'Campaigns' && (
          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <div className="flex justify-end mb-4">
              <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gray-700 border border-gray-600 text-gray-300 text-sm hover:bg-gray-600 hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                <span>Date range</span>
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-700">
                    {['Campaign', 'Status', 'Calls', 'Connect %', 'Meetings', 'Response %'].map((h) => (
                      <th key={h} className="text-left text-gray-400 font-medium pb-3 pr-6 uppercase text-xs tracking-wide">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {campaigns.map((c) => (
                    <tr key={c.name} className="border-b border-gray-700/50 hover:bg-gray-700/30 transition-colors">
                      <td className="py-3 pr-6 text-white font-medium">{c.name}</td>
                      <td className="py-3 pr-6"><StatusBadge status={c.status} /></td>
                      <td className="py-3 pr-6 text-gray-300">{c.calls}</td>
                      <td className="py-3 pr-6 text-gray-300">{c.connectPct}</td>
                      <td className="py-3 pr-6 text-gray-300">{c.meetings}</td>
                      <td className="py-3 pr-6 text-gray-300">{c.responsePct}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
    </div>
  )
}
