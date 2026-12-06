import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ChevronLeft, MapPin, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { Navigation } from "./navigation";
import { ThemeSwitch } from "./theme-switch";

function Brand() {
  return (
    <Link href="/" className="brand">
      <Image src="/icon.svg" width={46} height={46} alt="" unoptimized />
      <span><strong>{site.name}</strong><small>تعمیرات لوازم خانگی</small></span>
    </Link>
  );
}

export function Header() {
  return (
    <header className="site-header">
      <div className="container header-content">
        <Brand />
        <Navigation />
        <div className="header-actions">
          <ThemeSwitch />
          <Link href="/request" className="button button-primary header-request">ثبت درخواست <ArrowLeft size={17} /></Link>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <Brand />
        <p><MapPin size={17} /> تعمیر لوازم خانگی در استان البرز</p>
        <a href={site.telephone}><Phone size={17} /> <bdi>{site.displayPhone}</bdi></a>
      </div>
      <div className="container footer-bottom">
        <small>© پارسیان سرویس</small>
        <div><Link href="/#faq">سوالات متداول</Link><Link href="/request">تماس با ما</Link></div>
      </div>
    </footer>
  );
}

export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav className="crumbs" aria-label="مسیر صفحه">
      <Link href="/">خانه</Link>
      {items.map(({ href, label }) => (
        <span key={label}><ChevronLeft size={14} />{href ? <Link href={href}>{label}</Link> : <span aria-current="page">{label}</span>}</span>
      ))}
    </nav>
  );
}
