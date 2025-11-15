declare module 'moment-jalaali' {
  import moment from 'moment';
  
  interface MomentJalaali extends moment.Moment {
    jYear(): number;
    jYear(year: number): MomentJalaali;
    jMonth(): number;
    jMonth(month: number): MomentJalaali;
    jDate(): number;
    jDate(date: number): MomentJalaali;
    jDayOfYear(): number;
    jDayOfYear(dayOfYear: number): MomentJalaali;
    jWeek(): number;
    jWeek(week: number): MomentJalaali;
    jWeekYear(): number;
    jWeekYear(weekYear: number): MomentJalaali;
    startOf(unit: 'jYear' | 'jMonth' | 'jWeek' | 'jDay'): MomentJalaali;
    endOf(unit: 'jYear' | 'jMonth' | 'jWeek' | 'jDay'): MomentJalaali;
    format(format: string): string;
    format(format: string, options?: { jalali?: boolean }): string;
    jDaysInMonth(): number;
    clone(): MomentJalaali;
    isValid(): boolean;
    toISOString(): string;
    hour(): number;
    hour(hour: number): MomentJalaali;
    minute(): number;
    minute(minute: number): MomentJalaali;
    second(): number;
    second(second: number): MomentJalaali;
    add(amount: number, unit: string): MomentJalaali;
    subtract(amount: number, unit: string): MomentJalaali;
    isSame(other: moment.Moment | string, unit?: string): boolean;
    isSameOrBefore(other: moment.Moment | string, unit?: string): boolean;
    isBefore(other: moment.Moment | string, unit?: string): boolean;
    isAfter(other: moment.Moment | string, unit?: string): boolean;
    isSameOrAfter(other: moment.Moment | string, unit?: string): boolean;
    day(): number;
    day(day: number): MomentJalaali;
  }

  interface MomentJalaaliStatic {
    (input?: moment.MomentInput, format?: string, strict?: boolean): MomentJalaali;
    (input?: moment.MomentInput, format?: string, language?: string, strict?: boolean): MomentJalaali;
    loadPersian(options?: { dialect?: string }): void;
    format(date: moment.MomentInput, format: string): string;
  }

  const momentJalaali: MomentJalaaliStatic & typeof moment;
  export = momentJalaali;
}

