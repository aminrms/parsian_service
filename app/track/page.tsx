import { TrackingForm } from "@/components/tracking-form";
import { Breadcrumb } from "@/components/site-shell";
import { pageMetadata } from "@/lib/seo";

export const metadata = {
  ...pageMetadata("پیگیری درخواست تعمیر", "کد پیگیری درخواست تعمیر پارسیان سرویس را بررسی کنید.", "/track"),
  robots: { index: false, follow: true },
};

export default function TrackingPage() {
  return (
    <div className="container page narrow-page">
      <Breadcrumb items={[{ label: "پیگیری درخواست" }]} />
      <header className="page-heading mount"><h1>پیگیری درخواست تعمیر</h1><p>کدی را وارد کنید که پس از تکمیل فرم درخواست دریافت کردید.</p></header>
      <div className="mount delay-1"><TrackingForm /></div>
    </div>
  );
}
