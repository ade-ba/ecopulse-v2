import { Droplets } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function HourlyForecast() {
  const { weatherData: w, loading } = useApp()

  if (loading) return (
    <div className="paper p-5 animate-fade-up">
      <div className="skeleton h-3 w-28 mb-4" />
      <div className="flex gap-2 overflow-x-auto">
        {[...Array(8)].map((_,i) => <div key={i} className="skeleton h-24 w-16 flex-shrink-0 rounded-xl" />)}
      </div>
    </div>
  )
  if (!w?.hourly?.length) return null

  return (
    <div className="paper p-5 animate-fade-up" style={{ animationDelay: '0.05s' }}>
      <div className="flex items-center justify-between mb-4">
        <p className="label-caps">Hourly · Next 24 Hours</p>
        <div className="h-px flex-1 mx-4 bg-sand-200 dark:bg-ink-600" />
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {w.hourly.map((h, i) => (
          <div key={i} className={`
            flex-shrink-0 flex flex-col items-center gap-1.5 px-4 py-3 rounded-xl border-2 transition-all duration-200
            ${i === 0
              ? 'border-clay-600 dark:border-sand-400 bg-clay-600 dark:bg-sand-300'
              : 'border-sand-200 dark:border-ink-500 hover:border-clay-300 dark:hover:border-ink-400 bg-transparent'
            }
          `}>
            <p className={`font-mono text-[10px] ${i === 0 ? 'text-sand-50 dark:text-ink-900' : 'text-clay-400 dark:text-sand-500'}`}>
              {i === 0 ? 'Now' : h.time}
            </p>
            <span className="text-xl">{h.icon}</span>
            <p className={`font-serif font-bold text-base ${i === 0 ? 'text-white dark:text-ink-900' : 'text-clay-700 dark:text-sand-100'}`}>
              {h.temp}°
            </p>
            {h.rain > 0 && (
              <div className={`flex items-center gap-0.5 ${i === 0 ? 'text-sand-200 dark:text-ink-700' : 'text-sky-500'}`}>
                <Droplets size={9} />
                <span className="font-mono text-[9px]">{h.rain}%</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
