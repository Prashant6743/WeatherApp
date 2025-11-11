"use client";

import type { HourlyForecast } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import WeatherIcon from './WeatherIcon';
import { formatUnixTime, celsiusToFahrenheit } from '@/lib/utils';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { useTemperatureUnit } from '@/context/TemperatureUnitContext';

interface HourlyForecastProps {
  data: HourlyForecast[];
}

export default function HourlyForecast({ data }: HourlyForecastProps) {
  const { unit } = useTemperatureUnit();

  const getDisplayTemp = (temp: number) => {
    return unit === 'C' ? temp : celsiusToFahrenheit(temp);
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Hourly Forecast</CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea>
          <div className="flex space-x-6 pb-4">
            {data.map((hour) => {
              const displayTemp = getDisplayTemp(hour.temperature);
              return (
                <div key={hour.time} className="flex flex-col items-center space-y-2 flex-shrink-0">
                  <p className="text-sm text-muted-foreground">
                    {formatUnixTime(hour.time, "ha")}
                  </p>
                  <WeatherIcon iconCode={hour.conditionIcon} condition={hour.condition} className="w-10 h-10" />
                  <p className="font-bold text-lg">{Math.round(displayTemp)}°</p>
                </div>
              )
            })}
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
