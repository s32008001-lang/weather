import { ForecastData, Unit } from '../types';
import { WeatherIcon } from './WeatherIcon';
import { format, isSameDay } from 'date-fns';
import { motion } from 'motion/react';

interface ForecastProps {
  data: ForecastData;
  unit: Unit;
}

export const Forecast = ({ data, unit }: ForecastProps) => {
  const symbol = unit === 'metric' ? '°' : '°';

  // Get daily forecast by taking one item per day (e.g., around 12:00)
  const dailyData = data.list.filter((_, index) => index % 8 === 0).slice(0, 7);

  // Get next 8 stamps for hourly forecast
  const hourlyData = data.list.slice(0, 8);

  return (
    <div className="w-full max-w-4xl flex flex-col gap-8">
      {/* Hourly Forecast */}
      <section>
        <h2 className="text-white/60 text-xs uppercase tracking-[0.2em] font-medium mb-4 px-2">Next 24 Hours</h2>
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
          {hourlyData.map((item, index) => (
            <motion.div
              key={item.dt}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="min-w-[100px] bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 flex flex-col items-center gap-3 transition-colors hover:bg-white/10 cursor-pointer"
            >
              <span className="text-xs text-white/60">{format(new Date(item.dt * 1000), 'HH:00')}</span>
              <WeatherIcon code={item.weather[0].icon} className="w-8 h-8" />
              <span className="text-lg font-medium text-white">{Math.round(item.main.temp)}{symbol}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 7-Day Forecast */}
      <section>
        <h2 className="text-white/60 text-xs uppercase tracking-[0.2em] font-medium mb-4 px-2">7-Day Forecast</h2>
        <div className="flex flex-col gap-2">
          {dailyData.map((item, index) => (
            <motion.div
              key={item.dt}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.05 }}
              className="flex items-center justify-between p-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl hover:bg-white/10 transition-colors"
            >
              <div className="w-24">
                <span className="text-sm font-medium text-white">
                  {index === 0 ? 'Today' : format(new Date(item.dt * 1000), 'EEEE')}
                </span>
              </div>
              <div className="flex items-center gap-4 flex-1 justify-center">
                <WeatherIcon code={item.weather[0].icon} className="w-8 h-8" />
                <span className="text-xs text-white/60 capitalize hidden sm:block">{item.weather[0].description}</span>
              </div>
              <div className="flex items-center gap-4 w-24 justify-end">
                <span className="text-sm font-medium text-white">{Math.round(item.main.temp_max)}{symbol}</span>
                <span className="text-sm font-medium text-white/40">{Math.round(item.main.temp_min)}{symbol}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};
