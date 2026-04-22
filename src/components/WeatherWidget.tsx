import { WeatherData, Unit } from '../types';
import { WeatherIcon } from './WeatherIcon';
import { motion } from 'motion/react';

interface WeatherWidgetProps {
  data: WeatherData;
  unit: Unit;
  onRefresh?: () => void;
}

export const WeatherWidget = ({ data, unit }: WeatherWidgetProps) => {
  const symbol = unit === 'metric' ? '°C' : '°F';

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="w-full max-w-[300px] aspect-square bg-gradient-to-br from-blue-500/80 to-blue-600/80 backdrop-blur-xl border border-white/30 rounded-[2.5rem] p-6 text-white shadow-xl flex flex-col justify-between cursor-pointer overflow-hidden relative group"
    >
      <div className="flex justify-between items-start z-10">
        <div className="flex flex-col">
          <span className="text-sm font-semibold tracking-wide opacity-80">{data.name}</span>
          <span className="text-4xl font-bold mt-1 leading-none">
            {Math.round(data.main.temp)}{symbol}
          </span>
        </div>
        <WeatherIcon code={data.weather[0].icon} className="w-12 h-12" />
      </div>

      <div className="z-10">
        <p className="text-sm font-medium capitalize">{data.weather[0].description}</p>
        <div className="flex gap-3 text-xs mt-1 font-medium text-white/70">
          <span>H: {Math.round(data.main.temp_max)}°</span>
          <span>L: {Math.round(data.main.temp_min)}°</span>
        </div>
      </div>

      {/* Decorative background circle */}
      <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:bg-white/20 transition-colors" />
    </motion.div>
  );
};
