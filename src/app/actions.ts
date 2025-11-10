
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

    // The mock data generator can now accept lat/lon, so we don't need a separate function.
    // The generator will use a default city if no location is provided.
    // It will simulate finding a nearby city for lat/lon coordinates.
    if (!city && !(lat && lon)) {
         console.log("No location provided, falling back to default.");
    }

    // Use a timeout to simulate network latency
    await new Promise(resolve => setTimeout(resolve, 500));

    try {
        const weatherData = getMockWeatherData({ city, lat, lon });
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
