
import { Sun } from 'lucide-react';
import { Suspense } from 'react';

import { getWeather } from '@/app/actions';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { SearchForm } from '@/components/weather/SearchForm';
import CurrentWeather from '@/components/weather/CurrentWeather';
import HourlyForecast from '@/components/weather/HourlyForecast';
import DailyForecast from '@/components/weather/DailyForecast';
import WeatherAlerts from '@/components/weather/WeatherAlerts';
import Loading from './loading';
import { LocationButton } from '@/components/weather/LocationButton';
import { UnitToggle } from '@/components/weather/UnitToggle';

async function WeatherContent({ city, lat, lon }: { city?: string; lat?: string; lon?: string }) {
  const hasLocation = city || (lat && lon);

  let weatherData;
  let error;
  let locationName = city || 'Loading...';
  let minDailyTemp = 0;
  let maxDailyTemp = 40;

  if (hasLocation) {
    try {
      weatherData = await getWeather({
        city,
        lat: lat ? parseFloat(lat) : undefined,
        lon: lon ? parseFloat(lon) : undefined,
      });
      locationName = weatherData.current.city;
      
      if (weatherData.daily.length > 0) {
        minDailyTemp = Math.floor(Math.min(...weatherData.daily.map(d => d.tempLow)));
        maxDailyTemp = Math.ceil(Math.max(...weatherData.daily.map(d => d.tempHigh)));
      }

    } catch (e: any) {
      console.error(e);
      error = e.message || 'Could not fetch weather data. Please try a different city.';
      locationName = city || 'Unknown Location';
    }
  }

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold font-headline">
        {locationName}
      </h2>
      {error && <p className="text-destructive">{error}</p>}
      {weatherData ? (
        <>
          <WeatherAlerts alerts={weatherData.alerts} />
          <CurrentWeather data={weatherData.current} />
          <HourlyForecast data={weatherData.hourly} />
          <DailyForecast data={weatherData.daily} minTemp={minDailyTemp} maxTemp={maxDailyTemp} />
        </>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>Welcome to WeatherWise</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Enter a city or use your current location to get the weather forecast.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}


export default function Page({
  searchParams,
}: {
  searchParams: { city?: string; lat?: string; lon?: string };
}) {
  const { city, lat, lon } = searchParams;
  const searchKey = `${city || ''}-${lat || ''}-${lon || ''}`;

  return (
    <div className="min-h-screen bg-background font-body text-foreground">
      <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm shadow-sm">
        <div className="container mx-auto flex max-w-3xl items-center justify-between p-4 gap-4">
          <div className="flex items-center gap-2">
            <Sun className="h-6 w-6 text-primary" />
            <h1 className="text-2xl font-bold font-headline text-primary">
              WeatherWise
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <SearchForm />
            <LocationButton />
            <UnitToggle />
          </div>
        </div>
      </header>
      <main className="container mx-auto max-w-3xl p-4">
        <Suspense fallback={<Loading />} key={searchKey}>
          <WeatherContent city={city} lat={lat} lon={lon} />
        </Suspense>
      </main>
      <footer className="py-6 text-center text-sm text-muted-foreground">
        <p>Powered by Next.js and mock weather data.</p>
      </footer>
    </div>
  );
}
