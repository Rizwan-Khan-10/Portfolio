import { useEffect } from "react";
import { SITE } from "./config";

function setTag(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

// Updates title, description, canonical, social tags and (optionally) JSON-LD for the current page.
export default function useSeo({ title, description, path = "/", image = SITE.ogImage, jsonLd }) {
  const ld = jsonLd ? JSON.stringify(jsonLd) : null;

  useEffect(() => {
    const url = SITE.url + path;
    const img = image.startsWith("http") ? image : SITE.url + image;

    document.title = title;
    setTag("name", "description", description);
    setTag("property", "og:title", title);
    setTag("property", "og:description", description);
    setTag("property", "og:url", url);
    setTag("property", "og:image", img);
    setTag("name", "twitter:title", title);
    setTag("name", "twitter:description", description);
    setTag("name", "twitter:image", img);

    let link = document.head.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = url;

    let script;
    if (ld) {
      script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = ld;
      document.head.appendChild(script);
    }
    return () => script?.remove();
  }, [title, description, path, image, ld]);
}
