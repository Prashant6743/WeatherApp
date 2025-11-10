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

interface WeatherIconProps extends LucideProps {
  condition: "Clear" | "Clouds" | "Rain" | "Drizzle" | "Thunderstorm" | "Snow" | "Mist" | "Fog";
}

export default function WeatherIcon({ condition, ...props }: WeatherIconProps) {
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
