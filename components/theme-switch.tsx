"use client";

import { Check, ChevronDown, Monitor, Moon, Sun } from "lucide-react";
import { useRef, useSyncExternalStore } from "react";

import { storageKey } from "@/lib/theme";

const themes = [
  { value: "system", label: "سیستم", icon: Monitor },
  { value: "light", label: "روشن", icon: Sun },
  { value: "dark", label: "تیره", icon: Moon },
] as const;

function currentTheme() {
  const value = document.documentElement.dataset.theme;
  return value === "dark" || value === "light" ? value : "system";
}

function subscribe(update: () => void) {
  function sync(event: StorageEvent) {
    if (event.key !== storageKey && event.key !== null) return;
    if (event.newValue === "light" || event.newValue === "dark") document.documentElement.dataset.theme = event.newValue;
    else delete document.documentElement.dataset.theme;
    update();
  }

  window.addEventListener("storage", sync);
  window.addEventListener("parsian-theme-change", update);
  return () => {
    window.removeEventListener("storage", sync);
    window.removeEventListener("parsian-theme-change", update);
  };
}

export function ThemeSwitch() {
  const selected = useSyncExternalStore(subscribe, currentTheme, () => "system");
  const menu = useRef<HTMLDetailsElement>(null);
  const SelectedIcon = themes.find(({ value }) => value === selected)!.icon;

  function select(value: (typeof themes)[number]["value"]) {
    if (value === "system") delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = value;

    try {
      localStorage.setItem(storageKey, value);
    } catch {
      // The selected theme remains active until the page is reloaded.
    }

    window.dispatchEvent(new Event("parsian-theme-change"));
    close();
  }

  function close() {
    if (!menu.current) return;
    menu.current.open = false;
    menu.current.querySelector("summary")?.focus();
  }

  return (
    <details className="theme-switch" ref={menu} onKeyDown={(event) => {
      if (event.key === "Escape" && menu.current?.open) {
        event.preventDefault();
        close();
      }
    }} onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
    }}>
      <summary aria-label="انتخاب پوسته" title="انتخاب پوسته"><SelectedIcon size={19} /><ChevronDown size={13} /></summary>
      <div className="theme-options" role="group" aria-label="پوسته سایت">
        {themes.map(({ value, label, icon: Icon }) => (
          <button type="button" aria-pressed={selected === value} key={value} onClick={() => select(value)}>
            <Icon size={17} /> {label} {selected === value && <Check size={15} className="theme-check" />}
          </button>
        ))}
      </div>
    </details>
  );
}
