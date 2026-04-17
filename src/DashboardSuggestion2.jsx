const outcomeGroups = [
  {
    label: 'Positive',
    color: 'text-emerald-400',
    border: 'border-emerald-500/30',
    bg: 'bg-emerald-500/5',
    bar: 'bg-emerald-500',
    items: [
      { label: 'Booked Meeting', count: 3,  pct: 1 },
      { label: 'Follow Up',      count: 13, pct: 2 },
    ],
  },
  {
    label: 'Unreachable',
    color: 'text-amber-400',
    border: 'border-amber-500/30',
    bg: 'bg-amber-500/5',
    bar: 'bg-amber-500',
    items: [
      { label: 'Voicemail',      count: 292, pct: 51 },
      { label: "Didn't Pick Up", count: 95,  pct: 17 },
      { label: 'Gatekeeper',     count: 95,  pct: 17 },
      { label: 'Pending',        count: 8,   pct: 1  },
    ],
  },
  {
    label: 'Negative',
    color: 'text-red-400',
    border: 'border-red-500/30',
    bg: 'bg-red-500/5',
    bar: 'bg-red-500',
    items: [
      { label: 'Disqualified',     count: 25, pct: 4 },
      { label: 'Failed',           count: 15, pct: 3 },
      { label: 'No Outcome',       count: 18, pct: 3 },
      { label: 'Remove from List', count: 4,  pct: 1 },
    ],
  },
]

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

export default function DashboardSuggestion2() {
  return (
    <div className="min-h-screen bg-gray-950 text-white px-6 py-8 font-sans">
      {/* Issue / Solution card */}
      <div className="bg-gray-800 border border-gray-700 rounded-xl px-5 py-4 mb-6 flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <span className="text-xs font-semibold uppercase tracking-wide text-red-400">Issue</span>
          <p className="text-gray-300 text-sm mt-1">Call outcomes are listed as a flat, unsorted mix of positive, negative, and unreachable results — making it impossible to quickly assess campaign health or spot patterns.</p>
        </div>
        <div className="w-px bg-gray-700 hidden sm:block" />
        <div className="flex-1">
          <span className="text-xs font-semibold uppercase tracking-wide text-emerald-400">Solution</span>
          <p className="text-gray-300 text-sm mt-1">Group outcomes by semantic meaning — Positive, Unreachable, and Negative — so the user immediately sees where calls are going and why, without reading every individual label.</p>
        </div>
      </div>

      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-white tracking-tight">
          Dashboard <span className="text-gray-400 font-normal">All Campaigns</span>
        </h1>

        {/* Date range button */}
        <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gray-800 border border-gray-700 text-gray-300 text-sm hover:bg-gray-700 hover:text-white transition-colors flex-shrink-0">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          <span>Date range</span>
        </button>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard label="Total Calls"    value="568"  />
        <StatCard label="Connect Rate"   value="29%"  />
        <StatCard label="Booked Meetings" value="3"   />
        <StatCard label="Response Rate"  value="0.5%" />
      </div>

      {/* Call Outcomes */}
      <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 mb-8">
        <h2 className="text-lg font-semibold text-white mb-5">Call Outcomes</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {outcomeGroups.map((group) => {
            const groupTotal = group.items.reduce((s, i) => s + i.count, 0)
            const groupPct   = group.items.reduce((s, i) => s + i.pct,   0)
            return (
              <div key={group.label} className={`rounded-xl border ${group.border} ${group.bg} p-4`}>
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-xs font-bold uppercase tracking-wide ${group.color}`}>{group.label}</span>
                  <span className="text-gray-400 text-xs">{groupTotal} calls · {groupPct}%</span>
                </div>
                <div className="flex flex-col gap-2">
                  {group.items.map((item) => (
                    <div key={item.label} className="flex items-center gap-2">
                      <span className="text-gray-300 text-xs w-32 flex-shrink-0">{item.label}</span>
                      <div className="flex-1 bg-gray-700 rounded-full h-2 overflow-hidden">
                        <div className={`${group.bar} h-full rounded-full opacity-80`} style={{ width: `${item.pct}%` }} />
                      </div>
                      <span className="text-gray-400 text-xs w-14 text-right flex-shrink-0">{item.count} ({item.pct}%)</span>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Campaign Comparison */}
      <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
        <h2 className="text-lg font-semibold text-white mb-5">
          Campaign Comparison
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-700">
                {['Campaign', 'Status', 'Calls', 'Connect %', 'Meetings', 'Response %'].map(
                  (h) => (
                    <th
                      key={h}
                      className="text-left text-gray-400 font-medium pb-3 pr-6 uppercase text-xs tracking-wide"
                    >
                      {h}
                    </th>
                  )
                )}
              </tr>
            </thead>
            <tbody>
              {campaigns.map((c) => (
                <tr
                  key={c.name}
                  className="border-b border-gray-700/50 hover:bg-gray-700/30 transition-colors"
                >
                  <td className="py-3 pr-6 text-white font-medium">{c.name}</td>
                  <td className="py-3 pr-6">
                    <StatusBadge status={c.status} />
                  </td>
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
    </div>
  )
}
