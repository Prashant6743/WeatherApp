"use client";

import type { CurrentWeather } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import WeatherIcon from './WeatherIcon';
import { format } from 'date-fns';
import { Droplets, Sunrise, Sunset, Wind } from 'lucide-react';
import { useEffect, useState } from 'react';

interface CurrentWeatherProps {
  data: CurrentWeather;
}

export default function CurrentWeather({ data }: CurrentWeatherProps) {
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
    setCurrentDate(format(new Date(), "eeee, MMMM d"));
  }, []);

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Current Weather</CardTitle>
        <CardDescription>{currentDate}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
          <div className="flex items-center gap-4">
            <WeatherIcon iconCode={data.conditionIcon} condition={data.condition} className="w-20 h-20" />
            <div>
              <p className="text-6xl font-bold">{Math.round(data.temperature)}°C</p>
              <p className="text-muted-foreground capitalize">{data.conditionDescription}</p>
            </div>
          </div>
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-muted-foreground"><Droplets size={16} /> Humidity</span>
              <span className="font-medium">{Math.round(data.humidity)}%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-muted-foreground"><Wind size={16} /> Wind Speed</span>
              <span className="font-medium">{Math.round(data.windSpeed)} km/h</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-muted-foreground"><Sunrise size={16} /> Sunrise</span>
              <span className="font-medium">{format(new Date(data.sunrise * 1000), "h:mm a")}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-muted-foreground"><Sunset size={16} /> Sunset</span>
              <span className="font-medium">{format(new Date(data.sunset * 1000), "h:mm a")}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
