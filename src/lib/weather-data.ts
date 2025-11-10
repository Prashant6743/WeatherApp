import type { WeatherData, CurrentWeather, HourlyForecast, DailyForecast, WeatherAlert } from './types';
import cityData from '@/data/indian-cities.json';
import { getDay, getHours, set } from 'date-fns';

const cities: { name: string; state: string }[] = cityData;

// Simple haversine distance function to find "nearby" city for lat/lon
// This is a very rough simulation
function haversineDistance(lat1: number, lon1: number, lat2: number, lon2: number) {
    const R = 6371; // Radius of Earth in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}

// Dummy lat/lon for our mock cities for simulation
const cityCoords = cities.map((city, i) => {
    // This is a very rough and unrealistic distribution for demonstration.
    const seed = city.name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return {
        ...city,
        lat: 8 + (seed % 28), // India's lat ranges roughly from 8 to 37
        lon: 68 + (seed % 30) // India's lon ranges roughly from 68 to 98
    };
});


function seededRandom(seed: number) {    
    let x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
}

function getBaseTemperature(city: string, month: number): number {
    const cityHash = city.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const monthEffect = Math.sin((month / 12) * Math.PI * 2) * 10; // Seasonal variation
    return 15 + (cityHash % 15) + monthEffect;
}

const weatherConditions = ["Clear", "Clouds", "Rain", "Drizzle", "Thunderstorm", "Snow", "Mist"] as const;
type Condition = typeof weatherConditions[number];

function getWeatherCondition(seed: number): Condition {
    const index = Math.floor(seededRandom(seed) * weatherConditions.length);
    return weatherConditions[index];
}

function getIconCode(condition: Condition, isDay: boolean): string {
    switch (condition) {
        case "Clear": return isDay ? "01d" : "01n";
        case "Clouds": return isDay ? "02d" : "02n";
        case "Drizzle": return "09d";
        case "Rain": return "10d";
        case "Thunderstorm": return "11d";
        case "Snow": return "13d";
        case "Mist": return "50d";
        default: return "01d";
    }
}

function generateMockData(cityInfo: { name: string; state: string }, date: Date): WeatherData {
    const todaySeed = date.getFullYear() * 10000 + (date.getMonth() + 1) * 100 + date.getDate();
    const citySeed = cityInfo.name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const baseSeed = todaySeed + citySeed;
    
    const baseTemp = getBaseTemperature(cityInfo.name, date.getMonth());
    
    // Current Weather
    const now = new Date();
    const currentHour = getHours(now);
    const currentSeed = baseSeed + currentHour;
    const currentCondition = getWeatherCondition(currentSeed);
    const isDay = currentHour > 6 && currentHour < 18;

    const current: CurrentWeather = {
        city: cityInfo.name,
        country: 'IN',
        temperature: baseTemp + Math.sin((currentHour / 24) * Math.PI * 2) * 5 + seededRandom(currentSeed) * 2 - 1,
        condition: currentCondition,
        conditionDescription: `A mock description for ${currentCondition.toLowerCase()}`,
        conditionIcon: getIconCode(currentCondition, isDay),
        windSpeed: 5 + seededRandom(currentSeed) * 15,
        humidity: 40 + seededRandom(currentSeed) * 50,
        sunrise: set(now, { hours: 6, minutes: 0, seconds: 0 }).getTime() / 1000,
        sunset: set(now, { hours: 18, minutes: 0, seconds: 0 }).getTime() / 1000,
        dt: now.getTime() / 1000,
    };

    // Hourly Forecast
    const hourly: HourlyForecast[] = Array.from({ length: 24 }, (_, i) => {
        const hour = (currentHour + i) % 24;
        const hourDate = set(now, { hours: hour, minutes: 0, seconds: 0});
        const hourSeed = baseSeed + i;
        const condition = getWeatherCondition(hourSeed);
        const isHourDay = hour > 6 && hour < 18;
        return {
            time: hourDate.getTime() / 1000,
            temperature: baseTemp + Math.sin((hour / 24) * Math.PI * 2) * 5 + seededRandom(hourSeed) * 2 - 1,
            condition: condition,
            conditionIcon: getIconCode(condition, isHourDay),
        };
    }).slice(0, 12); // Only show next 12 hours

    // Daily Forecast
    const daily: DailyForecast[] = Array.from({ length: 7 }, (_, i) => {
        const dayDate = new Date(date);
        dayDate.setDate(date.getDate() + i);
        const daySeed = baseSeed + i * 10;
        const dayOfWeek = getDay(dayDate); // Sun=0, Mon=1, etc.
        const condition = getWeatherCondition(daySeed);
        
        const tempVariation = Math.cos((dayOfWeek / 7) * Math.PI * 2) * 3;
        const high = baseTemp + 5 + tempVariation + seededRandom(daySeed + 1) * 3;
        const low = baseTemp - 5 + tempVariation + seededRandom(daySeed - 1) * 3;

        return {
            date: dayDate.getTime() / 1000,
            tempHigh: high,
            tempLow: low,
            condition: condition,
            conditionIcon: getIconCode(condition, true),
        };
    });

    // Weather Alerts
    const alerts: WeatherAlert[] = [];
    if (seededRandom(baseSeed) > 0.85) { // 15% chance of an alert
        const alertSeed = baseSeed + 1000;
        const alertCondition = getWeatherCondition(alertSeed);
        alerts.push({
            title: `Mock Weather Alert: High chance of ${alertCondition}`,
            description: `A mock weather system is developing. Expect ${alertCondition.toLowerCase()} conditions to persist for the next 24-48 hours. Take necessary precautions.`,
        });
    }

    return { current, hourly, daily, alerts };
}

export function getMockWeatherData(params: { city?: string, lat?: number, lon?: number }): WeatherData {
    const { city, lat, lon } = params;
    let cityInfo;

    if (city) {
      cityInfo = cities.find(c => c.name.toLowerCase() === city.toLowerCase() || c.state.toLowerCase() === city.toLowerCase());
    } else if (lat && lon) {
      // Simulate finding the nearest city
      let closestCity = cityCoords[0];
      let minDistance = Infinity;
      for (const c of cityCoords) {
          const distance = haversineDistance(lat, lon, c.lat, c.lon);
          if (distance < minDistance) {
              minDistance = distance;
              closestCity = c;
          }
      }
      cityInfo = closestCity;
    } else {
        // Default to Delhi if no location is provided
        cityInfo = cities.find(c => c.name === 'Delhi');
    }
    
    if (!cityInfo) {
      throw new Error(`City "${city}" not found in the mock data set.`);
    }

    const today = new Date();
    return generateMockData(cityInfo, today);
}
