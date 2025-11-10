// This file is no longer used for fetching data, 
// but is kept for reference or potential future use with mock data.
// The actual data fetching is now done in src/app/actions.ts

import type { WeatherData, CurrentWeather, HourlyForecast, DailyForecast, WeatherAlert } from './types';

const CITIES_DATA: { name: string; state: string; country: string; lat: number; lon: number }[] = [
    { name: 'Delhi', state: 'Delhi', country: 'IN', lat: 28.61, lon: 77.23 },
    { name: 'Mumbai', state: 'Maharashtra', country: 'IN', lat: 19.08, lon: 72.88 },
    { name: 'Bangalore', state: 'Karnataka', country: 'IN', lat: 12.97, lon: 77.6 },
    { name: 'Kolkata', state: 'West Bengal', country: 'IN', lat: 22.57, lon: 88.36 },
    { name: 'Chennai', state: 'Tamil Nadu', country: 'IN', lat: 13.08, lon: 80.27 },
    { name: 'Hyderabad', state: 'Telangana', country: 'IN', lat: 17.38, lon: 78.48 },
    { name: 'Pune', state: 'Maharashtra', country: 'IN', lat: 18.52, lon: 73.86 },
    { name: 'Ahmedabad', state: 'Gujarat', country: 'IN', lat: 23.02, lon: 72.57 },
    { name: 'Jaipur', state: 'Rajasthan', country: 'IN', lat: 26.91, lon: 75.79 },
    { name: 'Lucknow', state: 'Uttar Pradesh', country: 'IN', lat: 26.85, lon: 80.95 },
    { name: 'Patna', state: 'Bihar', country: 'IN', lat: 25.59, lon: 85.14 },
    { name: "Srinagar", state: "Jammu and Kashmir", country: "IN", lat: 34.08, lon: 74.80 },
    { name: "Shimla", state: "Himachal Pradesh", country: "IN", lat: 31.10, lon: 77.17 },
    { name: "Guwahati", state: "Assam", country: "IN", lat: 26.14, lon: 91.73 },
    { name: "Bhopal", state: "Madhya Pradesh", country: "IN", lat: 23.25, lon: 77.41 },
    { name: "Thiruvananthapuram", state: "Kerala", country: "IN", lat: 8.52, lon: 76.93 },
    { name: "Bhubaneswar", state: "Odisha", country: "IN", lat: 20.29, lon: 85.82 },
    { name: "Chandigarh", state: "Chandigarh", country: "IN", lat: 30.73, lon: 76.77 },
    { name: "Raipur", state: "Chhattisgarh", country: "IN", lat: 21.25, lon: 81.62 },
    { name: "Ranchi", state: "Jharkhand", country: "IN", lat: 23.34, lon: 85.30 },
];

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
    conditionIcon: "04d",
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
      conditionIcon: "04d"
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
      conditionIcon: "04d",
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
    const searchKey = params.city.trim().toLowerCase();
    const foundCity = CITIES_DATA.find(
      (c) => c.name.toLowerCase() === searchKey || c.state.toLowerCase() === searchKey
    );
    if (foundCity) {
      return generateMockData({ city: foundCity.name, country: foundCity.country });
    }
  }
  
  if (params.lat && params.lon) {
    // A simple reverse lookup simulation
    for (const city of CITIES_DATA) {
      if (Math.abs(city.lat - params.lat) < 0.5 && Math.abs(city.lon - params.lon) < 0.5) {
        return generateMockData({ city: city.name, country: city.country });
      }
    }
  }

  // Default to Delhi if no match is found
  const defaultCity = CITIES_DATA.find(c => c.name === 'Delhi')!;
  return generateMockData({ city: defaultCity.name, country: defaultCity.country });
}
