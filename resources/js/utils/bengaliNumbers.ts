const bengaliDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

export function toBengaliNumber(num: number | string): string {
  return String(num).replace(/\d/g, (digit) => bengaliDigits[Number(digit)] || digit);
}

// Bangladesh revised Bangla calendar: year starts 14 April; first five months 31 days, then 30, Falgun 31 when it holds a Gregorian leap day.
const BANGLA_MONTHS = ['বৈশাখ', 'জ্যৈষ্ঠ', 'আষাঢ়', 'শ্রাবণ', 'ভাদ্র', 'আশ্বিন', 'কার্তিক', 'অগ্রহায়ণ', 'পৌষ', 'মাঘ', 'ফাল্গুন', 'চৈত্র'];

export function getBanglaDate(date: Date): string {
  const day = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  const startYear = day >= Date.UTC(date.getFullYear(), 3, 14) ? date.getFullYear() : date.getFullYear() - 1;
  const falgunLeap = new Date(startYear + 1, 1, 29).getMonth() === 1;
  const lengths = [31, 31, 31, 31, 31, 30, 30, 30, 30, 30, falgunLeap ? 31 : 30, 30];

  let left = Math.round((day - Date.UTC(startYear, 3, 14)) / 864e5);
  let month = 0;
  while (left >= lengths[month]) left -= lengths[month++];

  return `${toBengaliNumber(left + 1)} ${BANGLA_MONTHS[month]} ${toBengaliNumber(startYear - 593)} বঙ্গাব্দ`;
}

// shortcut: Umm al-Qura minus one day to match Bangladesh moon sighting, can be off by a day; add an admin offset if editors need to correct it.
const hijriFormat = new Intl.DateTimeFormat('bn-BD-u-ca-islamic-umalqura', { day: 'numeric', month: 'long', year: 'numeric' });

export function getHijriDate(date: Date): { day: string; month: string; year: string } {
  const previous = new Date(date.getFullYear(), date.getMonth(), date.getDate() - 1, 12);
  const parts = hijriFormat.formatToParts(previous);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  return { day: get('day'), month: get('month'), year: get('year') };
}

export function getFormattedBengaliDate(): {
  gregorian: string;
  bangla: string;
  hijri: string;
} {
  const days = ['রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার', 'শুক্রবার', 'শনিবার'];
  const months = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'];
  
  const now = new Date();
  const dayName = days[now.getDay()];
  const dateNum = toBengaliNumber(now.getDate());
  const monthName = months[now.getMonth()];
  const yearNum = toBengaliNumber(now.getFullYear());
  const hijri = getHijriDate(now);

  return {
    gregorian: `${dayName}, ${dateNum} ${monthName} ${yearNum}`,
    bangla: getBanglaDate(now),
    hijri: `${hijri.day} ${hijri.month} ${hijri.year} হিজরি`
  };
}
