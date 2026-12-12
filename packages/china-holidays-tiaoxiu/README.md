# china-holidays-tiaoxiu

Zero-dependency Mainland China **2027 State Council public holidays**, **5 swapped Tiàoxiū (调休) weekend make-up workdays**, and **real China business-day calculator** for Node.js, Edge runtimes, and browsers (ESM + CommonJS + TypeScript `.d.ts`).

- **Interactive Web Calculator & Importer Guide**: [https://lunarli.com/china-public-holidays-2027](https://lunarli.com/china-public-holidays-2027)
- **Open CORS JSON API**: [https://lunarli.com/feeds/china-public-holidays-2027.json](https://lunarli.com/feeds/china-public-holidays-2027.json)
- **Apple / Google / Outlook `.ics` Feed**: [https://lunarli.com/feeds/china-public-holidays-2027.ics](https://lunarli.com/feeds/china-public-holidays-2027.ics)
- **Embeddable China Working Status Widget**: [https://lunarli.com/tools/widget](https://lunarli.com/tools/widget)

---

## Why This Package Exists

Standard Mon–Fri business-day libraries miscalculate Mainland China lead times, banking settlement dates, and payroll schedules because China swaps adjacent weekends into **official Tiàoxiū (调休) working days**. In 2027, there are **29 statutory holiday days** across 7 holidays and **5 weekend make-up workdays** (`2027-01-31`, `2027-02-14`, `2027-05-08`, `2027-09-26`, `2027-10-09`) where banks, customs brokers, government agencies, and offices operate on normal weekday schedules.

## Installation

```bash
npm install china-holidays-tiaoxiu
```

## Quick Start (ESM & TypeScript)

```ts
import {
  isChinaBusinessDay,
  countChinaBusinessDays,
  addChinaBusinessDays,
  getChinaHolidays2027,
  getTiaoxiuWorkdays2027,
  getChinaDayStatus,
} from 'china-holidays-tiaoxiu';

// Sunday Jan 31, 2027 is an official Tiàoxiū make-up workday -> true!
isChinaBusinessDay('2027-01-31'); // true

// Friday Feb 5, 2027 is Chinese New Year's Eve (Day 1 of 9-day break) -> false!
isChinaBusinessDay('2027-02-05'); // false

// Count real China working days across the 2027 CNY window:
countChinaBusinessDays('2027-02-04', '2027-02-15');
// => { totalDays: 12, businessDays: 3, holidays: 9, makeupWorkdays: 1 }

// Add 2 China business days to Thursday Feb 4, 2027 (skips Feb 5-13, counts Feb 14 Sun + Feb 15 Mon):
addChinaBusinessDays('2027-02-04', 2); // '2027-02-15'

// Inspect full status metadata for any date:
getChinaDayStatus('2027-02-14');
// => { date: '2027-02-14', status: 'tiaoxiu_workday', isBusinessDay: true, isWeekend: true, makeup: { ... } }
```

CommonJS (`require`) is also supported out of the box:

```js
const { isChinaBusinessDay, countChinaBusinessDays } = require('china-holidays-tiaoxiu');
```

## 2027 Official Mainland China Schedule

| Holiday | Chinese | Dates (Inclusive) | Days | Tiàoxiū Weekend Workdays (调休补班) |
| :--- | :--- | :--- | :---: | :--- |
| New Year's Day | 元旦 | `2027-01-01` – `2027-01-03` | 3 | None |
| Spring Festival (CNY) | 春节 | `2027-02-05` – `2027-02-13` | 9 | `2027-01-31` (Sun), `2027-02-14` (Sun) |
| Qingming Festival | 清明节 | `2027-04-03` – `2027-04-05` | 3 | None |
| Labor Day | 劳动节 | `2027-05-01` – `2027-05-05` | 5 | `2027-05-08` (Sat) |
| Dragon Boat Festival | 端午节 | `2027-06-09` | 1 | None |
| Mid-Autumn Festival | 中秋节 | `2027-09-15` | 1 | None |
| National Day | 国庆节 | `2027-10-01` – `2027-10-07` | 7 | `2027-09-26` (Sun), `2027-10-09` (Sat) |

## Related Tools on Lunarli

- [2027 China Public Holidays, Factory Shutdown Timeline & Crowd Checker](https://lunarli.com/china-public-holidays-2027)
- [2027 CNY Auspicious Start-Work Dates (开工吉日)](https://lunarli.com/tools/start-work-2027)
- [Chinese Lunar Calendar & Daily Huangli Almanac (1900–2100)](https://lunarli.com/)

## License

MIT © [Lunarli](https://lunarli.com)
