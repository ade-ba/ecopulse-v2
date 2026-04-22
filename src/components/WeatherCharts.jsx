import { useState } from 'react'
import { BarChart2, TrendingUp } from 'lucide-react'
import {
  ResponsiveContainer, BarChart, Bar, LineChart, Line,
  PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from 'recharts'
import { useApp } from '../context/AppContext'

function genWeeklyStats(cityName) {
  const s = cityName.split('').reduce((a, c) => a + c.charCodeAt(0), 0)
  const r = (min, max, o=0) => min + ((s + o) % (max - min))
  return Array.from({ length:7 }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - (6-i))
    return {
      day:      i===6 ? 'Today' : d.toLocaleDateString('en', { weekday:'short' }),
      high:     r(18,38,i*3+1),
      low:      r(8,20,i*3+2),
      humidity: r(28,90,i*4+3),
      wind:     r(4,42,i*5+4),
    }
  })
}

const METRICS = ['high','low','humidity','wind']
const MLABELS = { high:'High °C', low:'Low °C', humidity:'Humidity %', wind:'Wind km/h' }
const MCOLORS = { high:'#c05530', low:'#3a7fa8', humidity:'#7d4c26', wind:'#3d7a3d' }

const PIE_COLORS = ['#3a7fa8','#3d7a3d','#c4862e','#c05530']

function ChartTip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white dark:bg-ink-700 border border-sand-200 dark:border-ink-500 rounded-xl px-3.5 py-2.5 shadow-warm">
      <p className="label-caps mb-1.5">{label}</p>
      {payload.map(p => (
        <p key={p.dataKey} className="font-sans text-xs mt-0.5" style={{ color: MCOLORS[p.dataKey]||p.color }}>
          {MLABELS[p.dataKey]||p.name}: <strong>{p.value}</strong>
        </p>
      ))}
    </div>
  )
}

function PieTip({ active, payload }) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white dark:bg-ink-700 border border-sand-200 dark:border-ink-500 rounded-xl px-3 py-2 shadow-warm">
      <p className="font-sans text-xs font-semibold" style={{ color: payload[0].payload.color }}>{payload[0].name}</p>
      <p className="font-mono text-[10px] text-clay-400 dark:text-sand-500">{payload[0].value}%</p>
    </div>
  )
}

export default function WeatherCharts() {
  const { city, weatherData: w } = useApp()
  const [chartType, setChartType] = useState('bar')
  const [filter,    setFilter]    = useState('all')

  const data = genWeeklyStats(city.name)
  const activeMetrics = filter === 'all' ? METRICS : [filter]

  const pieData = w ? [
    { name:'Humidity',    value: w.humidity,               color: PIE_COLORS[0] },
    { name:'Wind',        value: Math.min(w.windSpeed,100), color: PIE_COLORS[1] },
    { name:'UV Index',    value: w.uvIndex * 9,             color: PIE_COLORS[2] },
    { name:'Cloud Cover', value: Math.max(0, 100 - w.visibility*5), color: PIE_COLORS[3] },
  ] : []

  const summaryStats = [
    { label:'Avg High',     value:`${Math.round(data.reduce((a,d)=>a+d.high,0)/7)}°C`,     color:'text-ember-500 dark:text-ember-400'  },
    { label:'Avg Low',      value:`${Math.round(data.reduce((a,d)=>a+d.low,0)/7)}°C`,      color:'text-sky-500 dark:text-sky-400'      },
    { label:'Avg Humidity', value:`${Math.round(data.reduce((a,d)=>a+d.humidity,0)/7)}%`,  color:'text-clay-600 dark:text-sand-300'    },
    { label:'Avg Wind',     value:`${Math.round(data.reduce((a,d)=>a+d.wind,0)/7)} km/h`,  color:'text-forest-500 dark:text-forest-400'},
  ]

  const tickStyle = { fill:'#9e6438', fontSize:10, fontFamily:'Fira Code' }

  return (
    <div className="paper p-5 sm:p-6 animate-fade-up" style={{ animationDelay:'0.2s' }}>

      {/* Editorial header */}
      <div className="flex items-start justify-between mb-5 flex-wrap gap-3">
        <div>
          <div className="h-0.5 bg-clay-700 dark:bg-sand-300 mb-0.5 w-16" />
          <div className="h-px  bg-clay-700 dark:bg-sand-300 mb-3 w-16" />
          <h2 className="font-serif font-black text-2xl text-clay-800 dark:text-sand-50 italic">Weather Analytics</h2>
          <p className="label-caps mt-1">{city.name} · 7-day breakdown</p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {/* Bar / Line toggle */}
          <div className="flex border-2 border-clay-700 dark:border-sand-400 rounded-lg overflow-hidden">
            {[['bar', <BarChart2 size={12} />, 'Bar'], ['line', <TrendingUp size={12} />, 'Line']].map(([t, icon, lbl]) => (
              <button key={t} onClick={() => setChartType(t)}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-sans font-medium transition-all duration-200 cursor-pointer
                  ${chartType===t ? 'bg-clay-700 dark:bg-sand-300 text-white dark:text-ink-900' : 'text-clay-600 dark:text-sand-400 hover:bg-sand-100 dark:hover:bg-ink-700'}`}>
                {icon}{lbl}
              </button>
            ))}
          </div>

          {/* Metric filter */}
          <select value={filter} onChange={e=>setFilter(e.target.value)}
            className="border-2 border-clay-700 dark:border-sand-400 bg-white dark:bg-ink-800 rounded-lg text-xs font-sans text-clay-700 dark:text-sand-200 px-3 py-1.5 cursor-pointer focus:outline-none appearance-none"
            style={{
              backgroundImage:`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='10' viewBox='0 0 24 24' fill='none' stroke='%239e6438' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
              backgroundRepeat:'no-repeat', backgroundPosition:'right 8px center', paddingRight:'26px',
            }}>
            <option value="all">All Metrics</option>
            {METRICS.map(m => <option key={m} value={m}>{MLABELS[m]}</option>)}
          </select>
        </div>
      </div>

      {/* Bar / Line chart */}
      <div className="mb-6">
        <ResponsiveContainer width="100%" height={240}>
          {chartType === 'bar' ? (
            <BarChart data={data} margin={{ top:5, right:5, left:-25, bottom:0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" vertical={false} />
              <XAxis dataKey="day" tick={tickStyle} axisLine={false} tickLine={false} />
              <YAxis tick={tickStyle} axisLine={false} tickLine={false} />
              <Tooltip content={<ChartTip />} />
              <Legend wrapperStyle={{ fontSize:11, fontFamily:'IBM Plex Sans', paddingTop:12 }} />
              {activeMetrics.map(m => (
                <Bar key={m} dataKey={m} name={MLABELS[m]} fill={MCOLORS[m]} radius={[4,4,0,0]} maxBarSize={30} />
              ))}
            </BarChart>
          ) : (
            <LineChart data={data} margin={{ top:5, right:5, left:-25, bottom:0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" vertical={false} />
              <XAxis dataKey="day" tick={tickStyle} axisLine={false} tickLine={false} />
              <YAxis tick={tickStyle} axisLine={false} tickLine={false} />
              <Tooltip content={<ChartTip />} />
              <Legend wrapperStyle={{ fontSize:11, fontFamily:'IBM Plex Sans', paddingTop:12 }} />
              {activeMetrics.map(m => (
                <Line key={m} type="monotone" dataKey={m} name={MLABELS[m]} stroke={MCOLORS[m]} strokeWidth={2} dot={false} />
              ))}
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>

      {/* Bottom: Pie + Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 border-t border-sand-200 dark:border-ink-600">
        <div>
          <p className="label-caps mb-3">Today's Conditions</p>
          <div className="flex items-center gap-4">
            <ResponsiveContainer width={120} height={120}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={32} outerRadius={52} paddingAngle={3} dataKey="value" strokeWidth={0}>
                  {pieData.map((e,i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Tooltip content={<PieTip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-col gap-2">
              {pieData.map(d => (
                <div key={d.name} className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background:d.color }} />
                  <span className="font-sans text-xs text-clay-500 dark:text-sand-400 flex-1">{d.name}</span>
                  <span className="font-mono text-[10px] text-clay-400 dark:text-sand-500">{d.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          <p className="label-caps mb-3">7-Day Summary</p>
          <div className="flex flex-col divide-y divide-sand-200 dark:divide-ink-600">
            {summaryStats.map(f => (
              <div key={f.label} className="flex items-center justify-between py-2.5">
                <span className="font-sans text-xs font-light text-clay-500 dark:text-sand-400">{f.label}</span>
                <span className={`font-serif font-bold text-lg ${f.color}`}>{f.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
