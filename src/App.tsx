import { useEffect, useState } from 'react';
import { getCurrentWeather, getForecast } from './services/weatherService';
import { WeatherData, ForecastData, Unit } from './types';
import { CurrentWeather } from './components/CurrentWeather';
import { Forecast } from './components/Forecast';
import { WeatherMap } from './components/WeatherMap';
import { WeatherDetails } from './components/WeatherDetails';
import { WeatherWidget } from './components/WeatherWidget';
import { Search, Navigation, AlertTriangle, Thermometer, LayoutGrid } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<ForecastData | null>(null);
  const [unit, setUnit] = useState<Unit>('metric');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchWeatherData = async (city?: string, lat?: number, lon?: number) => {
    try {
      setLoading(true);
      setError(null);
      const [weatherData, forecastData] = await Promise.all([
        getCurrentWeather(city, lat, lon, unit),
        getForecast(city, lat, lon, unit)
      ]);
      setWeather(weatherData);
      setForecast(forecastData);
    } catch (err) {
      setError('Could not find city. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Attempt to get location on load
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          fetchWeatherData(undefined, position.coords.latitude, position.coords.longitude);
        },
        () => {
          fetchWeatherData('Tashkent'); // Fallback city
        }
      );
    } else {
      fetchWeatherData('Tashkent');
    }
  }, [unit]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      fetchWeatherData(search);
      setSearch('');
    }
  };

  const getBackgroundClass = () => {
    if (!weather) return 'from-slate-900 to-slate-800';
    const main = weather.weather[0].main.toLowerCase();
    if (main.includes('clear')) return 'from-blue-400 to-blue-600';
    if (main.includes('cloud')) return 'from-slate-400 to-slate-600';
    if (main.includes('rain') || main.includes('drizzle')) return 'from-indigo-600 to-indigo-900';
    if (main.includes('thunderstorm')) return 'from-purple-800 to-slate-900';
    if (main.includes('snow')) return 'from-blue-100 to-blue-300';
    return 'from-slate-700 to-slate-900';
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br ${getBackgroundClass()} transition-colors duration-1000 p-4 md:p-8 font-sans selection:bg-white/20`}>
      <div className="max-w-4xl mx-auto flex flex-col gap-8">
        
        {/* Header / Search Area */}
        <header className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <div className="p-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
              <Thermometer className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-bold text-white tracking-tight">SkyCast</span>
          </motion.div>

          <div className="flex gap-2 w-full md:w-auto">
            <form onSubmit={handleSearch} className="relative flex-1 md:w-64">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
              <input
                type="text"
                placeholder="Search city..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl py-3 pl-12 pr-4 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-white/30 transition-all"
              />
            </form>
            <button 
              onClick={() => setUnit(unit === 'metric' ? 'imperial' : 'metric')}
              className="p-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl text-white hover:bg-white/20 transition-all font-medium"
            >
              {unit === 'metric' ? '°C' : '°F'}
            </button>
            <button 
              onClick={() => {
                navigator.geolocation.getCurrentPosition((pos) => fetchWeatherData(undefined, pos.coords.latitude, pos.coords.longitude));
              }}
              className="p-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl text-white hover:bg-white/20 transition-all"
              title="Detect my location"
            >
              <Navigation className="w-5 h-5" />
            </button>
          </div>
        </header>

        <AnimatePresence mode="wait">
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-red-500/20 backdrop-blur-md border border-red-500/30 text-white p-4 rounded-2xl flex items-center gap-3"
            >
              <AlertTriangle className="w-5 h-5 text-red-400" />
              <p>{error}</p>
            </motion.div>
          )}

          {loading ? (
            <motion.div
              key="loader"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-20 gap-4"
            >
              <div className="w-12 h-12 border-4 border-white/20 border-t-white rounded-full animate-spin" />
              <p className="text-white/60 font-medium tracking-wide uppercase text-xs">Loading Forecast...</p>
            </motion.div>
          ) : weather && forecast ? (
            <motion.main
              key="content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col gap-8 pb-12"
            >
              {/* Main Card */}
              <CurrentWeather data={weather} unit={unit} />

              {/* Info Grid & Map */}
              <div className="grid grid-cols-1 gap-8">
                <Forecast data={forecast} unit={unit} />
                
                <section>
                  <h2 className="text-white/60 text-xs uppercase tracking-[0.2em] font-medium mb-4 px-2">Weather Map</h2>
                  <WeatherMap 
                    center={[weather.coord.lat, weather.coord.lon]} 
                    cityName={weather.name}
                  />
                </section>

                <section>
                  <h2 className="text-white/60 text-xs uppercase tracking-[0.2em] font-medium mb-4 px-2">Technical Details</h2>
                  <WeatherDetails data={weather} />
                </section>

                <section>
                  <h2 className="text-white/60 text-xs uppercase tracking-[0.2em] font-medium mb-4 px-2 flex items-center gap-2">
                    <LayoutGrid className="w-3 h-3" />
                    Widget Spotlight
                  </h2>
                  <div className="flex flex-wrap gap-6">
                    <WeatherWidget data={weather} unit={unit} />
                    <div className="flex-1 min-w-[300px] bg-white/5 backdrop-blur-md border border-white/10 rounded-[2.5rem] p-8 flex flex-col justify-center">
                      <h4 className="text-lg font-bold text-white mb-2">Customizable Widgets</h4>
                      <p className="text-white/60 text-sm mb-6">
                        Stay updated right from your home screen. Our widgets are designed to provide the most essential info at a glance.
                      </p>
                      <div className="flex gap-2">
                        <button className="flex-1 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl text-sm font-medium transition-all">Small</button>
                        <button className="flex-1 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl text-sm font-medium transition-all">Medium</button>
                        <button className="flex-1 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl text-sm font-medium transition-all">Large</button>
                      </div>
                    </div>
                  </div>
                </section>
              </div>

              {/* Push Notification Simulator / Widget */}
              <section className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 text-white flex flex-col md:flex-row gap-6 items-center">
                <div className="bg-yellow-400/20 p-4 rounded-2xl">
                  <AlertTriangle className="w-8 h-8 text-yellow-400" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg">Weather Alert</h3>
                  <p className="text-white/60 text-sm">Stay informed about sharp temperature changes and precipitation in {weather.name}.</p>
                </div>
                <button className="px-6 py-3 bg-white text-slate-900 rounded-2xl font-bold hover:bg-opacity-90 transition-all">
                  Enable Alerts
                </button>
              </section>

            </motion.main>
          ) : null}
        </AnimatePresence>

        <footer className="py-8 text-center border-t border-white/10">
          <p className="text-white/40 text-xs uppercase tracking-widest leading-loose">
            Powered by OpenWeatherMap • Designed with Love
          </p>
        </footer>
      </div>
    </div>
  );
}
