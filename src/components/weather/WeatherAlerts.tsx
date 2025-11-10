import { AlertTriangle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import type { WeatherAlert } from '@/lib/types';

interface WeatherAlertsProps {
  alerts: WeatherAlert[];
}

export default function WeatherAlerts({ alerts }: WeatherAlertsProps) {
  if (!alerts || alerts.length === 0) {
    return null;
  }

  return (
    <div className="space-y-2">
      {alerts.map((alert, index) => (
        <Alert key={index} variant="destructive" className="bg-accent/20 border-accent text-accent-foreground">
          <AlertTriangle className="h-4 w-4 !text-accent" />
          <AlertTitle className="font-bold">{alert.title}</AlertTitle>
          <AlertDescription>
            {alert.description}
          </AlertDescription>
        </Alert>
      ))}
    </div>
  );
}
