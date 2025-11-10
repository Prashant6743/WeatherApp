"use client";

import { useRouter } from 'next/navigation';
import { useToast } from "@/hooks/use-toast";
import { Button } from '@/components/ui/button';
import { Locate } from 'lucide-react';
import { useState } from 'react';

export function LocationButton() {
  const router = useRouter();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const handleLocationClick = () => {
    setLoading(true);
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          router.push(`/?lat=${latitude}&lon=${longitude}`);
          setLoading(false);
        },
        (error) => {
          console.error("Geolocation error:", error.message);
          toast({
            title: "Location Access Denied",
            description: "Please enable location services in your browser or search for a city manually.",
            variant: "destructive"
          });
          setLoading(false);
        }
      );
    } else {
      toast({
        title: "Geolocation Not Supported",
        description: "Your browser does not support geolocation.",
        variant: "destructive"
      });
      setLoading(false);
    }
  };

  return (
    <Button 
      type="button" 
      size="icon" 
      aria-label="Use current location" 
      onClick={handleLocationClick}
      disabled={loading}
    >
      {loading ? (
        <span className="animate-spin h-4 w-4 border-2 border-background border-t-transparent rounded-full" />
      ) : (
        <Locate className="h-4 w-4" />
      )}
    </Button>
  );
}
