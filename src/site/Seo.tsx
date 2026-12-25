import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { pages } from "./meta";
import { SITE } from "./links";

/** Keeps the tab title and description right, and scrolls to #sections, as people move between pages. */
export const Seo = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const meta = pages.find((p) => p.path === pathname);
    if (meta) {
      document.title = meta.title;
      document.querySelector('meta[name="description"]')?.setAttribute("content", meta.description);
      document.querySelector('link[rel="canonical"]')?.setAttribute("href", SITE + pathname);
    }
  }, [pathname]);

  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
};
