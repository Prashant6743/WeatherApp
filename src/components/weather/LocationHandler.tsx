"use client";

import { useSearchParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useToast } from "@/hooks/use-toast"

export function LocationHandler() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { toast } = useToast()
  const [prompted, setPrompted] = useState(false);

  useEffect(() => {
    const hasLocation = searchParams.has('city') || searchParams.has('lat');

    if (!hasLocation && !prompted && typeof window !== 'undefined' && 'geolocation' in navigator) {
      setPrompted(true); // Mark as prompted to avoid re-triggering
      
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          router.push(`/?lat=${latitude}&lon=${longitude}`);
        },
        (error) => {
          console.error("Geolocation error:", error.message);
          toast({
            title: "Location Access Denied",
            description: "Falling back to a default location. Search for a city to see its weather.",
          })
          router.push('/?city=New York');
        }
      );
    }
  }, [searchParams, router, prompted, toast]);

  return null;
}
