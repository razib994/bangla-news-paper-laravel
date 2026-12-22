import { CalculationMethod, Coordinates, Madhab, PrayerTimes } from 'adhan';
import { toBengaliNumber } from './bengaliNumbers';

// Dhaka; Karachi method with Hanafi asr is the one Bangladesh timetables follow.
const DHAKA = new Coordinates(23.8103, 90.4125);

const hm = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Dhaka', hour: 'numeric', minute: '2-digit', hourCycle: 'h23' });

export function formatClock(h: number, m: number): string {
  const period = h < 6 ? 'ভোর' : h < 11 ? 'সকাল' : h < 15 ? 'দুপুর' : h < 17 ? 'বিকেল' : h < 19 ? 'সন্ধ্যা' : 'রাত';
  return `${toBengaliNumber(h % 12 || 12)}:${toBengaliNumber(String(m).padStart(2, '0'))} ${period}`;
}

const format = (date: Date) => formatClock(...(hm.format(date).split(':').map(Number) as [number, number]));

export function getPrayerTimes(date: Date = new Date()): [string, string][] {
  const params = CalculationMethod.Karachi();
  params.madhab = Madhab.Hanafi;
  const t = new PrayerTimes(DHAKA, date, params);

  return [
    ['ফজর', format(t.fajr)],
    ['জোহর', format(t.dhuhr)],
    ['আসর', format(t.asr)],
    ['মাগরিব', format(t.maghrib)],
    ['এশা', format(t.isha)],
  ];
}
