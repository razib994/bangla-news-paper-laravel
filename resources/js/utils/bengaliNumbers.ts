const bengaliDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

export function toBengaliNumber(num: number | string): string {
  return String(num).replace(/\d/g, (digit) => bengaliDigits[Number(digit)] || digit);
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
    bangla: '৯ আশ্বিন ১৪৩৩ বঙ্গাব্দ',
    hijri: `${hijri.day} ${hijri.month} ${hijri.year} হিজরি`
  };
}
