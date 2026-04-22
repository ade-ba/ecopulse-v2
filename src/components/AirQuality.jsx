import { Star } from 'lucide-react'
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts'
import { useApp } from '../context/AppContext'

const POLLUTANTS = [
  { key:'pm25', label:'PM2.5', unit:'μg/m³', safe:25,  max:80,  color:'#3d7a3d' },
  { key:'pm10', label:'PM10',  unit:'μg/m³', safe:50,  max:110, color:'#3a7fa8' },
  { key:'no2',  label:'NO₂',   unit:'μg/m³', safe:40,  max:80,  color:'#c4862e' },
  { key:'o3',   label:'O₃',    unit:'μg/m³', safe:100, max:130, color:'#c05530' },
]

function GaugeBlock({ label, value, max, unit, safe, color }) {
  const pct = Math.min((value / max) * 100, 100)
  const r   = 30
  const circ = 2 * Math.PI * r
  const safe_ = value <= safe

  return (
    <div className="flex flex-col items-center gap-2 p-4 bg-sand-100 dark:bg-ink-800 rounded-xl border border-sand-200 dark:border-ink-600">
      <div className="relative w-20 h-20">
        <svg viewBox="0 0 72 72" className="w-full h-full -rotate-90">
          <circle cx="36" cy="36" r={r} fill="none" stroke="rgba(0,0,0,0.06)" strokeWidth="6" className="dark:stroke-white/8" />
          <circle cx="36" cy="36" r={r} fill="none" stroke={color} strokeWidth="6"
            strokeDasharray={`${(pct/100)*circ} ${circ}`} strokeLinecap="round"
            style={{ transition:'stroke-dasharray 1.2s cubic-bezier(0.4,0,0.2,1)' }} />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-mono font-medium text-base leading-none" style={{ color }}>{value}</span>
          <span className="font-mono text-[8px] text-clay-400 dark:text-sand-500">{unit}</span>
        </div>
      </div>
      <p className="label-caps">{label}</p>
      <span className={`font-sans text-[10px] font-semibold ${safe_ ? 'text-forest-500 dark:text-forest-400' : 'text-ember-500 dark:text-ember-400'}`}>
        {safe_ ? '✓ Safe' : '⚠ Elevated'}
      </span>
    </div>
  )
}

const ChartTip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white dark:bg-ink-700 border border-sand-200 dark:border-ink-500 rounded-xl px-3.5 py-2.5 shadow-warm">
      <p className="label-caps mb-1.5">{label}</p>
      {payload.map(p => (
        <p key={p.dataKey} style={{ color:p.color }} className="font-sans text-xs mt-0.5">
          {p.name}: <strong>{p.value}</strong>
        </p>
      ))}
    </div>
  )
}

export default function AirQuality() {
  const { weatherData: w, loading, favorites, toggleFavorite } = useApp()
  const favId = 'section-airquality'
  const isFav = favorites.includes(favId)

  if (loading) return (
    <div className="paper p-5 animate-fade-up">
      <div className="skeleton h-4 w-36 mb-4" />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
        {[...Array(4)].map((_,i) => <div key={i} className="skeleton h-36 rounded-xl" />)}
      </div>
      <div className="skeleton h-48 rounded-xl" />
    </div>
  )
  if (!w) return null

  return (
    <div className="paper p-5 sm:p-6 animate-fade-up" style={{ animationDelay:'0.15s' }}>

      {/* Editorial header */}
      <div className="flex items-start justify-between mb-5">
        <div className="flex-1">
          <div className="h-0.5 bg-clay-700 dark:bg-sand-300 mb-0.5 w-16" />
          <div className="h-px  bg-clay-700 dark:bg-sand-300 mb-3 w-16" />
          <div className="flex items-center gap-3 flex-wrap">
            <h2 className="font-serif font-black text-2xl text-clay-800 dark:text-sand-50 italic">Air Quality</h2>
            <span
              className="font-mono text-[10px] px-2.5 py-1 rounded-full border"
              style={{ color:w.aqiInfo.color, borderColor:w.aqiInfo.color+'50', background:w.aqiInfo.color+'15' }}
            >
              AQI {w.aqi} · {w.aqiInfo.label}
            </span>
          </div>
        </div>
        <button onClick={() => toggleFavorite(favId)}
          className={`w-9 h-9 flex items-center justify-center rounded-xl border-2 cursor-pointer transition-all duration-200 flex-shrink-0
            ${isFav ? 'border-sand-400 bg-sand-100 dark:bg-ink-600 text-clay-600 dark:text-sand-300'
                    : 'border-sand-200 dark:border-ink-500 text-clay-300 dark:text-sand-600 hover:border-clay-500 hover:text-clay-600'}`}>
          <Star size={14} fill={isFav ? 'currentColor' : 'none'} />
        </button>
      </div>

      {/* Gauges */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {POLLUTANTS.map(p => <GaugeBlock key={p.key} value={w[p.key]} {...p} />)}
      </div>

      {/* Trend chart */}
      <div>
        <p className="label-caps mb-3">7-Day Trend · PM2.5 & PM10 (μg/m³)</p>
        <ResponsiveContainer width="100%" height={190}>
          <AreaChart data={w.aqTrend} margin={{ top:5, right:5, left:-25, bottom:0 }}>
            <defs>
              <linearGradient id="v2g1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#3d7a3d" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#3d7a3d" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="v2g2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#3a7fa8" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#3a7fa8" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" vertical={false} className="dark:[stroke:rgba(255,255,255,0.06)]" />
            <XAxis dataKey="day" tick={{ fill:'#9e6438', fontSize:10, fontFamily:'Fira Code' }} axisLine={false} tickLine={false} />
            <YAxis                tick={{ fill:'#9e6438', fontSize:10, fontFamily:'Fira Code' }} axisLine={false} tickLine={false} />
            <Tooltip content={<ChartTip />} />
            <Legend wrapperStyle={{ fontSize:11, fontFamily:'IBM Plex Sans', paddingTop:8 }} />
            <Area type="monotone" dataKey="pm25" name="PM2.5" stroke="#3d7a3d" strokeWidth={2} fill="url(#v2g1)" dot={false} />
            <Area type="monotone" dataKey="pm10" name="PM10"  stroke="#3a7fa8" strokeWidth={2} fill="url(#v2g2)" dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
