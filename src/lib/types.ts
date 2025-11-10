export interface CurrentWeather {
  city: string;
  country: string;
  temperature: number;
  condition: "Clear" | "Clouds" | "Rain" | "Drizzle" | "Thunderstorm" | "Snow" | "Mist" | "Fog" | "Smoke" | "Haze" | "Dust" | "Sand" | "Ash" | "Squall" | "Tornado";
  conditionDescription: string;
  conditionIcon: string;
  windSpeed: number;
  humidity: number;
  sunrise: number; // unix timestamp
  sunset: number; // unix timestamp
  dt: number; // unix timestamp
}

export interface HourlyForecast {
  time: number; // unix timestamp
  temperature: number;
  condition: "Clear" | "Clouds" | "Rain" | "Drizzle" | "Thunderstorm" | "Snow" | "Mist" | "Fog" | "Smoke" | "Haze" | "Dust" | "Sand" | "Ash" | "Squall" | "Tornado";
  conditionIcon: string;
}

export interface DailyForecast {
  date: number; // unix timestamp
  tempHigh: number;
  tempLow: number;
  condition: "Clear" | "Clouds" | "Rain" | "Drizzle" | "Thunderstorm" | "Snow" | "Mist" | "Fog" | "Smoke" | "Haze" | "Dust" | "Sand" | "Ash" | "Squall" | "Tornado";
  conditionIcon: string;
}

export interface WeatherAlert {
  title: string;
  description: string;
}

export interface WeatherData {
  current: CurrentWeather;
  hourly: HourlyForecast[];
  daily: DailyForecast[];
  alerts: WeatherAlert[];
}
