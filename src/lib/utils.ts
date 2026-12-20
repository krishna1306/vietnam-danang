import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function buildGoogleMapsUrl(name: string, coords: [number, number]): string {
  const [lng, lat] = coords
  return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}&query_place=${encodeURIComponent(name)}`
}
