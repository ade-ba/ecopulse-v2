import { AppProvider, useApp } from './context/AppContext'
import Navbar         from './components/Navbar'
import WeatherHero    from './components/WeatherHero'
import HourlyForecast from './components/HourlyForecast'
import WeeklyForecast from './components/WeeklyForecast'
import AirQuality     from './components/AirQuality'
import WeatherCharts  from './components/WeatherCharts'
import Favorites      from './components/Favorites'

function Dashboard() {
  const { error } = useApp()

  return (
    <div className="min-h-screen bg-sand-100 dark:bg-ink-900 transition-colors duration-300">

      {/* Subtle paper texture overlay */}
      <div
        className="fixed inset-0 pointer-events-none z-0 opacity-30 dark:opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='4'%3E%3Crect width='4' height='4' fill='%23d4a054' opacity='0.15'/%3E%3Ccircle cx='1' cy='1' r='0.5' fill='%23c4862e' opacity='0.2'/%3E%3C/svg%3E")`,
          backgroundSize: '4px 4px',
        }}
      />

      <div className="relative z-10">
        <Navbar />

        <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-7 pb-16">

          {/* Error */}
          {error && (
            <div className="mb-5 px-4 py-3 rounded-xl bg-ember-500/10 border-2 border-ember-500/40 text-ember-600 dark:text-ember-400 text-sm font-sans animate-fade-in">
              ⚠ {error}
            </div>
          )}

          {/* 3-column editorial grid */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">

            {/* Main column — 8 cols */}
            <div className="xl:col-span-8 flex flex-col gap-5">
              <WeatherHero />
              <HourlyForecast />
              <AirQuality />
              <WeatherCharts />
            </div>

            {/* Right sidebar — 4 cols */}
            <div className="xl:col-span-4 flex flex-col gap-5">

              {/* Mini weather summary box */}
              <WeeklyForecast />
              <Favorites />

              {/* About box — editorial colophon */}
              <div className="paper p-5">
                <div className="h-0.5 bg-clay-700 dark:bg-sand-300 mb-0.5 w-10" />
                <div className="h-px  bg-clay-700 dark:bg-sand-300 mb-3 w-10" />
                <h3 className="font-serif italic font-bold text-base text-clay-700 dark:text-sand-200 mb-2">About EcoPulse</h3>
                <p className="font-sans text-xs font-light text-clay-500 dark:text-sand-400 leading-relaxed">
                  A real-time sustainability intelligence platform providing weather conditions,
                  air quality data, and environmental analytics for cities worldwide.
                  Powered by OpenWeatherMap API.
                </p>
                <div className="mt-4 pt-3 border-t border-sand-200 dark:border-ink-600">
                  <p className="label-caps">SWD 413 · Group Project</p>
                </div>
              </div>

            </div>
          </div>

          {/* Footer rule */}
          <div className="mt-10 pt-4">
            <div className="h-0.5 bg-clay-700 dark:bg-sand-400 mb-0.5" />
            <div className="h-px  bg-clay-700 dark:bg-sand-400 mb-3" />
            <div className="flex items-center justify-between flex-wrap gap-2">
              <p className="font-serif italic text-sm text-clay-500 dark:text-sand-500">EcoPulse — Sustainability Intelligence</p>
              <p className="label-caps">Powered by OpenWeatherMap API</p>
            </div>
          </div>

        </main>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <AppProvider>
      <Dashboard />
    </AppProvider>
  )
}
