"use client";

import type { DailyForecast } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import WeatherIcon from './WeatherIcon';
import { formatUnixTime, celsiusToFahrenheit } from '@/lib/utils';
import { Slider } from '@/components/ui/slider';
import { useTemperatureUnit } from '@/context/TemperatureUnitContext';

interface DailyForecastProps {
  data: DailyForecast[];
  minTemp: number;
  maxTemp: number;
}

export default function DailyForecast({ data, minTemp, maxTemp }: DailyForecastProps) {
  const { unit } = useTemperatureUnit();

  const getDisplayTemp = (temp: number) => {
    return unit === 'C' ? temp : celsiusToFahrenheit(temp);
  };
  
  const displayMin = getDisplayTemp(minTemp);
  const displayMax = getDisplayTemp(maxTemp);

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>7-Day Forecast</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-4">
          {data.map((day, index) => {
            const displayLow = getDisplayTemp(day.tempLow);
            const displayHigh = getDisplayTemp(day.tempHigh);
            return (
              <li key={day.date} className="grid grid-cols-3 items-center gap-4">
                <p className="font-medium">
                  {index === 0 ? "Today" : formatUnixTime(day.date, "eee")}
                </p>
                <WeatherIcon iconCode={day.conditionIcon} condition={day.condition} className="w-8 h-8 justify-self-center" />
                <div className="flex items-center gap-2 text-muted-foreground">
                  <span className="w-8 text-right">{Math.round(displayLow)}°</span>
                  <Slider
                      value={[displayLow, displayHigh]}
                      max={displayMax + 5}
                      min={displayMin - 5}
                      disabled
                      className="w-24"
                      />
                  <span className="w-8 text-left">{Math.round(displayHigh)}°</span>
                </div>
              </li>
            )
          })}
        </ul>
      </CardContent>
    </Card>
  );
}
