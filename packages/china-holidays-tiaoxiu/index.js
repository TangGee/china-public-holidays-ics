/**
 * china-holidays-tiaoxiu
 * Zero-dependency Mainland China 2027 public holidays, Tiaoxiu (调休) make-up workdays,
 * and real China business-day calculator.
 *
 * Interactive Web Calculator & Open Feeds:
 * - Web:  https://lunarli.com/china-public-holidays-2027
 * - JSON: https://lunarli.com/feeds/china-public-holidays-2027.json
 * - ICS:  https://lunarli.com/feeds/china-public-holidays-2027.ics
 */

function pad2(n) {
  return String(n).padStart(2, '0');
}

export function toIsoDate(year, month, day) {
  return `${year}-${pad2(month)}-${pad2(day)}`;
}

/**
 * Normalize a Date, 'YYYY-MM-DD' string, or (year, month, day) triple into { year, month, day, iso }.
 */
export function parseDateInput(dateOrYear, month, day) {
  if (typeof dateOrYear === 'number' && typeof month === 'number' && typeof day === 'number') {
    const dt = new Date(Date.UTC(dateOrYear, month - 1, day));
    if (
      Number.isNaN(dt.getTime()) ||
      dt.getUTCFullYear() !== dateOrYear ||
      dt.getUTCMonth() + 1 !== month ||
      dt.getUTCDate() !== day
    ) {
      throw new RangeError(`Invalid calendar date: ${dateOrYear}-${month}-${day}`);
    }
    return { year: dateOrYear, month, day, iso: toIsoDate(dateOrYear, month, day) };
  }

  if (dateOrYear instanceof Date) {
    if (Number.isNaN(dateOrYear.getTime())) {
      throw new RangeError('Invalid Date instance');
    }
    const y = dateOrYear.getUTCFullYear();
    const m = dateOrYear.getUTCMonth() + 1;
    const d = dateOrYear.getUTCDate();
    return { year: y, month: m, day: d, iso: toIsoDate(y, m, d) };
  }

  if (typeof dateOrYear === 'string') {
    const m = dateOrYear.trim().match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
    if (!m) {
      throw new RangeError(`Expected YYYY-MM-DD date string, got "${dateOrYear}"`);
    }
    return parseDateInput(Number(m[1]), Number(m[2]), Number(m[3]));
  }

  throw new TypeError('Date input must be a YYYY-MM-DD string, Date instance, or (year, month, day) numbers');
}

function expandRange(startIso, endIso) {
  const s = parseDateInput(startIso);
  const e = parseDateInput(endIso);
  const res = [];
  let cur = Date.UTC(s.year, s.month - 1, s.day);
  const end = Date.UTC(e.year, e.month - 1, e.day);
  while (cur <= end) {
    const dt = new Date(cur);
    res.push(toIsoDate(dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate()));
    cur += 86400000;
  }
  return res;
}

export const CHINA_HOLIDAYS_2027 = Object.freeze([
  Object.freeze({
    id: 'new-year-2027',
    nameEn: "New Year's Day",
    nameZh: '元旦',
    start: '2027-01-01',
    end: '2027-01-03',
    days: 3,
    makeupWorkdays: Object.freeze([]),
  }),
  Object.freeze({
    id: 'cny-2027',
    nameEn: 'Spring Festival (Chinese New Year)',
    nameZh: '春节',
    start: '2027-02-05',
    end: '2027-02-13',
    days: 9,
    makeupWorkdays: Object.freeze(['2027-01-31', '2027-02-14']),
  }),
  Object.freeze({
    id: 'qingming-2027',
    nameEn: 'Qingming Festival (Tomb-Sweeping Day)',
    nameZh: '清明节',
    start: '2027-04-03',
    end: '2027-04-05',
    days: 3,
    makeupWorkdays: Object.freeze([]),
  }),
  Object.freeze({
    id: 'labor-day-2027',
    nameEn: 'Labor Day Holiday',
    nameZh: '劳动节',
    start: '2027-05-01',
    end: '2027-05-05',
    days: 5,
    makeupWorkdays: Object.freeze(['2027-05-08']),
  }),
  Object.freeze({
    id: 'dragon-boat-2027',
    nameEn: 'Dragon Boat Festival',
    nameZh: '端午节',
    start: '2027-06-09',
    end: '2027-06-09',
    days: 1,
    makeupWorkdays: Object.freeze([]),
  }),
  Object.freeze({
    id: 'mid-autumn-2027',
    nameEn: 'Mid-Autumn Festival',
    nameZh: '中秋节',
    start: '2027-09-15',
    end: '2027-09-15',
    days: 1,
    makeupWorkdays: Object.freeze([]),
  }),
  Object.freeze({
    id: 'national-day-2027',
    nameEn: 'National Day (Golden Week)',
    nameZh: '国庆节',
    start: '2027-10-01',
    end: '2027-10-07',
    days: 7,
    makeupWorkdays: Object.freeze(['2027-09-26', '2027-10-09']),
  }),
]);

export const CHINA_MAKEUP_WORKDAYS_2027 = Object.freeze([
  Object.freeze({ date: '2027-01-31', weekdayEn: 'Sunday', weekdayZh: '周日', forHolidayId: 'cny-2027', forHolidayEn: 'Spring Festival', forHolidayZh: '春节调休' }),
  Object.freeze({ date: '2027-02-14', weekdayEn: 'Sunday', weekdayZh: '周日', forHolidayId: 'cny-2027', forHolidayEn: 'Spring Festival', forHolidayZh: '春节调休' }),
  Object.freeze({ date: '2027-05-08', weekdayEn: 'Saturday', weekdayZh: '周六', forHolidayId: 'labor-day-2027', forHolidayEn: 'Labor Day', forHolidayZh: '劳动节调休' }),
  Object.freeze({ date: '2027-09-26', weekdayEn: 'Sunday', weekdayZh: '周日', forHolidayId: 'national-day-2027', forHolidayEn: 'National Day', forHolidayZh: '国庆节调休' }),
  Object.freeze({ date: '2027-10-09', weekdayEn: 'Saturday', weekdayZh: '周六', forHolidayId: 'national-day-2027', forHolidayEn: 'National Day', forHolidayZh: '国庆节调休' }),
]);

const HOLIDAY_MAP_2027 = new Map();
for (const h of CHINA_HOLIDAYS_2027) {
  for (const iso of expandRange(h.start, h.end)) {
    HOLIDAY_MAP_2027.set(iso, h);
  }
}

const MAKEUP_MAP_2027 = new Map();
for (const m of CHINA_MAKEUP_WORKDAYS_2027) {
  MAKEUP_MAP_2027.set(m.date, m);
}

export function getChinaHolidays2027() {
  return CHINA_HOLIDAYS_2027.map(h => ({ ...h, makeupWorkdays: [...h.makeupWorkdays] }));
}

export function getTiaoxiuWorkdays2027() {
  return CHINA_MAKEUP_WORKDAYS_2027.map(m => ({ ...m }));
}

export const getChinaMakeupWorkdays2027 = getTiaoxiuWorkdays2027;

export function isChinaHoliday2027(dateOrYear, month, day) {
  const { iso } = parseDateInput(dateOrYear, month, day);
  return HOLIDAY_MAP_2027.has(iso);
}

export function isTiaoxiuWorkday2027(dateOrYear, month, day) {
  const { iso } = parseDateInput(dateOrYear, month, day);
  return MAKEUP_MAP_2027.has(iso);
}

export const isChinaMakeupWorkday2027 = isTiaoxiuWorkday2027;

export function getChinaDayStatus(dateOrYear, month, day) {
  const { year, month: m, day: d, iso } = parseDateInput(dateOrYear, month, day);
  const dow = new Date(Date.UTC(year, m - 1, d)).getUTCDay();
  const isWeekend = dow === 0 || dow === 6;

  if (HOLIDAY_MAP_2027.has(iso)) {
    const holiday = HOLIDAY_MAP_2027.get(iso);
    return { date: iso, status: 'holiday', isBusinessDay: false, isWeekend, holiday };
  }
  if (MAKEUP_MAP_2027.has(iso)) {
    const makeup = MAKEUP_MAP_2027.get(iso);
    return { date: iso, status: 'tiaoxiu_workday', isBusinessDay: true, isWeekend, makeup };
  }
  return {
    date: iso,
    status: isWeekend ? 'weekend' : 'workday',
    isBusinessDay: !isWeekend,
    isWeekend,
  };
}

export function isChinaBusinessDay(dateOrYear, month, day) {
  return getChinaDayStatus(dateOrYear, month, day).isBusinessDay;
}

export function countChinaBusinessDays(startDate, endDate) {
  const s = parseDateInput(startDate);
  const e = parseDateInput(endDate);
  let cur = Date.UTC(s.year, s.month - 1, s.day);
  const end = Date.UTC(e.year, e.month - 1, e.day);
  if (cur > end) {
    return { totalDays: 0, businessDays: 0, holidays: 0, makeupWorkdays: 0 };
  }

  let totalDays = 0;
  let businessDays = 0;
  let holidays = 0;
  let makeupWorkdays = 0;

  while (cur <= end) {
    const dt = new Date(cur);
    const info = getChinaDayStatus(dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate());
    totalDays++;
    if (info.status === 'holiday') holidays++;
    if (info.status === 'tiaoxiu_workday') makeupWorkdays++;
    if (info.isBusinessDay) businessDays++;
    cur += 86400000;
  }

  return { totalDays, businessDays, holidays, makeupWorkdays };
}

export function addChinaBusinessDays(startDate, businessDaysToAdd) {
  const s = parseDateInput(startDate);
  const n = Number(businessDaysToAdd);
  if (!Number.isInteger(n) || n < 0) {
    throw new RangeError(`businessDaysToAdd must be a non-negative integer, got ${businessDaysToAdd}`);
  }
  let cur = Date.UTC(s.year, s.month - 1, s.day);
  let remaining = n;
  while (remaining > 0) {
    cur += 86400000;
    const dt = new Date(cur);
    if (isChinaBusinessDay(dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate())) {
      remaining--;
    }
  }
  const res = new Date(cur);
  return toIsoDate(res.getUTCFullYear(), res.getUTCMonth() + 1, res.getUTCDate());
}
