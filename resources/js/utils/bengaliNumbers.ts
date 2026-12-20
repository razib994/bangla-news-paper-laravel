const bengaliDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

export function toBengaliNumber(num: number | string): string {
  return String(num).replace(/\d/g, (digit) => bengaliDigits[Number(digit)] || digit);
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

  return {
    gregorian: `${dayName}, ${dateNum} ${monthName} ${yearNum}`,
    bangla: '৯ আশ্বিন ১৪৩৩ বঙ্গাব্দ',
    hijri: '১২ রবিউল আউয়াল ১৪৪৮ হিজরি'
  };
}
