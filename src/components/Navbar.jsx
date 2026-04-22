import { Sun, Moon, RefreshCw, Wind } from 'lucide-react'
import { useApp } from '../context/AppContext'
import CitySearch from './CitySearch'

export default function Navbar() {
  const { theme, toggleTheme, loading, refetch, weatherData } = useApp()

  const now = new Date()
  const dateStr = now.toLocaleDateString('en', { weekday:'long', day:'numeric', month:'long', year:'numeric' })

  return (
    <header className="bg-sand-50 dark:bg-ink-900 border-b-2 border-clay-700 dark:border-sand-300">

      {/* Top ticker bar */}
      <div className="bg-clay-700 dark:bg-sand-300 px-6 py-1 flex items-center justify-between">
        <span className="font-mono text-[10px] text-sand-100 dark:text-ink-900 tracking-[0.2em] uppercase">
          Live Environmental Data Feed
        </span>
        <div className="flex items-center gap-3">
          <span className="w-1.5 h-1.5 rounded-full bg-forest-400 animate-blink" />
          <span className="font-mono text-[10px] text-sand-100 dark:text-ink-900 tracking-widest">
            {now.toLocaleTimeString('en', { hour:'2-digit', minute:'2-digit', second:'2-digit' })}
          </span>
        </div>
      </div>

      {/* Main header */}
      <div className="max-w-screen-2xl mx-auto px-6 py-4">
        <div className="flex items-center gap-6">

          {/* Masthead */}
          <div className="flex-shrink-0 border-r-2 border-clay-700 dark:border-sand-400 pr-6">
            <h1 className="font-serif font-black text-3xl text-clay-700 dark:text-sand-100 leading-none tracking-tight italic">
              EcoPulse
            </h1>
            <p className="font-mono text-[9px] text-clay-400 dark:text-sand-500 tracking-[0.18em] uppercase mt-0.5">
              Sustainability Intelligence
            </p>
          </div>

          {/* Date + condition strip */}
          <div className="hidden lg:flex flex-col justify-center">
            <p className="font-sans text-xs text-clay-500 dark:text-sand-400 font-light">{dateStr}</p>
            {weatherData && (
              <p className="font-serif italic text-sm text-clay-700 dark:text-sand-200 mt-0.5">
                {weatherData.city?.name} · {weatherData.condition} · {weatherData.temp}°C
              </p>
            )}
          </div>

          {/* Spacer */}
          <div className="flex-1" />

          {/* Search */}
          <div className="w-64 xl:w-80">
            <CitySearch />
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1 flex-shrink-0">
            <button
              onClick={refetch}
              disabled={loading}
              className="w-9 h-9 flex items-center justify-center rounded-lg text-clay-500 dark:text-sand-400 hover:bg-sand-200 dark:hover:bg-ink-700 hover:text-clay-700 dark:hover:text-sand-100 transition-all duration-200 disabled:opacity-40"
            >
              <RefreshCw size={15} className={loading ? 'animate-spin-slow' : ''} />
            </button>
            <button
              onClick={toggleTheme}
              className="w-9 h-9 flex items-center justify-center rounded-lg text-clay-500 dark:text-sand-400 hover:bg-sand-200 dark:hover:bg-ink-700 hover:text-clay-700 dark:hover:text-sand-100 transition-all duration-200"
            >
              {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            </button>
          </div>

        </div>
      </div>

      {/* Category nav strip */}
      <div className="border-t border-sand-200 dark:border-ink-600 px-6">
        <div className="max-w-screen-2xl mx-auto flex items-center gap-8 overflow-x-auto">
          
        </div>
      </div>

    </header>
  )
}
