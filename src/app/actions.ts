
"use server";

import type { WeatherData, CurrentWeather, HourlyForecast, DailyForecast, WeatherAlert } from '@/lib/types';
import { redirect } from 'next/navigation';

const API_KEY = process.env.OPENWEATHERMAP_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

async function getCoordsForCity(city: string): Promise<{ lat: number; lon: number; name: string; country: string } | null> {
    if (!API_KEY) {
        throw new Error('OpenWeatherMap API key is not configured.');
    }
    
    const encodedCity = encodeURIComponent(city);

    // First attempt: search for the city within India
    let url = `https://api.openweathermap.org/geo/1.0/direct?q=${encodedCity},IN&limit=1&appid=${API_KEY}`;
    let response = await fetch(url, { next: { revalidate: 3600 } }); // Cache for 1 hour
    
    if (response.ok) {
      const data = await response.json();
      if (data.length > 0) {
          const { lat, lon, name, country } = data[0];
          return { lat, lon, name, country };
      }
    } else {
        console.error("Error fetching city coordinates for India:", response.statusText);
    }

    // Fallback attempt: search for the city globally
    console.log(`Could not find ${city} in India, trying global search...`);
    url = `https://api.openweathermap.org/geo/1.0/direct?q=${encodedCity}&limit=1&appid=${API_KEY}`;
    response = await fetch(url, { next: { revalidate: 3600 } });

    if (response.ok) {
        const data = await response.json();
        if (data.length > 0) {
            const { lat, lon, name, country } = data[0];
            return { lat, lon, name, country };
        }
    } else {
         console.error("Error fetching city coordinates on fallback:", response.statusText);
    }

    return null;
}

async function getCityForCoords(lat: number, lon: number): Promise<{ name: string, country: string } | null> {
    if (!API_KEY) throw new Error("API key not configured");
    const url = `https://api.openweathermap.org/geo/1.0/reverse?lat=${lat}&lon=${lon}&limit=1&appid=${API_KEY}`;
    const response = await fetch(url, { next: { revalidate: 3600 } }); // Cache for 1 hour
    if (!response.ok) {
        console.error("Error fetching city name:", response.statusText);
        return null;
    }
    const data = await response.json();
    if (data.length > 0) {
        return { name: data[0].name, country: data[0].country };
    }
    return null;
}

export async function getWeather(params: {
  city?: string;
  lat?: number;
  lon?: number;
}): Promise<WeatherData> {
    if (!API_KEY) {
        throw new Error('OpenWeatherMap API key is not configured.');
    }

    let { city, lat, lon } = params;
    let locationName: string | undefined;
    let country: string | undefined;

    if (city) {
        const coords = await getCoordsForCity(city);
        if (coords) {
            lat = coords.lat;
            lon = coords.lon;
            locationName = coords.name;
            country = coords.country;
        } else {
            throw new Error(`Could not find location data for city: ${city}`);
        }
    } else if (lat !== undefined && lon !== undefined) {
        const cityInfo = await getCityForCoords(lat, lon);
        if (cityInfo) {
            locationName = cityInfo.name;
            country = cityInfo.country;
        }
    } else {
        throw new Error('Location information must be provided (city or lat/lon).');
    }
    
    if (lat === undefined || lon === undefined) {
         throw new Error('Could not determine coordinates for the given location.');
    }

    const url = `${BASE_URL}/onecall?lat=${lat}&lon=${lon}&exclude=minutely&appid=${API_KEY}&units=metric`;
    const response = await fetch(url, { next: { revalidate: 600 } }); // Cache for 10 minutes

    if (!response.ok) {
        throw new Error(`Failed to fetch weather data: ${response.statusText}`);
    }

    const data = await response.json();

    const current: CurrentWeather = {
        city: locationName || 'Unknown Location',
        country: country || 'N/A',
        temperature: data.current.temp,
        condition: data.current.weather[0].main,
        conditionDescription: data.current.weather[0].description,
        conditionIcon: data.current.weather[0].icon,
        windSpeed: data.current.wind_speed,
        humidity: data.current.humidity,
        sunrise: data.current.sunrise,
        sunset: data.current.sunset,
        dt: data.current.dt,
    };

    const hourly: HourlyForecast[] = data.hourly.slice(0, 24).map((hour: any) => ({
        time: hour.dt,
        temperature: hour.temp,
        condition: hour.weather[0].main,
        conditionIcon: hour.weather[0].icon,
    }));

    const daily: DailyForecast[] = data.daily.slice(0, 7).map((day: any) => ({
        date: day.dt,
        tempHigh: day.temp.max,
        tempLow: day.temp.min,
        condition: day.weather[0].main,
        conditionIcon: day.weather[0].icon,
    }));

    const alerts: WeatherAlert[] = (data.alerts || []).map((alert: any) => ({
        title: alert.event,
        description: alert.description,
    }));

    return { current, hourly, daily, alerts };
}

export async function searchCity(formData: FormData) {
  const city = formData.get("city") as string;
  if (city) {
    redirect(`/?city=${encodeURIComponent(city.trim())}`);
  }
}
