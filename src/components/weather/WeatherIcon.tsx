import Image from 'next/image';
import {
  Sun,
  Cloud,
  CloudRain,
  CloudSnow,
  CloudLightning,
  CloudDrizzle,
  CloudFog,
  CloudSun,
  type LucideProps,
} from 'lucide-react';
import type { CurrentWeather } from '@/lib/types';

interface WeatherIconProps extends Omit<LucideProps, 'condition'> {
  iconCode: string;
  condition: CurrentWeather['condition'];
}

export default function WeatherIcon({ iconCode, condition, ...props }: WeatherIconProps) {
  const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

  if (iconCode) {
    return (
      <div {...props} className="relative aspect-square">
        <Image 
          src={iconUrl} 
          alt={condition}
          fill
          className="object-contain"
        />
      </div>
    );
  }

  // Fallback to Lucide icons if API icon is not available
  switch (condition) {
    case 'Clear':
      return <Sun {...props} className="text-yellow-500" />;
    case 'Clouds':
      return <Cloud {...props} className="text-gray-400" />;
    case 'Rain':
      return <CloudRain {...props} className="text-blue-500" />;
    case 'Drizzle':
      return <CloudDrizzle {...props} className="text-blue-300" />;
    case 'Thunderstorm':
      return <CloudLightning {...props} className="text-yellow-400" />;
    case 'Snow':
      return <CloudSnow {...props} className="text-white" />;
    case 'Mist':
    case 'Fog':
      return <CloudFog {...props} className="text-gray-500" />;
    default:
      return <CloudSun {...props} className="text-gray-400" />;
  }
}
