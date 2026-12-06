"use client";

import { useActionState, useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowLeft, CircleCheck, MessageCircle } from "lucide-react";
import { registerRequest } from "@/app/actions";
import { devices, visitTimes } from "@/lib/services";
import { RequestSelect } from "./request-select";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";

export function RequestForm({ defaultDevice }: { defaultDevice?: string }) {
  const [state, action, pending] = useActionState(registerRequest, {}, "/request");
  const confirmation = useRef<HTMLHeadingElement>(null);
  const values = state.values;

  useEffect(() => {
    if (state.code) confirmation.current?.focus();
  }, [state.code]);

  if (state.code && state.whatsapp) {
    return (
      <div className="panel form-panel mount">
        <span className="tile-icon"><CircleCheck size={23} /></span>
        <h2 ref={confirmation} tabIndex={-1}>کد پیگیری شما آماده است</h2>
        <p>کد را نگه دارید و پیام آماده‌شده را در واتساپ ارسال کنید تا پارسیان سرویس برای هماهنگی تعمیر با شما تماس بگیرد.</p>
        <p className="tracking-code" dir="ltr" role="status">{state.code}</p>
        <div className="button-row">
          <a className="button button-primary" href={state.whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={19} /> باز کردن واتساپ</a>
          <Link className="button button-secondary" href="/track">پیگیری درخواست</Link>
        </div>
      </div>
    );
  }

  return (
    <form action={action} className="panel form-panel" aria-label="فرم درخواست تعمیر">
      <div className="form-grid">
        <label>نام و نام خانوادگی<Input name="name" autoComplete="name" defaultValue={values?.name} placeholder="نام شما" maxLength={90} required /></label>
        <label>شماره موبایل<Input name="phone" type="tel" dir="ltr" autoComplete="tel" defaultValue={values?.phone} placeholder="09123456789" maxLength={30} required /></label>
        <div className="form-field">
          <label htmlFor="request-device">نوع دستگاه</label>
          <RequestSelect key={values?.device || defaultDevice} id="request-device" name="device" options={devices} defaultValue={values?.device || defaultDevice} required />
        </div>
        <label>شهر در استان البرز<Input name="city" autoComplete="address-level2" defaultValue={values?.city} placeholder="مثلاً کرج یا فردیس" maxLength={80} required /></label>
        <label>برند دستگاه <small>اختیاری</small><Input name="brand" defaultValue={values?.brand} placeholder="مثلاً سامسونگ" maxLength={80} /></label>
        <label>مدل دستگاه <small>اختیاری</small><Input name="model" dir="auto" defaultValue={values?.model} placeholder="شماره مدل روی دستگاه" maxLength={80} /></label>
        <div className="form-wide form-field">
          <label htmlFor="request-time">زمان مناسب برای تماس</label>
          <RequestSelect key={values?.visitTime || visitTimes[0]} id="request-time" name="visitTime" options={visitTimes} defaultValue={values?.visitTime || visitTimes[0]} />
        </div>
        <label className="form-wide">شرح خرابی <small>اختیاری</small><Textarea name="problem" defaultValue={values?.problem} rows={4} maxLength={700} placeholder="مشکل یا کد خطای دستگاه را وارد کنید." /></label>
      </div>
      {state.error && <p className="notice error-notice" role="alert">{state.error}</p>}
      <p className="form-note">بعد از دریافت کد پیگیری، پیام را در واتساپ ارسال کنید تا درخواست به دست ما برسد.</p>
      <button disabled={pending} className="button button-primary" type="submit">{pending ? "در حال ثبت…" : "دریافت کد و آماده‌سازی پیام"} <ArrowLeft size={18} /></button>
    </form>
  );
}
