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

/**
 * Translates English error messages to Persian
 * @param errorMessage - The error message to translate
 * @returns Persian error message
 */
export function translateError(errorMessage: string): string {
  if (!errorMessage) return "خطای نامشخص";
  
  const errorLower = errorMessage.toLowerCase().trim();
  
  // Field name translations
  const fieldTranslations: Record<string, string> = {
    'name': 'نام',
    'family': 'نام خانوادگی',
    'email': 'ایمیل',
    'mobile': 'شماره موبایل',
    'password': 'رمز عبور',
    'national_id': 'کد ملی',
    'nationalId': 'کد ملی',
    'company_name': 'نام شرکت',
    'companyName': 'نام شرکت',
    'representative_name': 'نام نماینده',
    'representativeName': 'نام نماینده',
    'address': 'آدرس',
    'field_of_activity': 'حوزه فعالیت',
    'fieldOfActivity': 'حوزه فعالیت',
    'role_id': 'نقش',
    'role': 'نقش',
    'otp': 'کد تایید',
    'verification_status': 'وضعیت تایید',
    'verification_message': 'پیام تایید'
  };

  // Check if already in Persian (contains Persian characters)
  const persianRegex = /[\u0600-\u06FF]/;
  if (persianRegex.test(errorMessage)) {
    return errorMessage; // Already in Persian
  }

  // Common error pattern translations
  if (/field.*required|is required|required field|must be provided/i.test(errorLower)) {
    const fieldMatch = Object.entries(fieldTranslations).find(([key]) => 
      errorLower.includes(key)
    );
    if (fieldMatch) {
      return `${fieldMatch[1]} الزامی است`;
    }
    return 'این فیلد الزامی است';
  }
  
  if (/invalid.*format|format.*invalid|invalid email|invalid mobile|invalid.*value/i.test(errorLower)) {
    const fieldMatch = Object.entries(fieldTranslations).find(([key]) => 
      errorLower.includes(key)
    );
    if (fieldMatch) {
      return `فرمت ${fieldMatch[1]} نامعتبر است`;
    }
    return 'فرمت نامعتبر است';
  }
  
  if (/already exists|already registered|duplicate|already.*use|already.*taken/i.test(errorLower)) {
    const fieldMatch = Object.entries(fieldTranslations).find(([key]) => 
      errorLower.includes(key)
    );
    if (fieldMatch) {
      return `این ${fieldMatch[1]} قبلاً ثبت شده است`;
    }
    return 'این مقدار قبلاً ثبت شده است';
  }
  
  if (/too short|minimum|min.*length|at least|must be at least/i.test(errorLower)) {
    const numberMatch = errorLower.match(/(\d+)/);
    const number = numberMatch ? numberMatch[1] : '';
    
    const fieldMatch = Object.entries(fieldTranslations).find(([key]) => 
      errorLower.includes(key)
    );
    if (fieldMatch) {
      return number 
        ? `${fieldMatch[1]} باید حداقل ${number} کاراکتر باشد`
        : `${fieldMatch[1]} بسیار کوتاه است`;
    }
    return number 
      ? `باید حداقل ${number} کاراکتر باشد`
      : 'مقدار وارد شده بسیار کوتاه است';
  }
  
  if (/too long|maximum|max.*length/i.test(errorLower)) {
    const fieldMatch = Object.entries(fieldTranslations).find(([key]) => 
      errorLower.includes(key)
    );
    if (fieldMatch) {
      return `${fieldMatch[1]} بسیار طولانی است`;
    }
    return 'مقدار وارد شده بسیار طولانی است';
  }
  
  if (/not found|does not exist|doesn't exist/i.test(errorLower)) {
    return 'یافت نشد';
  }
  
  if (/unauthorized|forbidden|access denied/i.test(errorLower)) {
    return 'دسترسی مجاز نیست';
  }
  
  if (/network|connection|fetch failed|failed to fetch/i.test(errorLower)) {
    return 'خطا در اتصال به سرور';
  }
  
  if (/server error|internal error|internal server error/i.test(errorLower)) {
    return 'خطای سرور رخ داده است';
  }

  if (/bad request|invalid request/i.test(errorLower)) {
    return 'درخواست نامعتبر است';
  }

  if (/timeout|request timeout/i.test(errorLower)) {
    return 'زمان درخواست به پایان رسید';
  }

  if (/http.*\d{3}/i.test(errorLower)) {
    const statusMatch = errorLower.match(/http.*(\d{3})/);
    if (statusMatch) {
      const status = statusMatch[1];
      if (status === '400') return 'درخواست نامعتبر است';
      if (status === '401') return 'احراز هویت نامعتبر است';
      if (status === '403') return 'دسترسی مجاز نیست';
      if (status === '404') return 'یافت نشد';
      if (status === '500') return 'خطای سرور رخ داده است';
      return `خطای HTTP ${status}`;
    }
  }

  // Try to replace field names with Persian equivalents
  let translated = errorMessage;
  for (const [field, persianName] of Object.entries(fieldTranslations)) {
    translated = translated.replace(new RegExp(`\\b${field}\\b`, 'gi'), persianName);
  }
  
  // If still contains English words, return a generic Persian message
  const englishWords = /[a-zA-Z]{3,}/.test(translated);
  if (englishWords && translated === errorMessage) {
    return 'خطا در اعتبارسنجی فیلدها';
  }
  
  return translated;
}
