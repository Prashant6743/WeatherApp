"use server";

import { getMockWeatherData } from '@/lib/weather-data';
import type { WeatherData } from '@/lib/types';
import { redirect } from 'next/navigation';

export async function getWeather(params: {
  city?: string;
  lat?: number;
  lon?: number;
}): Promise<WeatherData> {
  // In a real app, you would fetch from a weather API here.
  // We're using mock data for this example.
  await new Promise(resolve => setTimeout(resolve, 500)); // Simulate network delay
  
  if (!params.city && !params.lat && !params.lon) {
    throw new Error('Location information must be provided.');
  }

  return getMockWeatherData(params);
}

export async function searchCity(formData: FormData) {
  const city = formData.get("city") as string;
  if (city) {
    redirect(`/?city=${encodeURIComponent(city.trim())}`);
  }
}
