import { useEffect } from "react";
import { SITE } from "../config.js";

// Per-page SEO — the React equivalent of the static site's setMeta() plus
// the JSON-LD each static page carried in its head. Sets the page title,
// meta description, canonical, Open Graph and Twitter tags, and (optionally)
// a page-specific JSON-LD block (used for the project BreadcrumbList).
function upsertMeta(selector, attrs) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement(selector.startsWith("link") ? "link" : "meta");
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
  return el;
}

export default function Seo({ title, description, path = "", image, jsonLd }) {
  useEffect(() => {
    const url = SITE.url + "/" + (path || "");
    const img = SITE.url + "/" + String(image || SITE.ogImage).replace(/^\//, "");
    document.title = title;
    upsertMeta('meta[name="description"]', { name: "description", content: description });
    upsertMeta('link[rel="canonical"]', { rel: "canonical", href: url });
    upsertMeta('meta[property="og:title"]', { property: "og:title", content: title });
    upsertMeta('meta[property="og:description"]', { property: "og:description", content: description });
    upsertMeta('meta[property="og:url"]', { property: "og:url", content: url });
    upsertMeta('meta[property="og:image"]', { property: "og:image", content: img });
    upsertMeta('meta[name="twitter:title"]', { name: "twitter:title", content: title });
    upsertMeta('meta[name="twitter:description"]', { name: "twitter:description", content: description });
    upsertMeta('meta[name="twitter:image"]', { name: "twitter:image", content: img });

    let script = null;
    if (jsonLd) {
      script = document.createElement("script");
      script.type = "application/ld+json";
      script.id = "crumbLd";
      script.textContent = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }
    return () => {
      if (script) script.remove();
    };
  }, [title, description, path, image, jsonLd]);
  return null;
}

// The per-page SEO values for the main (non-project) pages.
export const PAGE_SEO = {
  home: {
    t: "ATS Projects in Noida, Greater Noida & Ghaziabad",
    d: "Explore 55 ATS Group projects in Noida, Greater Noida & Ghaziabad — prices, floor plans, galleries & RERA details. Call +91 87997 56026.",
  },
  projects: {
    t: "55 ATS Projects in Noida, Greater Noida & Ghaziabad",
    d: "Browse all 55 ATS Group projects with prices, floor plans, galleries and RERA details. Main focus Noida, Greater Noida and Ghaziabad. Call +91 87997 56026.",
  },
  about: {
    t: "About ATS Group — ATS Greens & ATS Homekraft",
    d: "About ATS Group (ATS Greens & ATS Homekraft), founded 1998 — green, low-density communities across NCR. A channel-partner website, not the official site.",
  },
  contact: {
    t: "Enquire — ATS Group Projects | Call +91 87997 56026",
    d: "Enquire about any ATS Group project: price lists, availability, site visits and booking help from our channel-partner desk. Call +91 87997 56026.",
  },
  notfound: {
    t: "Page Not Found (404) | ATS Projects",
    d: "The page you requested could not be found. Browse all 55 ATS Group projects in Noida, Greater Noida and Ghaziabad instead, or call +91 87997 56026.",
  },
};
