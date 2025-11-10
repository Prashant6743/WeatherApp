
"use server";

import type { WeatherData } from '@/lib/types';
import { getMockWeatherData } from '@/lib/weather-data';
import { redirect } from 'next/navigation';

export async function getWeather(params: {
  city?: string;
  lat?: number;
  lon?: number;
}): Promise<WeatherData> {
    const { city, lat, lon } = params;

    if (!city && !(lat && lon)) {
         throw new Error('Location information must be provided (city or lat/lon).');
    }

    // Use a timeout to simulate network latency
    await new Promise(resolve => setTimeout(resolve, 500));

    try {
        const weatherData = getMockWeatherData(city);
        return weatherData;
    } catch (error) {
        console.error(error);
        throw new Error('Could not fetch weather data. Please try a different city.');
    }
}

export async function searchCity(formData: FormData) {
  const city = formData.get("city") as string;
  if (city) {
    redirect(`/?city=${encodeURIComponent(city.trim())}`);
  }
}
