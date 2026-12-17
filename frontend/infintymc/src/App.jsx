import { Suspense, useLayoutEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { Navbar } from "./components/ui/navbar";
import { Footer } from "./components/ui/footer";
import { BackToTop } from "./components/ui/back-to-top";
import NotFoundPage from "./components/layout/not-found-page";
import { routes } from "./routes";
import { ServiceCategoryLoading } from "./components/layout/service-category-loading";

function PageNavigation() {
  const { pathname, hash } = useLocation();
  const currentPath = pathname.replace(/\/+$/, "") || "/";
  const route = routes.find(({ path }) => path === currentPath);

  useLayoutEffect(() => {
    document.title =
      route?.title ?? "Page not found | Infinity Management Consultants";
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        "content",
        route?.description ??
          "Explore business support from Infinity Management Consultants.",
      );
    const main = document.getElementById("main-content");
    main?.focus({ preventScroll: true });
    let anchor;
    try {
      anchor = document.getElementById(decodeURIComponent(hash.slice(1)));
    } catch {
      /* Ignore malformed fragment URLs. */
    }
    if (anchor) anchor.scrollIntoView();
    else window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash, route]);

  return null;
}

export default function App() {
  const { pathname } = useLocation();
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navbar key={pathname} />
      <Suspense fallback={<ServiceCategoryLoading />}>
        <PageNavigation />
        <Routes>
          {routes.map(({ path, element }) => (
            <Route key={path} path={path} element={element} />
          ))}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
      <Footer />
      <BackToTop />
    </>
  );
}
