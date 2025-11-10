import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { format } from "date-fns"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatUnixTime(timestamp: number, formatString: string): string {
  return format(new Date(timestamp * 1000), formatString);
}
