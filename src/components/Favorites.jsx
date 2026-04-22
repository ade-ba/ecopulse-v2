import { Star, MapPin, Trash2, Droplets, Wind } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function Favorites() {
  const { favorites, toggleFavorite, city, selectCity } = useApp()
  const cityFavs = favorites.filter(f => f.startsWith('city-'))
  if (cityFavs.length === 0) return null

  return (
    <div className="paper p-5 animate-fade-up" style={{ animationDelay:'0.25s' }}>
      <div className="mb-4">
        <div className="h-0.5 bg-clay-700 dark:bg-sand-300 mb-0.5 w-12" />
        <div className="h-px  bg-clay-700 dark:bg-sand-300 mb-3 w-12" />
        <div className="flex items-center justify-between">
          <p className="label-caps">Saved Locations · {cityFavs.length}</p>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        {cityFavs.map((fav, i) => {
          const cityName = fav.replace('city-', '')
          const isCurrent = city.name === cityName
          const s    = cityName.split('').reduce((a,c) => a+c.charCodeAt(0), 0)
          const temp = 15 + (s % 23)
          const hum  = 30 + (s % 60)
          const wind = 5  + (s % 35)
          const icons= ['☀️','⛅','🌤️','☁️','🌦️']
          const icon = icons[s % icons.length]

          return (
            <button key={fav} onClick={() => selectCity({ name:cityName, country:'', lat:0, lon:0 })}
              className={`
                relative text-left p-3.5 rounded-xl border-2 transition-all duration-200 cursor-pointer group
                ${isCurrent
                  ? 'border-clay-600 dark:border-sand-400 bg-clay-50 dark:bg-ink-700'
                  : 'border-sand-200 dark:border-ink-500 hover:border-clay-300 dark:hover:border-ink-400 bg-transparent'}
              `}
            >
              {/* Remove */}
              <button onClick={e => { e.stopPropagation(); toggleFavorite(fav) }}
                className="absolute top-2 right-2 w-6 h-6 flex items-center justify-center rounded-lg opacity-0 group-hover:opacity-100 bg-ember-500/10 text-ember-500 hover:bg-ember-500 hover:text-white transition-all duration-200">
                <Trash2 size={10} />
              </button>

              <div className="flex items-center gap-1.5 mb-2">
                <MapPin size={10} className="text-clay-500 dark:text-sand-400" />
                <span className="font-sans text-sm font-semibold text-clay-700 dark:text-sand-100">{cityName}</span>
                {isCurrent && (
                  <span className="font-mono text-[8px] border border-clay-500 dark:border-sand-400 text-clay-600 dark:text-sand-300 px-1.5 py-0.5 rounded-full">
                    Current
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">{icon}</span>
                <span className="font-serif font-bold text-xl text-clay-800 dark:text-sand-50">{temp}°</span>
                <span className="font-mono text-[10px] text-clay-400 dark:text-sand-500 flex items-center gap-1 ml-1">
                  <Droplets size={9} />{hum}%
                </span>
                <span className="font-mono text-[10px] text-clay-400 dark:text-sand-500 flex items-center gap-1">
                  <Wind size={9} />{wind}
                </span>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
