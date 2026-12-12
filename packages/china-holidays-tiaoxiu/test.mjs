import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

import {
  CHINA_HOLIDAYS_2027,
  CHINA_MAKEUP_WORKDAYS_2027,
  getChinaHolidays2027,
  getTiaoxiuWorkdays2027,
  isChinaHoliday2027,
  isTiaoxiuWorkday2027,
  getChinaDayStatus,
  isChinaBusinessDay,
  countChinaBusinessDays,
  addChinaBusinessDays,
} from './index.js';

const require = createRequire(import.meta.url);
const cjs = require('./index.cjs');

test('2027 schedule contains 7 statutory holidays (29 days) and 5 Tiaoxiu weekend workdays', () => {
  assert.equal(CHINA_HOLIDAYS_2027.length, 7);
  assert.equal(CHINA_MAKEUP_WORKDAYS_2027.length, 5);

  const holidays = getChinaHolidays2027();
  const totalOffDays = holidays.reduce((sum, h) => sum + h.days, 0);
  assert.equal(totalOffDays, 29);

  const tiaoxiu = getTiaoxiuWorkdays2027();
  assert.deepEqual(
    tiaoxiu.map(d => d.date),
    ['2027-01-31', '2027-02-14', '2027-05-08', '2027-09-26', '2027-10-09']
  );
});

test('isChinaBusinessDay, isChinaHoliday2027 & isTiaoxiuWorkday2027 handle ISO, Date, and (y, m, d)', () => {
  // Swapped weekend workdays ARE business days
  assert.equal(isTiaoxiuWorkday2027('2027-01-31'), true);
  assert.equal(isChinaBusinessDay('2027-01-31'), true);
  assert.equal(isChinaBusinessDay(2027, 2, 14), true);
  assert.equal(isChinaBusinessDay(new Date(Date.UTC(2027, 4, 8))), true); // 2027-05-08 Sat
  assert.equal(isChinaBusinessDay('2027-09-26'), true);
  assert.equal(isChinaBusinessDay('2027-10-09'), true);

  // Statutory holidays on weekdays are NOT business days
  assert.equal(isChinaHoliday2027('2027-02-05'), true);
  assert.equal(isChinaBusinessDay('2027-02-05'), false);
  assert.equal(isChinaBusinessDay('2027-06-09'), false); // Dragon Boat Wed
  assert.equal(isChinaBusinessDay('2027-09-15'), false); // Mid-Autumn Wed
  assert.equal(isChinaBusinessDay('2027-10-01'), false);

  // Regular weekends are NOT business days
  assert.equal(isChinaBusinessDay('2027-03-06'), false); // Saturday
  assert.equal(getChinaDayStatus('2027-03-06').status, 'weekend');

  // Regular weekdays ARE business days
  assert.equal(isChinaBusinessDay('2027-03-08'), true); // Monday
  assert.equal(getChinaDayStatus('2027-03-08').status, 'workday');
});

test('countChinaBusinessDays and addChinaBusinessDays accurately cross CNY and Golden Week', () => {
  // 2027-02-04 (Thu) to 2027-02-15 (Mon): Feb 4 + Feb 14 (Sun Tiaoxiu) + Feb 15 = 3 business days
  const cnySpan = countChinaBusinessDays('2027-02-04', '2027-02-15');
  assert.deepEqual(cnySpan, {
    totalDays: 12,
    businessDays: 3,
    holidays: 9,
    makeupWorkdays: 1,
  });

  assert.equal(addChinaBusinessDays('2027-02-04', 0), '2027-02-04');
  assert.equal(addChinaBusinessDays('2027-02-04', 1), '2027-02-14');
  assert.equal(addChinaBusinessDays('2027-02-04', 2), '2027-02-15');

  // National Day 2027: Sep 30 (Thu) + 2 business days -> skips Oct 1-7, counts Oct 8 (Fri) + Oct 9 (Sat Tiaoxiu)
  assert.equal(addChinaBusinessDays('2027-09-30', 2), '2027-10-09');
});

test('Input validation rejects invalid calendar dates and CommonJS mirror matches ESM', () => {
  assert.throws(() => isChinaBusinessDay('2027-02-29'), RangeError);
  assert.throws(() => isChinaBusinessDay('not-a-date'), RangeError);
  assert.throws(() => addChinaBusinessDays('2027-02-04', -1), RangeError);

  assert.equal(cjs.isChinaBusinessDay('2027-01-31'), true);
  assert.equal(cjs.isChinaBusinessDay('2027-02-05'), false);
  assert.equal(cjs.addChinaBusinessDays('2027-02-04', 2), '2027-02-15');
  assert.deepEqual(cjs.countChinaBusinessDays('2027-02-04', '2027-02-15'), {
    totalDays: 12,
    businessDays: 3,
    holidays: 9,
    makeupWorkdays: 1,
  });
});
