import { Component, useEffect } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Lenis from "lenis";
import { Toaster } from "./components/ui/sonner";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import Home from "./pages/Home";
import InfoPage, { PAGES } from "./pages/InfoPage";
import Admin from "./pages/Admin";
import AppDetail from "./pages/AppDetail";
import CategoryPage from "./pages/CategoryPage";
import NewApps from "./pages/NewApps";
import AllYonoGamesPage from "./pages/categories/AllYonoGamesPage";
import YonoGamesPage from "./pages/categories/YonoGamesPage";
import AllYonoAppsPage from "./pages/categories/AllYonoAppsPage";
import NewYonoGamesPage from "./pages/categories/NewYonoGamesPage";
import NotFound from "./pages/NotFound";
import { StickyDownload } from "./components/StickyDownload";

const ScrollTop = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
};

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <main className="bg-white p-6 text-center min-h-[60vh]">
          <p className="font-bold text-slate-800">Something went wrong loading this page.</p>
          <a href="/" className="mt-3 inline-block font-bold text-blue-700 underline">Go to Home</a>
        </main>
      );
    }
    return this.props.children;
  }
}

const WIDE_CATEGORY_PATHS = new Set([
  "/all-yono-games",
  "/yono-games",
  "/apps",
  "/new-yono-games",
]);

const AppShell = ({ children }) => {
  const { pathname } = useLocation();
  const normPath = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  const isWide = WIDE_CATEGORY_PATHS.has(normPath);
  return (
    <div className={`mx-auto ${isWide ? "max-w-[1220px]" : "max-w-[560px]"} min-h-screen bg-white pb-24 shadow-[0_0_80px_rgba(56,189,248,.15)]`}>
      {children}
    </div>
  );
};

function App() {
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return undefined;
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    let id;
    const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); lenis.destroy(); };
  }, []);

  return (
    <div className="ambient grain min-h-screen">
      <BrowserRouter>
        <ScrollTop />
        <AppShell>
          <Header />
          <ErrorBoundary>
            <Routes>
              <Route path="/" element={<Home />} />
              {Object.keys(PAGES).map((slug) => <Route key={slug} path={`/${slug}`} element={<InfoPage slug={slug} />} />)}
              <Route path="/new-apps" element={<NewApps />} />
              <Route path="/all-yono-games" element={<AllYonoGamesPage />} />
              <Route path="/yono-games" element={<YonoGamesPage />} />
              <Route path="/apps" element={<AllYonoAppsPage />} />
              <Route path="/new-yono-games" element={<NewYonoGamesPage />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/game/category/*" element={<CategoryPage />} />
              <Route path="/game/:slug" element={<AppDetail />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </ErrorBoundary>
          <Footer />
          <StickyDownload />
        </AppShell>
        <Toaster position="top-center" />
      </BrowserRouter>
    </div>
  );
}

export default App;
