import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="space-y-6 animate-pulse">
      <Skeleton className="h-9 w-64 rounded-md" />
      
      {/* Current Weather Skeleton */}
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-48 rounded-md" />
          <Skeleton className="h-4 w-32 rounded-md" />
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="flex items-center gap-6">
            <Skeleton className="h-24 w-24 rounded-full" />
            <div>
              <Skeleton className="h-16 w-32 rounded-md" />
              <Skeleton className="h-4 w-24 mt-2 rounded-md" />
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex justify-between">
              <Skeleton className="h-5 w-20 rounded-md" />
              <Skeleton className="h-5 w-16 rounded-md" />
            </div>
            <div className="flex justify-between">
              <Skeleton className="h-5 w-20 rounded-md" />
              <Skeleton className="h-5 w-16 rounded-md" />
            </div>
            <div className="flex justify-between">
              <Skeleton className="h-5 w-20 rounded-md" />
              <Skeleton className="h-5 w-16 rounded-md" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Hourly Forecast Skeleton */}
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-40 rounded-md" />
        </CardHeader>
        <CardContent className="flex space-x-4 overflow-x-auto pb-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="flex flex-col items-center space-y-2 flex-shrink-0">
              <Skeleton className="h-5 w-12 rounded-md" />
              <Skeleton className="h-10 w-10 rounded-full" />
              <Skeleton className="h-5 w-8 rounded-md" />
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Daily Forecast Skeleton */}
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-40 rounded-md" />
        </CardHeader>
        <CardContent className="space-y-4">
          {Array.from({ length: 7 }).map((_, i) => (
            <div key={i} className="flex items-center justify-between">
              <Skeleton className="h-5 w-20 rounded-md" />
              <Skeleton className="h-8 w-8 rounded-full" />
              <Skeleton className="h-5 w-24 rounded-md" />
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
