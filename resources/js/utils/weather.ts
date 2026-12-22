import { useEffect, useState } from 'react';
import { formatClock } from './prayerTimes';
import { toBengaliNumber } from './bengaliNumbers';

export interface Weather {
  temp: string;
  description: string;
  humidity: string;
  wind: string;
  rain: string;
  sunset: string;
}

const URL =
  'https://api.open-meteo.com/v1/forecast?latitude=23.8103&longitude=90.4125&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&daily=precipitation_probability_max,sunset&timezone=Asia%2FDhaka&forecast_days=1';
const CACHE_KEY = 'dhaka_weather';
const CACHE_MS = 30 * 60 * 1000;

// WMO weather codes -> Bangla
function describe(code: number): string {
  if (code === 0) return 'আকাশ পরিষ্কার';
  if (code <= 2) return 'আংশিক মেঘলা';
  if (code === 3) return 'মেঘলা আকাশ';
  if (code <= 48) return 'কুয়াশাচ্ছন্ন';
  if (code <= 57) return 'গুঁড়ি গুঁড়ি বৃষ্টি';
  if (code <= 67 || (code >= 80 && code <= 82)) return 'বৃষ্টি';
  if (code <= 77) return 'তুষারপাত';
  if (code >= 95) return 'বজ্রসহ বৃষ্টি';
  return 'বৃষ্টি';
}

async function load(): Promise<Weather> {
  const d = await (await fetch(URL)).json();
  const [h, m] = String(d.daily.sunset[0]).split('T')[1].split(':').map(Number);
  return {
    temp: toBengaliNumber(Math.round(d.current.temperature_2m)),
    description: describe(d.current.weather_code),
    humidity: `${toBengaliNumber(d.current.relative_humidity_2m)}%`,
    wind: `${toBengaliNumber(Math.round(d.current.wind_speed_10m))} কিমি/ঘণ্টা`,
    rain: `${toBengaliNumber(d.daily.precipitation_probability_max[0] ?? 0)}%`,
    sunset: formatClock(h, m),
  };
}

/** Live Dhaka weather (Open-Meteo, no key). Cached 30 min per browser tab; null while loading or if the request fails. */
export function useDhakaWeather(): Weather | null {
  const [weather, setWeather] = useState<Weather | null>(null);

  useEffect(() => {
    const cached = sessionStorage.getItem(CACHE_KEY);
    if (cached) {
      const { at, data } = JSON.parse(cached);
      if (Date.now() - at < CACHE_MS) {
        setWeather(data);
        return;
      }
    }
    load()
      .then((data) => {
        setWeather(data);
        sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), data }));
      })
      .catch(() => undefined);
  }, []);

  return weather;
}
