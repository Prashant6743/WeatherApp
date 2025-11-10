import type { WeatherData, CurrentWeather, HourlyForecast, DailyForecast, WeatherAlert } from './types';

const CITIES: { [key: string]: { name: string; country: string; lat: number; lon: number } } = {
  'new york': { name: 'New York', country: 'US', lat: 40.71, lon: -74.01 },
  london: { name: 'London', country: 'GB', lat: 51.51, lon: -0.13 },
  tokyo: { name: 'Tokyo', country: 'JP', lat: 35.69, lon: 139.69 },
  sydney: { name: 'Sydney', country: 'AU', lat: -33.87, lon: 151.21 },
  paris: { name: 'Paris', country: 'FR', lat: 48.85, lon: 2.35 },
};

const CONDITIONS: CurrentWeather['condition'][] = ["Clear", "Clouds", "Rain", "Drizzle", "Thunderstorm", "Snow", "Mist"];

function getRandomCondition(): CurrentWeather['condition'] {
  return CONDITIONS[Math.floor(Math.random() * CONDITIONS.length)];
}

function generateMockData(location: { city: string, country: string }): WeatherData {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  const current: CurrentWeather = {
    city: location.city,
    country: location.country,
    temperature: 15 + Math.random() * 10,
    condition: getRandomCondition(),
    conditionDescription: "Partly cloudy with a chance of showers",
    windSpeed: 5 + Math.random() * 15,
    humidity: 40 + Math.random() * 50,
    sunrise: today.getTime() / 1000 + 6 * 3600,
    sunset: today.getTime() / 1000 + 18 * 3600,
  };

  const hourly: HourlyForecast[] = Array.from({ length: 24 }, (_, i) => {
    const hourTime = new Date(now.getTime() + i * 3600 * 1000);
    return {
      time: Math.floor(hourTime.getTime() / 1000),
      temperature: current.temperature - 2 + Math.sin(i / 12 * Math.PI) * 4 + Math.random() * 2,
      condition: i % 4 === 0 ? getRandomCondition() : current.condition,
    };
  });

  const daily: DailyForecast[] = Array.from({ length: 7 }, (_, i) => {
    const dayTime = new Date(today.getTime() + i * 24 * 3600 * 1000);
    const tempLow = 10 + Math.random() * 5;
    const tempHigh = tempLow + 8 + Math.random() * 5;
    return {
      date: Math.floor(dayTime.getTime() / 1000),
      tempHigh,
      tempLow,
      condition: getRandomCondition(),
    };
  });

  const alerts: WeatherAlert[] = Math.random() > 0.8 ? [{
    title: "High Wind Warning",
    description: "Strong winds expected tomorrow from 10 AM to 4 PM. Secure loose objects.",
  }] : [];

  return { current, hourly, daily, alerts };
}

export function getMockWeatherData(params: { city?: string; lat?: number; lon?: number }): WeatherData {
  if (params.city && CITIES[params.city.toLowerCase()]) {
    const loc = CITIES[params.city.toLowerCase()];
    return generateMockData({ city: loc.name, country: loc.country });
  }

  if (params.lat && params.lon) {
    // A simple reverse lookup simulation
    for (const key in CITIES) {
      const city = CITIES[key];
      if (Math.abs(city.lat - params.lat) < 0.5 && Math.abs(city.lon - params.lon) < 0.5) {
        return generateMockData({ city: city.name, country: city.country });
      }
    }
  }

  // Default to New York
  const defaultCity = CITIES['new york'];
  return generateMockData({ city: defaultCity.name, country: defaultCity.country });
}
