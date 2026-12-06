import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowUpLeft, BookOpen, ClipboardList, MapPin, MessageCircle, Phone, Plus, ShieldCheck, Wrench } from "lucide-react";
import { ServiceCards } from "@/components/service-cards";
import { areas, faqs, site } from "@/lib/site";

const benefits = [
  { icon: ClipboardList, title: "هزینه شفاف", description: "شرح ایراد و هزینه پیشنهادی قبل از شروع تعمیر با شما هماهنگ می‌شود." },
  { icon: Phone, title: "ارتباط مستقیم", description: "برای هماهنگی تماس بگیرید یا جزئیات خرابی را در واتساپ بفرستید." },
  { icon: ShieldCheck, title: "شرایط روشن ضمانت", description: "در صورت ارائه ضمانت، شرایط و مدت آن پیش از تعمیر اعلام و در فاکتور ثبت می‌شود." },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy mount">
            <p className="eyebrow location"><MapPin size={16} /> کرج و سراسر استان البرز</p>
            <h1>تعمیر تخصصی<br />لوازم خانگی <em>در البرز</em></h1>
            <p className="hero-description">تعمیر و عیب‌یابی ماشین لباسشویی، یخچال و سایدبای‌ساید و ماشین ظرفشویی از برندهای ایرانی و خارجی.</p>
            <div className="button-row">
              <Link href="/request" className="button button-primary"><ClipboardList size={20} />ثبت درخواست تعمیر <ArrowLeft size={18} /></Link>
              <a href={site.telephone} className="button button-secondary"><Phone size={18} />تماس مستقیم</a>
            </div>
            <a className="hero-whatsapp" href={site.whatsapp} target="_blank" rel="noopener noreferrer" aria-describedby="whatsapp-destination">
              <span className="hero-whatsapp-icon"><MessageCircle size={21} aria-hidden="true" /></span>
              <span><strong>گفت‌وگو در واتساپ</strong><small>ارسال پیام و عکس دستگاه</small></span>
              <ArrowUpLeft className="hero-whatsapp-arrow" size={17} aria-hidden="true" />
            </a>
            <span className="sr-only" id="whatsapp-destination">در زبانه جدید باز می‌شود</span>
          </div>
          <div className="hero-visual mount delay-1">
            <div className="hero-photo">
              <Image src="/images/workshop.webp" fill sizes="(max-width: 760px) 95vw, 54vw" alt="تعمیرکار در کنار لباسشویی، یخچال و ظرفشویی" preload />
            </div>
            <div className="hero-photo-label"><span><Wrench size={20} /></span><div><strong>پارسیان سرویس</strong><small>تعمیرات لوازم خانگی</small></div></div>
          </div>
        </div>
      </section>

      <section className="container section services-section" id="services">
        <div className="section-heading reveal">
          <div><p className="eyebrow"><span /> خدمات ما</p><h2>چه دستگاهی نیاز به تعمیر دارد؟</h2></div>
          <Link href="/services" className="text-link">همه خدمات <ArrowLeft size={18} /></Link>
        </div>
        <ServiceCards />
      </section>

      <section className="container section" id="why-us">
        <div className="section-heading reveal"><div><p className="eyebrow"><span /> فرآیند تعمیر</p><h2>چرا پارسیان سرویس؟</h2></div></div>
        <div className="benefit-grid" id="trust">{benefits.map(({ icon: Icon, title, description }, index) => (
          <article className={`panel benefit reveal delay-${index}`} key={title}>
            <span className="tile-icon"><Icon size={22} /></span><h3>{title}</h3><p>{description}</p>
          </article>
        ))}</div>
      </section>

      <section className="container section dual-section">
        <div className="coverage-panel reveal" id="coverage">
          <span className="tile-icon"><MapPin size={23} /></span>
          <h2>محدوده سرویس‌دهی</h2>
          <p>هنگام ثبت درخواست، شهر و محدوده خود را اعلام کنید تا امکان و زمان مراجعه هماهنگ شود.</p>
          <ul className="chips">{areas.map((area) => <li key={area}>{area}</li>)}</ul>
        </div>
        <div className="guide-callout panel reveal delay-1" id="brands">
          <span className="tile-icon"><BookOpen size={23} /></span>
          <h2>راهنمای کدهای خطا</h2>
          <p>برند و نوع دستگاه را انتخاب کنید تا معنی کد نمایش‌داده‌شده و بررسی‌های اولیه را ببینید.</p>
          <Link href="/guides" className="text-link">جست‌وجو در راهنمای خطا <ArrowLeft size={18} /></Link>
        </div>
      </section>

      <section className="container section faq-section" id="faq">
        <div className="section-heading reveal"><div><p className="eyebrow"><span /> پیش از ثبت درخواست</p><h2>سوالات متداول</h2></div><ArrowDown className="section-arrow" aria-hidden="true" size={24} /></div>
        <div className="faq-list">{faqs.map(([question, answer]) => (
          <details className="panel reveal" key={question}><summary>{question}<Plus size={20} /></summary><p>{answer}</p></details>
        ))}</div>
      </section>

      <section className="container section">
        <div className="cta-panel reveal" id="contact">
          <div><h2>برای هماهنگی تعمیر آماده‌اید؟</h2><p>نوع دستگاه و شرح خرابی را در فرم درخواست وارد کنید.</p></div>
          <Link id="requestForm" href="/request" className="button button-primary">ثبت درخواست <ArrowLeft size={18} /></Link>
          <Link id="tracking" href="/track" className="button button-secondary">پیگیری درخواست</Link>
        </div>
      </section>
    </>
  );
}
