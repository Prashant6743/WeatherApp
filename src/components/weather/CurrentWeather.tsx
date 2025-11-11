"use client";

import type { CurrentWeather } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import WeatherIcon from './WeatherIcon';
import { Droplets } from 'lucide-react';
import { formatUnixTime } from '@/lib/utils';

interface CurrentWeatherProps {
  data: CurrentWeather;
}

export default function CurrentWeather({ data }: CurrentWeatherProps) {
  const currentDate = formatUnixTime(data.dt, "eeee, MMMM d");

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Current Weather</CardTitle>
        <CardDescription>{data.city}, {data.country}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col sm:flex-row gap-8">
            <div className="flex-1 space-y-4">
                <div className="flex items-baseline gap-2">
                    <span className="text-sm text-muted-foreground w-24">Date:</span>
                    <span className="font-medium">{currentDate}</span>
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground w-24">Condition:</span>
                    <div className="flex items-center gap-2 font-medium">
                        <WeatherIcon iconCode={data.conditionIcon} condition={data.condition} className="w-6 h-6" />
                        <span className="capitalize">{data.conditionDescription}</span>
                    </div>
                </div>
                <div className="flex items-baseline gap-2">
                    <span className="text-sm text-muted-foreground w-24">Temperature:</span>
                    <span className="font-medium">{data.temperature.toFixed(1)}°C</span>
                </div>
                <div className="flex items-baseline gap-2">
                    <span className="text-sm text-muted-foreground w-24">Humidity:</span>
                    <div className='flex items-center gap-2 font-medium'>
                      <Droplets size={16} className="text-muted-foreground" />
                      <span>{Math.round(data.humidity)}%</span>
                    </div>
                </div>
            </div>
            <div className="flex items-center justify-center">
                 <p className="text-7xl font-bold">{Math.round(data.temperature)}°C</p>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
