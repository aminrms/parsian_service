"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, ClipboardPlus, House, Phone, Search, Wrench } from "lucide-react";
import { site } from "@/lib/site";

const items = [
  { href: "/", label: "خانه", icon: House },
  { href: "/services", label: "خدمات", icon: Wrench },
  { href: "/guides", label: "راهنما", desktopLabel: "راهنمای خطا", icon: BookOpen },
  { href: "/track", label: "پیگیری", icon: Search },
  { href: "/request", label: "درخواست", icon: ClipboardPlus },
];

export function Navigation({ bottom = false }: { bottom?: boolean }) {
  const pathname = usePathname();
  return (
    <nav className={bottom ? "bottom-nav" : "desktop-nav"} aria-label={bottom ? "ناوبری پایین صفحه" : "ناوبری اصلی"}>
      {items.filter(({ href }) => bottom || href !== "/request").map(({ href, label, desktopLabel, icon: Icon }) => {
        const active = pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
        return (
          <NavigationItem key={href} {...{ href, label, desktopLabel, Icon, active, bottom }} />
        );
      })}
    </nav>
  );
}

function NavigationItem({ href, label, desktopLabel, Icon, active, bottom }: {
  href: string;
  label: string;
  desktopLabel?: string;
  Icon: typeof House;
  active: boolean;
  bottom: boolean;
}) {
  const isTracking = bottom && href === "/track";
  const className = [
    active && "active",
    href === "/request" && "nav-request",
    isTracking && "nav-track",
  ].filter(Boolean).join(" ");

  return (
    <>
      <Link href={href} className={className} aria-current={active ? "page" : undefined}>
        {bottom && <span className="nav-icon"><Icon size={20} strokeWidth={1.8} aria-hidden="true" /></span>}
        <span>{bottom ? label : desktopLabel || label}</span>
      </Link>
      {isTracking && (
        <a href={site.telephone} className="nav-contact" aria-label="تماس تلفنی">
          <span className="nav-icon"><Phone size={20} strokeWidth={1.8} aria-hidden="true" /></span>
          <span>تماس</span>
        </a>
      )}
    </>
  );
}
