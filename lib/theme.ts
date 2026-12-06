export const storageKey = "parsian-theme";

export const themeScript = `try { var saved = localStorage.getItem("${storageKey}"); if (saved === "light" || saved === "dark") document.documentElement.dataset.theme = saved; } catch {}`;

