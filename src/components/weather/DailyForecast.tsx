import type { DailyForecast } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import WeatherIcon from './WeatherIcon';
import { formatUnixTime } from '@/lib/utils';

interface DailyForecastProps {
  data: DailyForecast[];
}

export default function DailyForecast({ data }: DailyForecastProps) {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>7-Day Forecast</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-4">
          {data.map((day, index) => (
            <li key={day.date} className="flex items-center justify-between gap-4">
              <p className="font-medium w-1/4">
                {index === 0 ? "Today" : formatUnixTime(day.date, "eee")}
              </p>
              <WeatherIcon condition={day.condition} className="w-8 h-8" />
              <div className="w-1/3 flex justify-end gap-2 text-muted-foreground">
                <span>{Math.round(day.tempLow)}°</span>
                <div className="w-16 h-1.5 bg-muted rounded-full my-auto">
                    <div 
                        className="h-1.5 bg-gradient-to-r from-blue-400 to-orange-400 rounded-full"
                    ></div>
                </div>
                <span>{Math.round(day.tempHigh)}°</span>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
