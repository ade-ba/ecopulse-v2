import { Droplets } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function WeeklyForecast() {
  const { weatherData: w, loading } = useApp()

  if (loading) return (
    <div className="paper p-5 animate-fade-up">
      <div className="skeleton h-3 w-32 mb-4" />
      {[...Array(7)].map((_,i) => <div key={i} className="skeleton h-10 mb-2 rounded-lg" />)}
    </div>
  )
  if (!w?.forecast?.length) return null

  const allT = w.forecast.flatMap(d => [d.high, d.low])
  const minT = Math.min(...allT), maxT = Math.max(...allT)

  return (
    <div className="paper p-5 animate-fade-up" style={{ animationDelay:'0.1s' }}>

      {/* Header with double rule — editorial */}
      <div className="mb-4">
        <div className="h-0.5 bg-clay-700 dark:bg-sand-300 mb-0.5" />
        <div className="h-px bg-clay-700 dark:bg-sand-300 mb-3" />
        <p className="label-caps">7-Day Forecast</p>
      </div>

      <div className="flex flex-col gap-0">
        {w.forecast.map((day, i) => {
          const barLeft  = ((day.low - minT) / (maxT - minT + 1)) * 100
          const barWidth = ((day.high - day.low) / (maxT - minT + 1)) * 100

          return (
            <div key={i} className="flex items-center gap-3 py-2.5 border-b border-sand-100 dark:border-ink-600 last:border-0">
              {/* Day label */}
              <p className={`font-sans text-xs w-9 flex-shrink-0 ${i === 0 ? 'font-semibold text-clay-700 dark:text-sand-100' : 'font-light text-clay-400 dark:text-sand-500'}`}>
                {day.day}
              </p>

              {/* Icon */}
              <span className="text-base w-6 text-center flex-shrink-0">{day.icon}</span>

              {/* Rain */}
              {day.rain > 10
                ? <div className="flex items-center gap-0.5 text-sky-500 w-9 flex-shrink-0">
                    <Droplets size={9} /><span className="font-mono text-[10px]">{day.rain}%</span>
                  </div>
                : <div className="w-9 flex-shrink-0" />
              }

              {/* Temp range bar */}
              <div className="flex items-center gap-1.5 flex-1 min-w-0">
                <span className="font-mono text-[11px] text-clay-400 dark:text-sand-500 w-7 text-right flex-shrink-0">{day.low}°</span>
                <div className="relative flex-1 h-1 bg-sand-200 dark:bg-ink-500 rounded-full overflow-hidden">
                  <div
                    className="absolute h-full rounded-full bg-gradient-to-r from-sky-400 to-ember-400"
                    style={{ left:`${barLeft}%`, width:`${Math.max(barWidth,8)}%` }}
                  />
                </div>
                <span className="font-mono text-[11px] text-clay-700 dark:text-sand-200 w-7 flex-shrink-0">{day.high}°</span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
