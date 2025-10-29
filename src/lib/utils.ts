import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Masks the center 5 digits of a phone number with stars
 * @param phoneNumber - The phone number to mask (e.g., "09123456789" or "+989123456789")
 * @returns Masked phone number (e.g., "091*****789" or "+98*****6789")
 */
export function maskPhoneNumber(phoneNumber: string): string {
  if (!phoneNumber) return phoneNumber;
  
  // Extract digits only for processing
  const digits = phoneNumber.replace(/\D/g, '');
  
  if (digits.length < 6) return phoneNumber; // Too short to mask
  
  // Calculate positions: keep first few and last 3-4 digits visible
  let prefixLength: number;
  let suffixLength: number;
  
  if (digits.length <= 11) {
    // For numbers like 09123456789 (11 digits)
    prefixLength = 3; // Show first 3 digits (091)
    suffixLength = 3; // Show last 3 digits (789)
  } else {
    // For longer numbers with country code
    prefixLength = Math.floor((digits.length - 5) / 2);
    suffixLength = Math.ceil((digits.length - 5) / 2);
  }
  
  const prefix = digits.substring(0, prefixLength);
  const suffix = digits.substring(digits.length - suffixLength);
  const masked = `${prefix}*****${suffix}`;
  
  // If original had non-digit characters (like +, spaces), preserve them at the start
  const nonDigitPrefix = phoneNumber.match(/^[\D]*/)?.[0] || '';
  
  return nonDigitPrefix + masked;
}
