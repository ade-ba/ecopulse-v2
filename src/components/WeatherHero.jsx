import { MapPin, Star, Droplets, Wind, Eye, Gauge, Thermometer, ArrowUp } from 'lucide-react'
import { useApp } from '../context/AppContext'

function MetricRow({ icon: Icon, label, value, accent }) {
  return (
    <div className="flex items-center justify-between py-2.5 border-b border-sand-200 dark:border-ink-600 last:border-0">
      <div className="flex items-center gap-2.5">
        <Icon size={13} className={accent} />
        <span className="font-sans text-xs text-clay-500 dark:text-sand-400 font-light">{label}</span>
      </div>
      <span className="font-mono text-sm text-clay-700 dark:text-sand-100 font-medium">{value}</span>
    </div>
  )
}

export default function WeatherHero() {
  const { weatherData: w, loading, city, favorites, toggleFavorite } = useApp()
  const favId = `city-${city.name}`
  const isFav = favorites.includes(favId)

  if (loading) return (
    <div className="paper p-7 animate-fade-up">
      <div className="skeleton h-5 w-40 mb-5" />
      <div className="skeleton h-28 w-56 mb-4" />
      <div className="skeleton h-4 w-72 mb-8" />
      <div className="grid grid-cols-2 gap-3">
        {[...Array(6)].map((_,i) => <div key={i} className="skeleton h-10" />)}
      </div>
    </div>
  )

  if (!w) return null
  const aqiInfo = w.aqiInfo

  return (
    <div className="paper overflow-hidden animate-fade-up">

      {/* Coloured top accent bar */}
      <div className="h-1.5 w-full bg-gradient-to-r from-clay-600 via-sand-400 to-forest-500" />

      <div className="p-6 sm:p-8">
        {/* Location header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <div className="flex items-center gap-1.5 mb-1">
              <MapPin size={11} className="text-clay-500 dark:text-sand-400" />
              <span className="label-caps">{city.country} · Current Conditions</span>
            </div>
            <h2 className="font-serif font-black text-4xl sm:text-5xl text-clay-800 dark:text-sand-50 italic leading-none">
              {city.name}
            </h2>
          </div>
          <button
            onClick={() => toggleFavorite(favId)}
            className={`
              w-10 h-10 flex items-center justify-center rounded-xl border-2 transition-all duration-200 cursor-pointer flex-shrink-0
              ${isFav
                ? 'border-sand-400 bg-sand-100 dark:bg-ink-600 text-clay-600 dark:text-sand-300'
                : 'border-sand-200 dark:border-ink-500 text-clay-300 dark:text-sand-600 hover:border-clay-500 dark:hover:border-sand-400 hover:text-clay-600 dark:hover:text-sand-300'
              }
            `}
          >
            <Star size={16} fill={isFav ? 'currentColor' : 'none'} />
          </button>
        </div>

        {/* Big temperature + icon — side by side */}
        <div className="flex items-end gap-6 mb-6">
          <div>
            <div className="flex items-start leading-none">
              <span className="font-serif font-black text-[88px] sm:text-[108px] text-clay-800 dark:text-sand-50 leading-none tracking-tighter">
                {w.temp}
              </span>
              <span className="font-serif text-4xl text-clay-400 dark:text-sand-400 mt-4 ml-1">°C</span>
            </div>
            <p className="font-sans font-semibold text-base text-clay-600 dark:text-sand-300 mt-1">{w.condition}</p>
            <p className="font-sans text-sm text-clay-400 dark:text-sand-500 font-light">Feels like {w.feelsLike}°C · Dew {w.dewPoint}°C</p>
          </div>

          {/* Weather icon + AQI pill stacked */}
          <div className="flex flex-col items-center gap-3 mb-2">
            <span className="text-6xl animate-float">{w.icon}</span>
            <div
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border font-mono text-[10px] font-medium"
              style={{ color: aqiInfo.color, borderColor: aqiInfo.color + '50', background: aqiInfo.color + '15' }}
            >
              <span className="w-1.5 h-1.5 rounded-full animate-blink" style={{ background: aqiInfo.color }} />
              AQI {w.aqi} · {aqiInfo.label}
            </div>
          </div>
        </div>

        {/* Metric list — editorial table style */}
        <div className="border-t-2 border-clay-700 dark:border-sand-400 pt-4">
          <p className="label-caps mb-3">Detailed Readings</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8">
            <div>
              <MetricRow icon={Droplets}    label="Humidity"     value={`${w.humidity}%`}               accent="text-sky-500 dark:text-sky-400" />
              <MetricRow icon={Wind}        label="Wind"         value={`${w.windSpeed} km/h ${w.windDir}`} accent="text-forest-500 dark:text-forest-400" />
              <MetricRow icon={Eye}         label="Visibility"   value={`${w.visibility} km`}            accent="text-clay-500 dark:text-sand-400" />
            </div>
            <div>
              <MetricRow icon={Gauge}       label="Pressure"     value={`${w.pressure} hPa`}            accent="text-sand-500 dark:text-sand-400" />
              <MetricRow icon={Thermometer} label="Dew Point"    value={`${w.dewPoint}°C`}              accent="text-sky-500 dark:text-sky-400" />
              <MetricRow icon={ArrowUp}     label="UV Index"     value={`${w.uvIndex} · ${w.uvIndex > 7 ? 'High' : 'Moderate'}`} accent="text-ember-500 dark:text-ember-400" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
