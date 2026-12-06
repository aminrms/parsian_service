"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { MessageCircle, Search } from "lucide-react";
import { checkTracking } from "@/app/actions";
import type { TrackingRecord, TrackingState } from "@/lib/request-types";
import { normalizeDigits, site } from "@/lib/site";
import { Input } from "./ui/input";

function readLegacy(code: string): TrackingRecord | undefined {
  if (!/^PS-\d{4}-[A-Z0-9]{1,6}$/.test(code)) return;

  try {
    const record = JSON.parse(localStorage.getItem("parsianServiceRequestsV1") ?? "{}")[code];
    if (typeof record?.device === "string" && typeof record?.createdAt === "string" && Number.isFinite(Date.parse(record.createdAt))) {
      return { code, device: record.device, createdAt: record.createdAt };
    }
  } catch {
    // Older requests may not be available in this browser.
  }
}

export function TrackingForm() {
  const [legacy, setLegacy] = useState<TrackingRecord>();
  const [state, action, pending] = useActionState<TrackingState, FormData>(checkTracking, {}, "/track");
  const oldRecord = state.code === legacy?.code ? legacy : undefined;
  const record = state.record ?? oldRecord;

  return (
    <form action={action} className="panel form-panel" onSubmit={(event) => {
      const code = String(new FormData(event.currentTarget).get("code") ?? "");
      setLegacy(readLegacy(normalizeDigits(code).trim().toUpperCase()));
    }}>
      <label>کد پیگیری<Input name="code" dir="ltr" autoComplete="off" autoCapitalize="characters" spellCheck={false} defaultValue={state.code} placeholder="PS-2026-…" maxLength={60} required /></label>
      <button type="submit" className="button button-primary" disabled={pending}><Search size={18} /> {pending ? "در حال بررسی…" : "بررسی کد"}</button>
      {state.error && <p className="notice error-notice" role="alert">{state.error}</p>}
      {state.missing && !record && <p className="notice" role="status">کد پیدا نشد. برای پیگیری کدهای نسخه قبلی، از مرورگر اصلی یا واتساپ استفاده کنید.</p>}
      {record && (
        <div className="notice track-result" role="status">
          <p>کد: <bdi>{record.code}</bdi></p>
          <p>دستگاه: {record.device}</p>
          <p>تاریخ ثبت: {new Intl.DateTimeFormat("fa-IR", { dateStyle: "long", timeZone: "Asia/Tehran" }).format(new Date(record.createdAt))}</p>
          <p>{oldRecord ? "این کد در نسخه قبلی روی همین مرورگر ساخته شده است." : "کد پیگیری ثبت شده است."} وضعیت دریافت پیام و زمان مراجعه را در واتساپ پیگیری کنید.</p>
        </div>
      )}
      <div className="form-links"><Link href="/request" className="text-link">ثبت درخواست جدید</Link><a className="text-link" href={site.whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={17} /> پیگیری در واتساپ</a></div>
    </form>
  );
}
