import { WeatherData } from '../types';
import { Sunset, Sunrise, Eye, Sun, Wind, CloudRain } from 'lucide-react';
import { format } from 'date-fns';
import { motion } from 'motion/react';

interface WeatherDetailsProps {
  data: WeatherData;
}

export const WeatherDetails = ({ data }: WeatherDetailsProps) => {
  const details = [
    {
      label: 'Sunrise',
      value: format(new Date(data.sys.sunrise * 1000), 'HH:mm'),
      icon: Sunrise,
      color: 'text-orange-400'
    },
    {
      label: 'Sunset',
      value: format(new Date(data.sys.sunset * 1000), 'HH:mm'),
      icon: Sunset,
      color: 'text-purple-400'
    },
    {
      label: 'UV Index',
      value: '4 (Moderate)', // Normally comes from One Call API, mock for now
      icon: Sun,
      color: 'text-yellow-400'
    },
    {
      label: 'Visibility',
      value: '10 km', // Mock or data.visibility if available
      icon: Eye,
      color: 'text-blue-300'
    },
    {
      label: 'Wind Direction',
      value: `${data.wind.deg}°`,
      icon: Wind,
      color: 'text-gray-300'
    },
    {
      label: 'Cloudiness',
      value: `${data.clouds.all}%`,
      icon: CloudRain,
      color: 'text-gray-400'
    },
    {
      label: 'Air Quality',
      value: 'Good (1)',
      icon: Wind,
      color: 'text-green-400'
    }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 w-full max-w-4xl mt-8">
      {details.map((detail, index) => (
        <motion.div
          key={detail.label}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 + index * 0.05 }}
          className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 flex flex-col gap-2 hover:bg-white/10 transition-colors"
        >
          <div className="flex items-center gap-2">
            <detail.icon className={`w-4 h-4 ${detail.color}`} />
            <span className="text-xs uppercase tracking-widest text-white/40">{detail.label}</span>
          </div>
          <span className="text-xl font-medium text-white">{detail.value}</span>
        </motion.div>
      ))}
    </div>
  );
};
