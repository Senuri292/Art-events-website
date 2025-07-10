// lib/utils.ts
import { ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// cn = combined classNames with Tailwind merge support
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}