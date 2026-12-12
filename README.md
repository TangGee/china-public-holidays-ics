# China Public Holidays 2027 & Make-Up Workdays (调休) — `.ics` Calendar Feeds & JSON Dataset

Official 2027 China State Council public holiday schedule, **all 5 swapped weekend make-up workdays (`调休` / Tiàoxiū)**, Chinese traditional festivals, 24 Solar Terms, and Lunar 1st/15th (`初一/十五`) days — provided as clean, ad-free **RFC 5545 `.ics` feeds** and a structured **JSON dataset**.

Maintained by **[Lunarli Chinese Perpetual Calendar](https://lunarli.com/)** — featuring an interactive **[2027 China Public Holidays, Trip Crowd Checker & Real Business Days Calculator](https://lunarli.com/china-public-holidays-2027)**.

📖 **Open API  Feed Documentation Site**: [https://tanggee.github.io/china-public-holidays-ics/](https://tanggee.github.io/china-public-holidays-ics/)

---

## One-Click Calendar Subscriptions (`.ics`)

Subscribe in **Apple Calendar**, **Google Calendar**, **Outlook**, or **Thunderbird** using these auto-updated HTTPS URLs:

| Calendar Feed | Live Subscription URL | Events Included |
|---|---|---|
| **2027 China Public Holidays & 5 Make-Up Workdays** | `https://lunarli.com/feeds/china-public-holidays-2027.ics` | 29 official holiday days + 5 swapped working weekends (`调休`) |
| **2027 Chinese Traditional Festivals** | `https://lunarli.com/feeds/chinese-festivals-2027.ics` | Chinese New Year, Lantern, Qingming, Dragon Boat, Qixi, Mid-Autumn, Double Ninth, Laba, etc. |
| **2027 Chinese 24 Solar Terms (二十四节气)** | `https://lunarli.com/feeds/solar-terms-2027.ics` | All 24 astronomical solar terms (Lichun Feb 4, Dongzhi Dec 22, etc.) |
| **2027 Lunar 1st & 15th Days (初一 / 十五)** | `https://lunarli.com/feeds/lunar-1st-15th-2027.ics` | All 25 lunar new-moon & full-moon observance dates |
| **2026–2030 Japan Super Lucky Kaiun Days (5-Year)** | `https://lunarli.com/feeds/japan-kaiun-2026-2030.ics` | 5-year rolling Tenshanichi (天赦日), Super Lucky overlaps & Tsuchinoto-Mi |
| **2026–2030 Korea Son-eomneun-nal Moving Days (5-Year)** | `https://lunarli.com/feeds/korea-son-eomneun-nal-2026-2030.ics` | 5-year rolling Korean moving & wedding lucky days (손없는 날) |
| **All 10 `.ics / webcal://` Feeds Hub** | [`https://lunarli.com/ics-feeds`](https://lunarli.com/ics-feeds) | Complete 5-locale 1-click Apple/Google/Outlook subscription center |

---

## Official 2027 Mainland China Public Holidays (7 Holidays)

| Holiday | Official Dates | Duration | Make-Up Workdays (`调休`) | Travel / Business Impact |
|---|---|---:|---|---|
| **New Year's Day (元旦)** | `2027-01-01` – `2027-01-03` | 3 days | None | Moderate city tourism |
| **Spring Festival / CNY (春节)** | `2027-02-05` – `2027-02-13` | **9 days** | `2027-01-31` (Sun), `2027-02-14` (Sun) | Extreme travel rush (Chunyun) & 6-week factory/logistics slowdown |
| **Qingming Festival (清明节)** | `2027-04-03` – `2027-04-05` | 3 days | None | Spring short-haul travel |
| **Labor Day (劳动节)** | `2027-05-01` – `2027-05-05` | **5 days** | `2027-05-08` (Sat) | Peak domestic tourism surge |
| **Dragon Boat Festival (端午节)** | `2027-06-09` | 1 day | None | Midweek holiday (Wed) |
| **Mid-Autumn Festival (中秋节)** | `2027-09-15` | 1 day | None | Midweek holiday (Wed) |
| **National Day Golden Week (国庆节)** | `2027-10-01` – `2027-10-07` | **7 days** | `2027-09-26` (Sun), `2027-10-09` (Sat) | Extreme nationwide tourist crowds |

### All 5 Make-Up Workdays (`调休`) in 2027
On these 5 weekend dates, Chinese banks, offices, customs brokers, and government agencies operate on **normal weekday schedules**:
- `2027-01-31` (Sunday) — Spring Festival adjustment
- `2027-02-14` (Sunday) — Spring Festival adjustment
- `2027-05-08` (Saturday) — Labor Day adjustment
- `2027-09-26` (Sunday) — National Day adjustment
- `2027-10-09` (Saturday) — National Day adjustment

---

## Live CORS-Enabled JSON API & Local Dataset

Fetch the 2027 schedule directly from Lunarli's zero-auth, CORS-enabled CDN endpoint (`Access-Control-Allow-Origin: *`):

```js
const res = await fetch('https://lunarli.com/feeds/china-public-holidays-2027.json');
const data = await res.json();

console.log(data.holidays.length);       // 7 official 2027 holidays
console.log(data.makeupWorkdays.length); // 5 swapped weekend workdays (tiaoxiu)
```

Or import the bundled dataset from this repository (`data/china-2027-holidays.json`):

```js
import data from './data/china-2027-holidays.json' with { type: 'json' };
```

Includes:
- `holidays`: Official Mainland China 2027 holidays (`start`, `end`, `days`, `crowdLevel`, bilingual tips)
- `makeupWorkdays`: All 5 adjusted weekend working dates
- `regional`: Taiwan, Hong Kong, and Singapore/Malaysia 2027 holiday schedules
- `factoryShutdownTimeline`: 6-week 2027 CNY manufacturing & ocean/air freight timeline

---

## Zero-Dependency JavaScript / TypeScript Package (`packages/china-holidays-tiaoxiu`)

Need `isChinaBusinessDay()`, `countChinaBusinessDays()`, or `addChinaBusinessDays()` in Node.js, Edge Workers, or frontend bundles? See [`packages/china-holidays-tiaoxiu`](./packages/china-holidays-tiaoxiu) (ESM + CommonJS + `.d.ts`).

---

## Interactive Web Tools (Free & Ad-Free)

- **[2027 China Public Holidays, Trip Crowd Checker & Business Days Calculator](https://lunarli.com/china-public-holidays-2027)**
- **[Chinese Zodiac Sign & Element Calculator (Dual CNY & Lichun)](https://lunarli.com/tools/chinese-zodiac)**
- **[East Asian Lunar Calendars Compared (China / TW / HK / SG / JP / KR / VN)](https://lunarli.com/east-asian-lunar-calendars)**
- **[2027 CNY Auspicious Start-Work Dates (开工吉日)](https://lunarli.com/tools/start-work-2027)**
- **[2027 Tai Sui (Grand Duke Jupiter) Clash Checker (犯太岁查询)](https://lunarli.com/tools/tai-sui-2027)**
- **[Lunar-Gregorian Date Converter (1900–2100)](https://lunarli.com/tools/date-calculator)**
- **[Free .ics & webcal:// Calendar Subscription Hub (10 Feeds)](https://lunarli.com/ics-feeds)**
- **[Free Dual-Person BaZi Compatibility & Couple Synastry](https://lunarli.com/tools/bazi-compatibility)** ([한국어 무료 사주 궁합](https://lunarli.com/ko/tools/bazi-compatibility))
- **[2027 Kyusei Kigaku (Nine-Star Ki / 九星気学) Lucky Directions](https://lunarli.com/ja/kyusei-kigaku-2027)**
- **[Free Embeddable Today's Lunar & China Working Status Widgets](https://lunarli.com/tools/widget)** (`/embed/today` & `/embed/china-status`)
- **[Complete 5-Language Site Directory (1,251 Pages)](https://lunarli.com/directory)**
- Editions: [English](https://lunarli.com/) · [简体中文](https://lunarli.com/zh/) · [繁體中文](https://lunarli.com/zh-hant/) · [日本語 (2027中国祝日)](https://lunarli.com/ja/china-holidays-2027) · [한국어 (2027 중국 공휴일)](https://lunarli.com/ko/china-holidays-2027)

---

## License

MIT License — free to use in apps, calendars, HR systems, and travel tools. Attribution to [Lunarli](https://lunarli.com/) is appreciated.
