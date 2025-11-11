"use client";

import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useTemperatureUnit } from "@/context/TemperatureUnitContext";

export function UnitToggle() {
  const { unit, setUnit } = useTemperatureUnit();

  const handleToggle = (checked: boolean) => {
    setUnit(checked ? 'F' : 'C');
  };

  return (
    <div className="flex items-center space-x-2">
      <Label htmlFor="unit-toggle" className={unit === 'C' ? 'font-bold' : ''}>°C</Label>
      <Switch 
        id="unit-toggle"
        checked={unit === 'F'}
        onCheckedChange={handleToggle}
        aria-label="Toggle temperature unit"
      />
      <Label htmlFor="unit-toggle" className={unit === 'F' ? 'font-bold' : ''}>°F</Label>
    </div>
  );
}
