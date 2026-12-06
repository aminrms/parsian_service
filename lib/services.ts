export const services = [
  {
    key: "washer",
    slug: "washing-machine",
    title: "تعمیر ماشین لباسشویی",
    device: "ماشین لباسشویی",
    short: "لباسشویی",
    description: "رفع مشکلات آبگیری، تخلیه، لرزش و روشن نشدن دستگاه.",
    image: "/images/washer.webp",
    issues: ["تخلیه نشدن آب", "لرزش یا صدای زیاد", "نچرخیدن دیگ", "آبگیری یا روشن نشدن دستگاه"],
  },
  {
    key: "fridge",
    slug: "refrigerator",
    title: "تعمیر یخچال و سایدبای‌ساید",
    device: "یخچال و سایدبای‌ساید",
    short: "یخچال و ساید",
    description: "عیب‌یابی اختلال سرمایش، برفک، نشتی آب و خرابی یخ‌ساز.",
    image: "/images/fridge.webp",
    issues: ["خنک نشدن یخچال", "برفک یا یخ‌زدگی", "نشتی و صدای غیرعادی", "خرابی یخ‌ساز یا آب‌سردکن"],
  },
  {
    key: "dishwasher",
    slug: "dishwasher",
    title: "تعمیر ماشین ظرفشویی",
    device: "ماشین ظرفشویی",
    short: "ظرفشویی",
    description: "بررسی مشکلات شست‌وشو، تخلیه، خشک‌کن و کدهای خطا.",
    image: "/images/dishwasher.webp",
    issues: ["تمیز نشدن ظروف", "باقی ماندن آب در کف", "خشک نشدن ظروف", "نشتی یا نمایش کد خطا"],
  },
] as const;

export const devices = [...services.map(({ device }) => device), "سایر لوازم خانگی"];
export const visitTimes = ["فرقی ندارد", "صبح (۹ تا ۱۲)", "ظهر (۱۲ تا ۱۵)", "عصر (۱۵ تا ۱۹)"];
export type DeviceKey = (typeof services)[number]["key"];
