import { MapPin, MessageCircle, Phone } from "lucide-react";
import { RequestForm } from "@/components/request-form";
import { Breadcrumb } from "@/components/site-shell";
import { pageMetadata } from "@/lib/seo";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export const metadata = pageMetadata("ثبت درخواست تعمیر لوازم خانگی", "برای تعمیر لباسشویی، یخچال یا ظرفشویی در البرز درخواست ثبت کنید و مراحل هماهنگی را در واتساپ انجام دهید.", "/request");

export default async function RequestPage({ searchParams }: { searchParams: Promise<{ device?: string | string[] }> }) {
  const { device } = await searchParams;
  const defaultDevice = services.find(({ key }) => key === device)?.device;

  return (
    <div className="container page">
      <Breadcrumb items={[{ label: "ثبت درخواست" }]} />
      <header className="page-heading mount"><h1>ثبت درخواست تعمیر</h1><p>مشخصات دستگاه را وارد کنید تا کد پیگیری و پیام آماده برای واتساپ دریافت کنید.</p></header>
      <div className="detail-grid mount delay-1">
        <RequestForm key={defaultDevice || "request"} defaultDevice={defaultDevice} />
        <aside className="panel service-aside contact-aside">
          <h2>راه‌های ارتباطی</h2>
          <a href={site.telephone}><Phone size={20} /><bdi>{site.displayPhone}</bdi></a>
          <a href={site.whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={20} /> گفت‌وگو در واتساپ</a>
          <p><MapPin size={19} /> کرج و سراسر استان البرز</p>
        </aside>
      </div>
    </div>
  );
}
