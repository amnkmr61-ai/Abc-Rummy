import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ChevronDown, House } from "lucide-react";
import { http } from "../lib/site";
import { loadApps, cachedApps, cachedApp } from "../lib/appsCache";
import { appSeo, appFaqs, appSchemas } from "../lib/appContent";
import { Seo } from "../components/Seo";
import { JsonLd } from "../components/JsonLd";
import { AppHero } from "../components/AppHero";
import { AppInfo } from "../components/AppInfo";
import { AppRow } from "../components/AppRow";
import { Faq } from "../components/Faq";
import { Notice } from "../components/Footer";
import { PAGE_CONTENT } from "../content/pageContent";
import { ThanksDivider } from "../components/ThanksDivider";

const Band = ({ children, testid }) => (
  <h2 data-testid={testid} className="mx-2.5 mt-5 mb-2 flex items-center justify-center gap-2 rounded-[10px] border-[3px] border-black bg-[radial-gradient(circle_at_10%_20%,#005d85_0%,#00b595_90%)] py-1.5 font-display font-extrabold text-[20px] sm:text-[22px] text-white">
    {children}
  </h2>
);

const Related = ({ apps, prefix }) => (
  <ul className="flex flex-col gap-[6px] px-1.5">
    {apps.map((a, i) => <AppRow key={a.id} app={a} index={i} prefix={prefix} />)}
  </ul>
);

export default function AppDetail() {
  const { slug } = useParams();
  const [app, setApp] = useState(() => cachedApp(slug));
  const [all, setAll] = useState(() => cachedApps() || []);
  const [missing, setMissing] = useState(false);
  const [schemaEnabled, setSchemaEnabled] = useState(true);
  const handleGameSeoLoaded = useCallback((record) => {
    setSchemaEnabled(record ? record.schema_enabled !== false : true);
  }, []);

  useEffect(() => {
    setMissing(false);
    setSchemaEnabled(true);
    const hit = cachedApp(slug);
    setApp(hit);
    if (!hit) http.get(`/apps/${slug}`).then((r) => setApp(r.data)).catch(() => setMissing(true));
    loadApps().then((l) => {
      setAll(l);
      const fresh = l.find((a) => a.slug === slug);
      if (fresh) setApp(fresh);
    });
  }, [slug]);

  const related = useMemo(() => all.filter((a) => a.slug !== slug).slice(0, 10), [all, slug]);
  const url = `https://abcrummygames.com/game/${slug}/`;
  const schemas = useMemo(() => (app ? appSchemas(app, url) : null), [app, url]);

  if (missing) return (
    <main className="bg-white p-8 text-center" data-testid="app-not-found">
      <p className="font-bold">App nahi mila.</p>
      <Link to="/" className="mt-3 inline-block font-bold text-blue-700 underline">Home par jayein</Link>
    </main>
  );
  if (!app) return <main className="bg-white p-4"><div className="h-72 rounded-xl bg-slate-100 animate-pulse" /></main>;

  const seo = appSeo(app);
  return (
    <main className="bg-white pb-2" data-testid="app-detail-page">
      <Seo
        title={seo.title}
        description={seo.desc}
        keywords={seo.tags}
        path={`/game/${slug}/`}
        type="article"
        gameSlug={slug}
        onGameSeoLoaded={handleGameSeoLoaded}
      />
      {schemas && schemaEnabled && <JsonLd data={schemas} />}
      <AppHero app={app} />
      <Band testid="related-apps-heading"><ChevronDown className="rounded-full bg-white text-[#00809a]" size={22} /> Other Related Apps <ChevronDown className="rounded-full bg-white text-[#00809a]" size={22} /></Band>
      <Related apps={related} prefix="related-top" />
      <Band testid="more-info-heading">More Information</Band>
      <AppInfo app={app} content={PAGE_CONTENT[slug]} />
      <h2 className="mx-2.5 mt-6 mb-2 border-l-[6px] border-blue-600 px-2 py-2 font-display font-extrabold text-[20px] text-red-600">Frequently Asked Questions (FAQs)</h2>
      <Faq items={appFaqs(app)} />
      <p className="mx-3 mt-3 text-[14px] text-slate-700"><b className="text-red-600">Notice:</b> This page information is current as of the last update. We are not responsible for any issue with the app after that. For help, contact {app.name} customer support. Add funds at your own risk.</p>
      <Band testid="related-apps-heading-2"><ChevronDown className="rounded-full bg-white text-[#00809a]" size={22} /> Other Related Apps <ChevronDown className="rounded-full bg-white text-[#00809a]" size={22} /></Band>
      <Related apps={related} prefix="related-bottom" />
      <Link to="/" data-testid="go-home-band"><Band><House size={20} /> Click Here Go To Home</Band></Link>
      <Notice />
      <ThanksDivider />
    </main>
  );
}
