import type { WeatherData, CurrentWeather, HourlyForecast, DailyForecast, WeatherAlert } from './types';

const CITIES: { [key: string]: { name: string; country: string; lat: number; lon: number } } = {
  'delhi': { name: 'Delhi', country: 'IN', lat: 28.61, lon: 77.23 },
  'mumbai': { name: 'Mumbai', country: 'IN', lat: 19.08, lon: 72.88 },
  'bangalore': { name: 'Bangalore', country: 'IN', lat: 12.97, lon: 77.6 },
  'kolkata': { name: 'Kolkata', country: 'IN', lat: 22.57, lon: 88.36 },
  'chennai': { name: 'Chennai', country: 'IN', lat: 13.08, lon: 80.27 },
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
    temperature: 25 + Math.random() * 10, // Adjusted for Indian climate
    condition: getRandomCondition(),
    conditionDescription: "Partly cloudy with a chance of showers",
    windSpeed: 5 + Math.random() * 15,
    humidity: 50 + Math.random() * 40,
    sunrise: today.getTime() / 1000 + 6 * 3600,
    sunset: today.getTime() / 1000 + 18 * 3600,
  };

  const hourly: HourlyForecast[] = Array.from({ length: 24 }, (_, i) => {
    const hourTime = new Date(now.getTime() + i * 3600 * 1000);
    return {
      time: Math.floor(hourTime.getTime() / 1000),
      temperature: current.temperature - 2 + Math.sin(i / 12 * Math.PI) * 5 + Math.random() * 3,
      condition: i % 4 === 0 ? getRandomCondition() : current.condition,
    };
  });

  const daily: DailyForecast[] = Array.from({ length: 7 }, (_, i) => {
    const dayTime = new Date(today.getTime() + i * 24 * 3600 * 1000);
    const tempLow = 22 + Math.random() * 5;
    const tempHigh = tempLow + 8 + Math.random() * 5;
    return {
      date: Math.floor(dayTime.getTime() / 1000),
      tempHigh,
      tempLow,
      condition: getRandomCondition(),
    };
  });

  const alerts: WeatherAlert[] = Math.random() > 0.8 ? [{
    title: "Heatwave Warning",
    description: "High temperatures expected. Stay hydrated and avoid direct sun exposure.",
  }] : [];

  return { current, hourly, daily, alerts };
}

export function getMockWeatherData(params: { city?: string; lat?: number; lon?: number }): WeatherData {
  if (params.city) {
    const cityKey = params.city.toLowerCase();
    if (CITIES[cityKey]) {
      const loc = CITIES[cityKey];
      return generateMockData({ city: loc.name, country: loc.country });
    }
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

  // Default to Delhi
  const defaultCity = CITIES['delhi'];
  return generateMockData({ city: defaultCity.name, country: defaultCity.country });
}
