import { useEffect } from "react";

interface SeoOptions {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  /** When false, use `title` verbatim (no " | LuxScales" suffix). */
  titleSuffix?: boolean;
}

const SITE_URL = "https://luxscalesmarketing.com";

const DEFAULT_TITLE =
  "LuxScales | Client Acquisition for Realtors | Meta Ads & Funnels";

const DEFAULT_DESCRIPTION =
  "LuxScales helps realtors win qualified clients with Meta ads, qualification funnels, AI follow-up and CRM pipelines. Book a call.";

function setMeta(key: string, content: string, attribute: "name" | "property" = "name") {
  let tag = document.querySelector(`meta[${attribute}="${key}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

function setCanonical(href: string) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

export function useSeo({ title, description, path, noindex = false, titleSuffix = true }: SeoOptions) {
  useEffect(() => {
    const fullTitle = title ? (titleSuffix ? `${title} | LuxScales` : title) : DEFAULT_TITLE;
    const url = `${SITE_URL}${path.endsWith("/") ? path : `${path}/`}`;
    document.title = fullTitle;
    setMeta("description", description);
    setMeta("robots", noindex ? "noindex, follow" : "index, follow");
    setCanonical(url);
    setMeta("og:title", fullTitle, "property");
    setMeta("og:description", description, "property");
    setMeta("og:url", url, "property");
    setMeta("twitter:title", fullTitle);
    setMeta("twitter:description", description);
    return () => {
      document.title = DEFAULT_TITLE;
      setMeta("description", DEFAULT_DESCRIPTION);
      setMeta("robots", "index, follow");
      setCanonical(SITE_URL + "/");
      setMeta("og:title", DEFAULT_TITLE, "property");
      setMeta("og:description", DEFAULT_DESCRIPTION, "property");
      setMeta("og:url", SITE_URL + "/", "property");
      setMeta("twitter:title", DEFAULT_TITLE);
      setMeta("twitter:description", DEFAULT_DESCRIPTION);
    };
  }, [title, description, path, noindex]);
}
