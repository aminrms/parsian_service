"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.classList.add("entered");
        observer.unobserve(target);
      }
    }, { threshold: 0.1 });

    const observe = () => document.querySelectorAll(".reveal:not(.entered)").forEach((element) => observer.observe(element));
    observe();

    const main = document.querySelector("main");
    const mutations = new MutationObserver(observe);
    if (main) mutations.observe(main, { childList: true, subtree: true });

    return () => {
      mutations.disconnect();
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
