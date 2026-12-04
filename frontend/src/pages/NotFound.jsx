import { Link, useLocation } from "react-router-dom";
import { Seo } from "../components/Seo";

export default function NotFound() {
  const { pathname } = useLocation();

  return (
    <main className="bg-white p-8 text-center min-h-[50vh] flex flex-col items-center justify-center" data-testid="not-found-page">
      <Seo
        title="404 - Page Not Found | ABC Rummy Games"
        description="The requested page could not be found."
        path={pathname}
        robots="noindex, nofollow"
      />
      <h1 className="font-display text-2xl font-extrabold text-[#0b1a33]">404 - Page Not Found</h1>
      <p className="mt-2 text-sm text-slate-600">The page you are looking for does not exist or may have moved.</p>
      <Link to="/" className="mt-4 inline-block font-bold text-blue-700 underline">
        Back to Home
      </Link>
    </main>
  );
}
