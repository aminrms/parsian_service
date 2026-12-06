import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { Breadcrumb } from "@/components/site-shell";
import { ErrorBrowser } from "@/components/error-browser";
import { brands, getErrorGuide } from "@/lib/guides";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

type Props = { params: Promise<{ brand: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return brands.map(({ slug }) => ({ brand: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { brand } = await params;
  const item = brands.find(({ slug }) => slug === brand);
  if (!item) notFound();
  return pageMetadata(
    `راهنمای کدهای خطای ${item.label}`,
    `معنی کدهای خطای لوازم خانگی ${item.label}، علت‌های احتمالی و بررسی‌های اولیه.`,
    `/guides/${brand}`,
  );
}

export default async function BrandGuide({ params }: Props) {
  const { brand } = await params;
  const item = brands.find(({ slug }) => slug === brand);
  if (!item) notFound();

  return (
    <div className="container page narrow-page">
      <Breadcrumb items={[{ label: "راهنمای خطا", href: "/guides" }, { label: item.label }]} />
      <header className="page-heading mount"><h1>راهنمای کدهای خطای {item.label}</h1><p>نوع دستگاه و کد روی نمایشگر را انتخاب یا جست‌وجو کنید.</p></header>
      <ErrorBrowser key={item.slug} guide={getErrorGuide(item.name)} />
      <div className="panel compact-cta reveal">
        <p>معنی کدها ممکن است بین مدل‌ها متفاوت باشد. شماره مدل و کد را از روی دستگاه یادداشت کنید و از باز کردن پنل برق یا قطعات داخلی خودداری کنید.</p>
        <a className="text-link" href={site.whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={19} /> ارسال کد در واتساپ</a>
      </div>
    </div>
  );
}
