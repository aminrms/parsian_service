import data from "./error-guides.json";
import type { DeviceKey } from "./services";

const names = [
  ["Samsung", "سامسونگ"], ["LG", "ال‌جی"], ["Bosch", "بوش"], ["Siemens", "زیمنس"],
  ["Beko", "بکو"], ["AEG", "آاگ"], ["Electrolux", "الکترولوکس"], ["Miele", "میله"],
  ["Whirlpool", "ویرپول"], ["Ariston", "آریستون"], ["Daewoo", "دوو"], ["Snowa", "اسنوا"],
  ["Pakshoma", "پاکشوما"], ["G Plus", "جی‌پلاس"], ["X.Vision", "ایکس‌ویژن"], ["Emersun", "امرسان"],
  ["Himalia", "هیمالیا"], ["Electrosteel", "الکترواستیل"], ["Daipo", "دیپوینت"], ["Hisense", "هایسنس"],
  ["Haier", "هایر"], ["Panasonic", "پاناسونیک"], ["Sharp", "شارپ"], ["TCL", "تی‌سی‌ال"],
] as const satisfies readonly (readonly [keyof typeof data, string])[];

export const brands = names.map(([name, label]) => ({
  name,
  label,
  slug: name.toLowerCase().replace(/[ .]+/g, "-"),
}));

export function getErrorGuide(name: keyof typeof data) {
  const guide = data[name];
  return Object.fromEntries(
    Object.entries(guide).map(([device, rows]) => [
      device,
      rows.map(([code, title, cause, check, repair]) => ({ code, title, cause, check, repair })),
    ]),
  ) as Partial<Record<DeviceKey, ErrorEntry[]>>;
}

export type ErrorEntry = { code: string; title: string; cause: string; check: string; repair: string };
