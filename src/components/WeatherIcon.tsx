import { motion } from 'motion/react';
import { Sun, Cloud, CloudRain, CloudSnow, CloudLightning, Wind, CloudDrizzle, CloudFog } from 'lucide-react';

interface WeatherIconProps {
  code: string;
  className?: string;
}

export const WeatherIcon = ({ code, className }: WeatherIconProps) => {
  const iconProps = { className: className || "w-12 h-12" };

  // Mapping OpenWeatherMap icon codes to Lucide icons
  // 01: clear sky, 02: few clouds, 03: scattered clouds, 04: broken clouds, 09: shower rain, 10: rain, 11: thunderstorm, 13: snow, 50: mist
  const mainCode = code.substring(0, 2);

  switch (mainCode) {
    case '01':
      return (
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          <Sun {...iconProps} className={`${iconProps.className} text-yellow-400`} />
        </motion.div>
      );
    case '02':
    case '03':
    case '04':
      return (
        <motion.div
          animate={{ x: [-2, 2, -2] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <Cloud {...iconProps} className={`${iconProps.className} text-gray-400`} />
        </motion.div>
      );
    case '09':
      return (
        <motion.div
          animate={{ y: [-1, 1, -1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <CloudDrizzle {...iconProps} className={`${iconProps.className} text-blue-400`} />
        </motion.div>
      );
    case '10':
      return (
        <motion.div
          animate={{ y: [-1, 1, -1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <CloudRain {...iconProps} className={`${iconProps.className} text-blue-500`} />
        </motion.div>
      );
    case '11':
      return (
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 0.5, repeat: Infinity }}
        >
          <CloudLightning {...iconProps} className={`${iconProps.className} text-yellow-500`} />
        </motion.div>
      );
    case '13':
      return (
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <CloudSnow {...iconProps} className={`${iconProps.className} text-blue-200`} />
        </motion.div>
      );
    case '50':
      return <CloudFog {...iconProps} className={`${iconProps.className} text-gray-300`} />;
    default:
      return <Wind {...iconProps} className={`${iconProps.className} text-gray-400`} />;
  }
};
