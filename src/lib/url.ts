const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Maakt een interne link die ook werkt onder /fixcleaning/ op GitHub Pages. */
export const u = (path: string) => base + path;
