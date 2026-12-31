import { renderToString } from "react-dom/server";
import { Route, Routes, StaticRouter } from "react-router-dom";
import BlogPage from "./pages/BlogPage";
import BlogPostPage from "./pages/BlogPostPage";
import HomePage from "./pages/HomePage";
import LegalPage from "./pages/LegalPage";
import AboutPage from "./pages/AboutPage";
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
  "LuxScales | Client Acquisition for Realtors | Meta Ads & Funnels";

export function getPrerenderRoutes(): PrerenderRoute[] {
  const routes: PrerenderRoute[] = [
    {
      path: "/",
      title: HOME_TITLE,
      description:
        "LuxScales helps realtors win qualified clients with Meta ads, qualification funnels, AI follow-up and CRM pipelines. Book a call.",
      image: `${SITE_URL}/images/og-share.jpg`,
      type: "website",
    },
    {
      path: "/blog",
      title: "Real Estate Markets & Lead Generation Blog | LuxScales",
      description:
        "Housing market research for the US, Canada, Europe, Dubai and Africa — plus Meta ads benchmarks and lead-generation playbooks for realtors.",
      image: `${SITE_URL}/images/og-share.jpg`,
      type: "website",
    },
    {
      path: "/privacy",
      title: `${privacyPolicy.title} | LuxScales`,
      description: privacyPolicy.description,
      image: `${SITE_URL}/images/og-share.jpg`,
      type: "website",
    },
    {
      path: "/terms",
      title: `${termsOfService.title} | LuxScales`,
      description: termsOfService.description,
      image: `${SITE_URL}/images/og-share.jpg`,
      type: "website",
    },
    {
      path: "/about",
      title: "About | LuxScales",
      description:
        "LuxScales builds Meta ads, qualification funnels and AI follow-up systems that deliver qualified buyer & seller leads to realtors. Flat $1,000/mo, $0 setup.",
      image: `${SITE_URL}/images/og-share.jpg`,
      type: "website",
    },
  ];

  for (const post of blogPosts) {
    routes.push({
      path: `/blog/${post.slug}`,
      title: post.title,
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
        <Route path="/about" element={<AboutPage />} />
        <Route path="/privacy" element={<LegalPage document={privacyPolicy} />} />
        <Route path="/terms" element={<LegalPage document={termsOfService} />} />
      </Routes>
    </StaticRouter>,
  );
}
