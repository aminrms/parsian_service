import Link from "next/link";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { Breadcrumb } from "@/components/site-shell";
import { brands } from "@/lib/guides";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

const title = "راهنمای کدهای خطای لوازم خانگی";
const description = "راهنمای معنی کدهای خطای لباسشویی، یخچال و ظرفشویی از برندهای ایرانی و خارجی.";

export const metadata = pageMetadata(title, description, "/guides");

export default function Guides() {
  return (
    <div className="container page">
      <Breadcrumb items={[{ label: "راهنمای خطا" }]} />
      <header className="page-heading mount"><h1>{title}</h1><p>برای مشاهده کدهای خطا، برند دستگاه خود را انتخاب کنید.</p></header>
      <ul className="brand-grid">{brands.map(({ name, label, slug }, index) => (
        <li key={slug} className={`reveal delay-${index % 3}`}>
          <Link className="panel brand-card" href={`/guides/${slug}`}><span><strong>{label}</strong><small dir="ltr">{name}</small></span><ArrowLeft size={18} /></Link>
        </li>
      ))}</ul>
      <div className="panel compact-cta reveal">
        <p>برای سایر برندها، کد و مدل دستگاه را در واتساپ بفرستید.</p>
        <a className="text-link" href={site.whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={19} /> ارسال پیام</a>
      </div>
    </div>
  );
}
