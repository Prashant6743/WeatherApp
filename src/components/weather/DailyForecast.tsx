import type { DailyForecast } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import WeatherIcon from './WeatherIcon';
import { formatUnixTime } from '@/lib/utils';
import { Slider } from '@/components/ui/slider';

interface DailyForecastProps {
  data: DailyForecast[];
  minTemp: number;
  maxTemp: number;
}

export default function DailyForecast({ data, minTemp, maxTemp }: DailyForecastProps) {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>7-Day Forecast</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-4">
          {data.map((day, index) => (
            <li key={day.date} className="grid grid-cols-3 items-center gap-4">
              <p className="font-medium">
                {index === 0 ? "Today" : formatUnixTime(day.date, "eee")}
              </p>
              <WeatherIcon iconCode={day.conditionIcon} condition={day.condition} className="w-8 h-8 justify-self-center" />
              <div className="flex items-center gap-2 text-muted-foreground">
                <span className="w-6 text-right">{Math.round(day.tempLow)}°</span>
                 <Slider
                    value={[day.tempLow, day.tempHigh]}
                    max={maxTemp + 5}
                    min={minTemp - 5}
                    disabled
                    className="w-24"
                    />
                <span className="w-6 text-left">{Math.round(day.tempHigh)}°</span>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
