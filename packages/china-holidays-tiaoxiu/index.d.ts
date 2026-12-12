export interface ChinaHoliday2027 {
  id: string;
  nameEn: string;
  nameZh: string;
  start: string;
  end: string;
  days: number;
  makeupWorkdays: readonly string[] | string[];
}

export interface ChinaTiaoxiuWorkday2027 {
  date: string;
  weekdayEn: string;
  weekdayZh: string;
  forHolidayId: string;
  forHolidayEn: string;
  forHolidayZh: string;
}

export interface ChinaDayStatusResult {
  date: string;
  status: 'holiday' | 'tiaoxiu_workday' | 'workday' | 'weekend';
  isBusinessDay: boolean;
  isWeekend: boolean;
  holiday?: ChinaHoliday2027;
  makeup?: ChinaTiaoxiuWorkday2027;
}

export interface ChinaBusinessDaysCount {
  totalDays: number;
  businessDays: number;
  holidays: number;
  makeupWorkdays: number;
}

export type DateInput = string | Date;

export declare const CHINA_HOLIDAYS_2027: readonly ChinaHoliday2027[];
export declare const CHINA_MAKEUP_WORKDAYS_2027: readonly ChinaTiaoxiuWorkday2027[];

export declare function toIsoDate(year: number, month: number, day: number): string;
export declare function parseDateInput(date: DateInput): { year: number; month: number; day: number; iso: string };
export declare function parseDateInput(year: number, month: number, day: number): { year: number; month: number; day: number; iso: string };

export declare function getChinaHolidays2027(): ChinaHoliday2027[];
export declare function getTiaoxiuWorkdays2027(): ChinaTiaoxiuWorkday2027[];
export declare function getChinaMakeupWorkdays2027(): ChinaTiaoxiuWorkday2027[];

export declare function isChinaHoliday2027(date: DateInput): boolean;
export declare function isChinaHoliday2027(year: number, month: number, day: number): boolean;

export declare function isTiaoxiuWorkday2027(date: DateInput): boolean;
export declare function isTiaoxiuWorkday2027(year: number, month: number, day: number): boolean;
export declare function isChinaMakeupWorkday2027(date: DateInput): boolean;
export declare function isChinaMakeupWorkday2027(year: number, month: number, day: number): boolean;

export declare function getChinaDayStatus(date: DateInput): ChinaDayStatusResult;
export declare function getChinaDayStatus(year: number, month: number, day: number): ChinaDayStatusResult;

export declare function isChinaBusinessDay(date: DateInput): boolean;
export declare function isChinaBusinessDay(year: number, month: number, day: number): boolean;

export declare function countChinaBusinessDays(startDate: DateInput, endDate: DateInput): ChinaBusinessDaysCount;
export declare function addChinaBusinessDays(startDate: DateInput, businessDaysToAdd: number): string;
