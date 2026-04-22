import { WeatherData, ForecastData, Unit } from '../types';

const API_KEY = process.env.OPENWEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// Mock data for when API key is missing
const MOCK_WEATHER: WeatherData = {
  coord: { lon: 69.2401, lat: 41.2995 },
  weather: [{ id: 800, main: 'Clear', description: 'clear sky', icon: '01d' }],
  main: { temp: 25, feels_like: 24, temp_min: 20, temp_max: 28, pressure: 1012, humidity: 40 },
  wind: { speed: 3.5, deg: 180 },
  clouds: { all: 0 },
  name: 'Tashkent',
  dt: Math.floor(Date.now() / 1000),
  sys: { sunrise: 1713745200, sunset: 1713795600, country: 'UZ' }
};

export async function getCurrentWeather(city?: string, lat?: number, lon?: number, unit: Unit = 'metric'): Promise<WeatherData> {
  if (!API_KEY) {
    console.warn('OPENWEATHER_API_KEY is missing. Using mock data.');
    return { ...MOCK_WEATHER, name: city || MOCK_WEATHER.name };
  }

  let url = `${BASE_URL}/weather?units=${unit}&appid=${API_KEY}`;
  if (city) url += `&q=${city}`;
  else if (lat !== undefined && lon !== undefined) url += `&lat=${lat}&lon=${lon}`;
  else url += `&q=Tashkent`;

  const response = await fetch(url);
  if (!response.ok) throw new Error('Weather data fetch failed');
  return response.json();
}

export async function getForecast(city?: string, lat?: number, lon?: number, unit: Unit = 'metric'): Promise<ForecastData> {
  if (!API_KEY) {
    console.warn('OPENWEATHER_API_KEY is missing. Using mock forecast data.');
    return {
      list: Array.from({ length: 40 }, (_, i) => ({
        dt: Math.floor(Date.now() / 1000) + i * 10800,
        main: { temp: 22 + Math.sin(i / 2) * 5, feels_like: 21, temp_min: 18, temp_max: 26, pressure: 1010, humidity: 45 },
        weather: [{ id: 800, main: 'Clear', description: 'clear sky', icon: i % 8 === 0 ? '03d' : '01d' }],
        wind: { speed: 2.5, deg: 150 },
        pop: 0.1,
        dt_txt: new Date(Date.now() + i * 10800 * 1000).toISOString()
      })),
      city: { name: city || 'Tashkent', coord: { lat: 41.2995, lon: 69.2401 }, country: 'UZ', sunrise: 1713745200, sunset: 1713795600 }
    };
  }

  let url = `${BASE_URL}/forecast?units=${unit}&appid=${API_KEY}`;
  if (city) url += `&q=${city}`;
  else if (lat !== undefined && lon !== undefined) url += `&lat=${lat}&lon=${lon}`;
  else url += `&q=Tashkent`;

  const response = await fetch(url);
  if (!response.ok) throw new Error('Forecast data fetch failed');
  return response.json();
}
