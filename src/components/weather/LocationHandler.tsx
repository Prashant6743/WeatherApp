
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
    // Only run this logic on the client
    if (typeof window === 'undefined') {
      return;
    }

    const hasLocation = searchParams.has('city') || searchParams.has('lat');

    if (!hasLocation && !prompted) {
      setPrompted(true); // Mark as prompted to avoid re-triggering

      if ('geolocation' in navigator) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const { latitude, longitude } = position.coords;
            router.push(`/?lat=${latitude}&lon=${longitude}`);
          },
          (error) => {
            console.error("Geolocation error:", error.message);
            toast({
              title: "Location Access Denied",
              description: "Falling back to a default location. You can search for a city manually.",
              variant: "destructive"
            })
            // Fallback to a default city if the user denies permission
            router.push('/?city=Delhi');
          }
        );
      } else {
        // Geolocation not supported by the browser
         toast({
            title: "Geolocation Not Supported",
            description: "Falling back to a default location. You can search for a city manually.",
            variant: "destructive"
          })
        router.push('/?city=Delhi');
      }
    }
  }, [searchParams, router, prompted, toast]);

  // This component does not render anything
  return null;
}
