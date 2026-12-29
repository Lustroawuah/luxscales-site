import { renderToString } from "react-dom/server";
import { Route, Routes, StaticRouter } from "react-router-dom";
import BlogPage from "./pages/BlogPage";
import BlogPostPage from "./pages/BlogPostPage";
import HomePage from "./pages/HomePage";
import LegalPage from "./pages/LegalPage";
import { blogPosts } from "./data/blog";
import { privacyPolicy, termsOfService } from "./data/legal";

export interface PrerenderRoute {
  path: string;
  title: string;
  description: string;
  image: string;
  type: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  section?: string;
}

const SITE_URL = "https://luxscalesmarketing.com";

const HOME_TITLE =
  "LuxScales | Qualified Client Acquisition for Realtors — Meta Ads, Funnels & CRM Automation";

export function getPrerenderRoutes(): PrerenderRoute[] {
  const routes: PrerenderRoute[] = [
    {
      path: "/",
      title: HOME_TITLE,
      description:
        "LuxScales helps realtors acquire qualified clients every month using Meta ads, qualification funnels, AI confirmation, and CRM pipelines. Book a free strategy call today.",
      image: `${SITE_URL}/images/hero-house.jpg`,
      type: "website",
    },
    {
      path: "/blog",
      title: "Real Estate Market Research & Lead Generation Blog | LuxScales Agency",
      description:
        "Data-led housing market research for the US, Canada, Europe, Dubai and Africa — plus Meta ads benchmarks and lead-generation playbooks for realtors. From LuxScales.",
      image: `${SITE_URL}/images/neighborhood.webp`,
      type: "website",
    },
    {
      path: "/privacy",
      title: `${privacyPolicy.title} | LuxScales Agency`,
      description: privacyPolicy.description,
      image: `${SITE_URL}/images/hero-house.jpg`,
      type: "website",
    },
    {
      path: "/terms",
      title: `${termsOfService.title} | LuxScales Agency`,
      description: termsOfService.description,
      image: `${SITE_URL}/images/hero-house.jpg`,
      type: "website",
    },
  ];

  for (const post of blogPosts) {
    routes.push({
      path: `/blog/${post.slug}`,
      title: `${post.title} | LuxScales Agency`,
      description: post.metaDescription,
      image: `${SITE_URL}${post.image}`,
      type: "article",
      publishedTime: post.datePublished,
      modifiedTime: post.dateModified,
      section: post.category,
    });
  }

  return routes;
}

export function renderRoute(path: string): string {
  return renderToString(
    <StaticRouter location={path}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />
        <Route path="/privacy" element={<LegalPage document={privacyPolicy} />} />
        <Route path="/terms" element={<LegalPage document={termsOfService} />} />
      </Routes>
    </StaticRouter>,
  );
}
