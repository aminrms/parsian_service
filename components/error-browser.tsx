"use client";

import { useState } from "react";
import { Plus, Search } from "lucide-react";
import { services, type DeviceKey } from "@/lib/services";
import type { ErrorEntry } from "@/lib/guides";
import { normalizeDigits } from "@/lib/site";
import { Input } from "./ui/input";

export function ErrorBrowser({ guide }: { guide: Partial<Record<DeviceKey, ErrorEntry[]>> }) {
  const [device, setDevice] = useState<DeviceKey | "all">("all");
  const [search, setSearch] = useState("");
  const query = normalizeDigits(search.trim()).toLowerCase();
  const groups = services
    .filter(({ key }) => device === "all" || key === device)
    .map((service) => ({
      ...service,
      rows: (guide[service.key] ?? []).filter(({ code, title }) => `${code} ${title}`.toLowerCase().includes(query)),
    }));
  const hasResults = groups.some(({ rows }) => rows.length > 0);

  return (
    <section className="error-browser mount">
      <div className="filter-bar panel">
        <div className="filter-options" role="group" aria-label="نوع دستگاه">
          <button type="button" aria-pressed={device === "all"} onClick={() => setDevice("all")}>همه دستگاه‌ها</button>
          {services.map(({ key, short }) => <button key={key} type="button" aria-pressed={device === key} onClick={() => setDevice(key)}>{short}</button>)}
        </div>
        <label className="search-field"><Search size={20} /><Input type="search" dir="auto" placeholder="مثلاً E18" aria-label="جست‌وجوی کد یا عنوان خطا" value={search} onChange={(event) => setSearch(event.target.value)} /></label>
      </div>
      {hasResults ? groups.filter(({ rows }) => rows.length).map(({ key, short, rows }) => (
        <div key={key} className="error-group">
          <h2>{short}</h2>
          <div className="faq-list">{rows.map(({ code, title, cause, check, repair }) => (
            <details className="panel reveal" key={code}>
              <summary><span className="error-title"><bdi className="error-code">{code}</bdi>{title}</span><Plus size={19} /></summary>
              <dl className="error-description">
                <dt>علت احتمالی</dt><dd>{cause}</dd>
                <dt>بررسی اولیه</dt><dd>{check}</dd>
                <dt>زمان تماس با تعمیرکار</dt><dd>{repair}</dd>
              </dl>
            </details>
          ))}</div>
        </div>
      )) : <p className="notice" role="status">{query ? "کدی با این عبارت پیدا نشد." : "برای این برند و دستگاه، کد عمومی در راهنما ثبت نشده است."}</p>}
    </section>
  );
}
