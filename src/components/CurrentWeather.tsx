import { WeatherData, Unit } from '../types';
import { WeatherIcon } from './WeatherIcon';
import { MapPin, Wind, Droplets, Gauge } from 'lucide-react';
import { format } from 'date-fns';
import { motion } from 'motion/react';

interface CurrentWeatherProps {
  data: WeatherData;
  unit: Unit;
}

export const CurrentWeather = ({ data, unit }: CurrentWeatherProps) => {
  const symbol = unit === 'metric' ? '°C' : '°F';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-4xl bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2 text-white/80">
            <MapPin className="w-4 h-4" />
            <h1 className="text-xl font-medium tracking-tight">{data.name}, {data.sys.country}</h1>
          </div>
          <p className="text-sm text-white/60">
            {format(new Date(data.dt * 1000), 'EEEE, d MMMM')}
          </p>
          <div className="mt-8 flex items-end gap-2">
            <span className="text-8xl font-light tracking-tighter leading-none">
              {Math.round(data.main.temp)}
            </span>
            <span className="text-4xl font-light text-white/60 mb-2">{symbol}</span>
          </div>
          <p className="text-2xl font-medium capitalize mt-2 flex items-center gap-2">
            {data.weather[0].description}
          </p>
        </div>

        <div className="flex flex-col items-center md:items-end gap-4 min-w-[120px]">
          <WeatherIcon code={data.weather[0].icon} className="w-32 h-32" />
          <div className="flex gap-4 text-white/80 mt-2">
            <span className="flex flex-col items-end">
              <span className="text-xs uppercase tracking-widest opacity-60">Max</span>
              <span className="text-lg font-medium">{Math.round(data.main.temp_max)}{symbol}</span>
            </span>
            <span className="flex flex-col items-end">
              <span className="text-xs uppercase tracking-widest opacity-60">Min</span>
              <span className="text-lg font-medium">{Math.round(data.main.temp_min)}{symbol}</span>
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 bg-white/5 rounded-2xl p-6 border border-white/5">
        <div className="flex flex-col items-center gap-2">
          <Wind className="w-5 h-5 text-blue-300" />
          <span className="text-xs uppercase tracking-widest opacity-60">Wind</span>
          <span className="text-base font-medium">{data.wind.speed} m/s</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <Droplets className="w-5 h-5 text-blue-300" />
          <span className="text-xs uppercase tracking-widest opacity-60">Humidity</span>
          <span className="text-base font-medium">{data.main.humidity}%</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <Gauge className="w-5 h-5 text-blue-300" />
          <span className="text-xs uppercase tracking-widest opacity-60">Pressure</span>
          <span className="text-base font-medium">{data.main.pressure} hPa</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <Sun className="w-5 h-5 text-yellow-400" />
          <span className="text-xs uppercase tracking-widest opacity-60">Feels Like</span>
          <span className="text-base font-medium">{Math.round(data.main.feels_like)}{symbol}</span>
        </div>
      </div>
    </motion.div>
  );
};
