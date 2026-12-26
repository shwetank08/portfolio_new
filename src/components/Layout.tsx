import { lazy, Suspense, useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Header from "./Header";
import Footer from "./Footer";
import Cursor from "./Cursor";
import Loader from "./Loader";
import { startLenis } from "../lib/scroll";

// three.js is heavy: load it after the page shell so text paints first
const Scene = lazy(() => import("../three/Scene"));

export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    startLenis();
  }, []);

  // jump to top on navigation and re-measure scroll-driven animations
  useEffect(() => {
    startLenis().scrollTo(0, { immediate: true, force: true });
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return (
    <>
      <Suspense fallback={null}>
        <Scene home={pathname === "/"} />
      </Suspense>
      <Loader />
      <Cursor />
      <Header />
      <main id="main" className="relative">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
