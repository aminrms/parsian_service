import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen, Check, Phone } from "lucide-react";
import articles from "@/lib/appliance-articles.json";
import { services } from "@/lib/services";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { Breadcrumb } from "@/components/site-shell";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
const references = {
  washer: { label: "راهنمای ماشین لباسشویی Whirlpool", href: "https://homedelivery.whirlpoolcorp.com/blog/washers-and-dryers/how-does-a-washing-machine-work.html" },
  fridge: { label: "راهنمای نگهداری یخچال LG", href: "https://www.lg.com/us/support/help-library" },
  dishwasher: { label: "راهنمای ماشین ظرفشویی Bosch", href: "https://www.bosch-home.com/us/owner-support/get-support/support-selfhelp-dishwasher-not-cleaning-dishes" },
};

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((service) => service.slug === slug);
  if (!service) notFound();
  return pageMetadata(`${service.title} در البرز`, service.description, `/services/${slug}`);
}

export default async function Service({ params }: Props) {
  const { slug } = await params;
  const service = services.find((service) => service.slug === slug);
  if (!service) notFound();

  const article = articles[service.key];
  const reference = references[service.key];

  return (
    <div className="container page">
      <Breadcrumb items={[{ label: "خدمات", href: "/services" }, { label: service.title }]} />
      <div className="detail-hero mount">
        <div className="page-heading">
          <h1>{service.title} در البرز</h1><p>{service.description}</p>
          <div className="button-row">
            <Link href={`/request?device=${service.key}`} className="button button-primary">درخواست تعمیر <ArrowLeft size={18} /></Link>
            <a href={site.telephone} className="button button-secondary"><Phone size={18} /> تماس مستقیم</a>
          </div>
        </div>
        <div className={`detail-photo photo-${service.key}`}><Image src={service.image} alt={service.device} fill sizes="(max-width: 760px) 90vw, 350px" /></div>
      </div>
      <div className="detail-grid">
        <article className="panel article reveal">
          <h2>{article.title}</h2><p className="article-lead">{article.lead}</p>
          {/* This markup was extracted from the supplied document and contains only editorial HTML. */}
          <div className="article-content" dangerouslySetInnerHTML={{ __html: article.html }} />
          <p><a className="text-link" href={reference.href} target="_blank" rel="noopener noreferrer">{reference.label} <ArrowLeft size={17} /></a></p>
        </article>
        <aside className="panel service-aside reveal delay-1">
          <h2>ایرادهای رایج</h2>
          <ul>{service.issues.map((issue) => <li key={issue}><Check size={17} />{issue}</li>)}</ul>
          <Link href="/guides" className="text-link"><BookOpen size={18} /> راهنمای کدهای خطا</Link>
        </aside>
      </div>
    </div>
  );
}
