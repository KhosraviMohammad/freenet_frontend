import moment from 'moment-jalaali';

moment.loadPersian({ dialect: 'persian-modern' });

/**
 * Format an ISO date string to Persian date format
 * @param dateString - ISO date string
 * @param includeTime - Whether to include time in the output
 * @returns Formatted Persian date string
 */
export function formatPersianDate(dateString: string | null | undefined, includeTime: boolean = false): string {
  if (!dateString) return '-';
  
  try {
    const m = moment(dateString);
    if (!m.isValid()) return '-';
    
    if (includeTime) {
      return m.format('jYYYY/jMM/jDD - HH:mm');
    }
    return m.format('jYYYY/jMM/jDD');
  } catch {
    return '-';
  }
}

/**
 * Format an ISO date string to Persian date with full month name
 * @param dateString - ISO date string
 * @returns Formatted Persian date string with month name
 */
export function formatPersianDateLong(dateString: string | null | undefined): string {
  if (!dateString) return '-';
  
  try {
    const m = moment(dateString);
    if (!m.isValid()) return '-';
    
    return m.format('jD jMMMM jYYYY');
  } catch {
    return '-';
  }
}

/**
 * Convert Persian date string to ISO format
 * @param persianDate - Persian date string (YYYY/MM/DD)
 * @param time - Optional time string (HH:mm)
 * @returns ISO date string
 */
export function persianDateToISO(persianDate: string, time?: string): string | null {
  if (!persianDate) return null;
  
  try {
    const m = moment(persianDate, 'jYYYY/jMM/jDD');
    if (!m.isValid()) return null;
    
    if (time) {
      const [hours, minutes] = time.split(':');
      m.hour(parseInt(hours) || 0).minute(parseInt(minutes) || 0);
    }
    
    return m.toISOString();
  } catch {
    return null;
  }
}

