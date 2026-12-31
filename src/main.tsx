import { StrictMode, Suspense, lazy } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import "./index.css";
import { privacyPolicy, termsOfService } from "./data/legal";

// Route-level code splitting: each page loads as its own chunk on demand,
// instead of one large bundle for the whole site.
const HomePage = lazy(() => import("./pages/HomePage"));
const BlogPage = lazy(() => import("./pages/BlogPage"));
const BlogPostPage = lazy(() => import("./pages/BlogPostPage"));
const BookPage = lazy(() => import("./pages/BookPage"));
const LegalPage = lazy(() => import("./pages/LegalPage"));
const NotAFitPage = lazy(() => import("./pages/NotAFitPage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

function RouteFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f8fafc]">
      <div className="text-center">
        <p className="font-display text-2xl font-extrabold text-[#172554]">LuxScales</p>
        <p className="mt-2 text-sm text-gray-500">Loading…</p>
      </div>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <ScrollToTop />
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/get-started" element={<Navigate to="/book" replace />} />
          <Route path="/qualify" element={<Navigate to="/book" replace />} />
          <Route path="/book" element={<BookPage />} />
          <Route path="/not-a-fit" element={<NotAFitPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/privacy" element={<LegalPage document={privacyPolicy} />} />
          <Route path="/terms" element={<LegalPage document={termsOfService} />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  </StrictMode>,
);
