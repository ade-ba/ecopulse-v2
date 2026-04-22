import { useRef, useState, useEffect } from 'react'
import { Search, MapPin, Loader2, X } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function CitySearch() {
  const { searchQuery, handleSearchChange, searchResults, searchLoading, selectCity, city } = useApp()
  const [open, setOpen] = useState(false)
  const wrapRef = useRef(null)

  const hasKey = (import.meta.env.VITE_OWM_KEY || '').trim() !== '' &&
                 (import.meta.env.VITE_OWM_KEY || '').trim() !== 'YOUR_KEY_HERE' &&
                 (import.meta.env.VITE_OWM_KEY || '').trim() !== 'YOUR_API_KEY_HERE'

  useEffect(() => {
    const fn = (e) => { if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', fn)
    return () => document.removeEventListener('mousedown', fn)
  }, [])

  useEffect(() => {
    if (searchResults.length > 0 || (searchQuery.length >= 2 && !searchLoading)) setOpen(true)
  }, [searchResults, searchQuery, searchLoading])

  const handleInput = (e) => {
    handleSearchChange(e.target.value)
    if (e.target.value.length >= 2) setOpen(true)
    else setOpen(false)
  }

  const handleSelect = (c) => { selectCity(c); setOpen(false) }

  return (
    <div ref={wrapRef} className="relative w-full">
      <div className="relative flex items-center">
        {searchLoading
          ? <Loader2 size={13} className="absolute left-3 text-clay-500 animate-spin-slow pointer-events-none" />
          : <Search size={13} className="absolute left-3 text-clay-400 dark:text-sand-500 pointer-events-none" />
        }
        <input
          type="text"
          value={searchQuery}
          onChange={handleInput}
          onFocus={() => searchQuery.length >= 2 && setOpen(true)}
          placeholder={hasKey ? 'Search any city worldwide…' : `City search — ${city.name}`}
          className="
            w-full pl-8 pr-8 py-2 rounded-lg text-sm font-sans
            bg-white dark:bg-ink-800
            border border-sand-300 dark:border-ink-500
            text-clay-700 dark:text-sand-100
            placeholder-clay-300 dark:placeholder-sand-600
            focus:outline-none focus:border-clay-500 dark:focus:border-sand-400
            focus:ring-2 focus:ring-clay-500/15 dark:focus:ring-sand-400/15
            transition-all duration-200
          "
        />
        {searchQuery && (
          <button onClick={() => { handleSearchChange(''); setOpen(false) }}
            className="absolute right-2.5 text-clay-300 hover:text-clay-600 dark:hover:text-sand-200 transition-colors">
            <X size={13} />
          </button>
        )}
      </div>

      {/* Dropdown */}
      {open && searchQuery.trim().length >= 2 && (
        <div className="absolute top-full left-0 right-0 mt-1 z-50 bg-white dark:bg-ink-800 border border-sand-300 dark:border-ink-500 rounded-xl shadow-warm-lg dark:shadow-ink-lg overflow-hidden animate-slide-down">
          {searchLoading ? (
            <div className="flex items-center justify-center gap-2 py-4 text-clay-400 dark:text-sand-500">
              <Loader2 size={13} className="animate-spin-slow" />
              <span className="text-sm font-sans">Searching…</span>
            </div>
          ) : searchResults.length > 0 ? (
            <ul>
              {searchResults.map((c, i) => (
                <li key={`${c.name}-${c.country}-${i}`}>
                  <button onClick={() => handleSelect(c)}
                    className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-sand-100 dark:hover:bg-ink-700 text-left transition-colors border-b border-sand-100 dark:border-ink-600 last:border-0 cursor-pointer">
                    <MapPin size={12} className="text-clay-500 dark:text-sand-400 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-sans font-medium text-clay-700 dark:text-sand-100">
                        {c.name}{c.state ? <span className="text-clay-400 dark:text-sand-500">, {c.state}</span> : null}
                      </p>
                      <p className="font-mono text-[10px] text-clay-400 dark:text-sand-500">{c.country}</p>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="px-4 py-4 text-sm text-clay-400 dark:text-sand-500 text-center font-sans">
              {hasKey
                ? <>No results for "<strong className="text-clay-600 dark:text-sand-300">{searchQuery}</strong>"</>
                : <span>Add API key in <code className="font-mono text-clay-600 dark:text-sand-300">.env</code> for global search</span>
              }
            </div>
          )}
        </div>
      )}
    </div>
  )
}
