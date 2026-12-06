"use server";

import { findRequest, storeRequest } from "@/lib/request-store";
import type { RequestFields, RequestState, TrackingState } from "@/lib/request-types";
import { devices, visitTimes } from "@/lib/services";
import { normalizeDigits, site } from "@/lib/site";

const limits = { name: 90, phone: 30, device: 50, brand: 80, model: 80, city: 80, visitTime: 30, problem: 700 };

export async function registerRequest(_previous: RequestState, data: FormData): Promise<RequestState> {
  const fields = Object.keys(limits) as (keyof RequestFields)[];
  const submitted = fields.map((field) => {
    const value = data.get(field);
    return [field, typeof value === "string" ? value.trim() : ""] as const;
  });
  const values = Object.fromEntries(submitted.map(([key, value]) => [key, value.slice(0, limits[key])])) as RequestFields;

  if (submitted.some(([key, value]) => value.length > limits[key])) {
    return { values, error: "لطفاً اطلاعات را در محدوده مجاز هر فیلد وارد کنید." };
  }

  const phone = normalizeDigits(values.phone).replace(/[\s-]/g, "");
  if (!/^09\d{9}$/.test(phone)) {
    return { values, error: "شماره موبایل ۱۱ رقمی با ۰۹ وارد کنید." };
  }
  if (!values.name || !values.city || !devices.includes(values.device)) {
    return { values, error: "نام، نوع دستگاه و شهر را وارد کنید." };
  }

  let code: string;
  try {
    code = storeRequest(values.device);
  } catch (error) {
    console.error("Could not save request tracking", error);
    return { values, error: "ثبت کد پیگیری انجام نشد. دوباره تلاش کنید یا تلفنی با ما تماس بگیرید." };
  }

  const message = [
    "سلام، برای تعمیر لوازم خانگی درخواست دارم.",
    `کد پیگیری: ${code}`,
    `نام: ${values.name}`,
    `شماره تماس: ${phone}`,
    `نوع دستگاه: ${values.device}`,
    `برند: ${values.brand || "اعلام نشده"}`,
    `مدل: ${values.model || "اعلام نشده"}`,
    `شهر: ${values.city}`,
    `زمان مناسب تماس: ${visitTimes.includes(values.visitTime) ? values.visitTime : visitTimes[0]}`,
    `شرح خرابی: ${values.problem || "اعلام نشده"}`,
  ].join("\n");

  return { code, whatsapp: `${site.whatsapp}?text=${encodeURIComponent(message)}` };
}

export async function checkTracking(_previous: TrackingState, data: FormData): Promise<TrackingState> {
  const code = normalizeDigits(String(data.get("code") ?? "")).trim().toUpperCase().slice(0, 60);
  if (!/^PS-\d{4}-(?:[A-F0-9]{24}|[A-Z0-9]{1,6})$/.test(code)) {
    return { code, error: "کد پیگیری را کامل وارد کنید." };
  }

  if (/^PS-\d{4}-[A-Z0-9]{1,6}$/.test(code)) return { code, missing: true };

  try {
    const record = findRequest(code);
    return record ? { code, record } : { code, missing: true };
  } catch (error) {
    console.error("Could not look up request tracking", error);
    return { code, error: "بررسی کد پیگیری ممکن نشد. لطفاً دوباره تلاش کنید." };
  }
}
