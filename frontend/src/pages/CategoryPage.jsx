import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { loadApps, cachedApps } from "../lib/appsCache";
import { CATEGORIES, appsForCategory } from "../lib/categories";
import { Seo } from "../components/Seo";
import { JsonLd } from "../components/JsonLd";
import { AppRow } from "../components/AppRow";
import { Faq } from "../components/Faq";
import { Notice } from "../components/Footer";
import { CATEGORY_CONTENT } from "../lib/categoryContent";
import { ThanksDivider } from "../components/ThanksDivider";

const PROSE = "bg-white px-3 py-4 text-[14px] leading-relaxed text-slate-700 [&_h2]:font-display [&_h2]:text-[18px] md:[&_h2]:text-[20px] [&_h2]:font-extrabold [&_h2]:text-[#0b1a33] [&_h2]:border-l-[6px] [&_h2]:border-blue-600 [&_h2]:pl-2 [&_h3]:mt-4 [&_h3]:text-[16px] [&_h3]:font-extrabold [&_h3]:text-blue-700 [&_p]:mt-2 [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:mt-2 [&_ol]:list-decimal [&_ol]:pl-5 [&_li]:mt-1 [&_.cat-grid]:grid [&_.cat-grid]:grid-cols-2 md:[&_.cat-grid]:grid-cols-3 [&_.cat-grid]:gap-x-4";

const faqs = (h) => [
  [`What is ${h}?`, `${h} is a daily updated list of apps on ABC Rummy Games where you can find sign up bonus and minimum withdrawal details of each app.`],
  [`How to download apps from ${h}?`, "Tap the Download button of any app, then tap the DOWNLOAD APK button on the app page and install it."],
  ["What is the minimum withdrawal in these apps?", "Most apps listed here have a minimum withdrawal of ₹100 via UPI or bank transfer."],
  ["Where do I get new promo codes?", "Join the ABC Rummy Games Telegram channel to get daily new promo codes."],
];

export default function CategoryPage() {
  const params = useParams();
  const slug = (params["*"] || "").replace(/\/+$/, "");
  const base = CATEGORIES.find((c) => c.slug === slug);
  const extra = CATEGORY_CONTENT[slug];
  const cat = useMemo(
    () => (base ? { ...base, title: extra?.title || base.title, desc: extra?.desc || base.desc } : undefined),
    [base, extra]
  );
  const faqList = useMemo(
    () => extra?.faqs || (base ? faqs(base.h1) : []),
    [base, extra]
  );
  const [apps, setApps] = useState(() => cachedApps());

  useEffect(() => {
    loadApps().then(setApps);
  }, []);

  const list = useMemo(() => (cat ? appsForCategory(cat, apps) : []), [cat, apps]);
  const url = `https://abcrummygames.com${cat?.path || "/"}`;
  const schema = useMemo(() => cat && apps ? [
    { "@context": "https://schema.org", "@type": "CollectionPage", name: cat.h1, description: cat.desc, url },
    { "@context": "https://schema.org", "@type": "ItemList", name: cat.h1, numberOfItems: list.length,
      itemListElement: list.slice(0, 50).map((a, i) => ({ "@type": "ListItem", position: i + 1, name: a.name, url: `https://abcrummygames.com/game/${a.slug}/` })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://abcrummygames.com/" },
      { "@type": "ListItem", position: 2, name: cat.h1, item: url }] },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqList.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ] : null, [cat, apps, list, url, faqList]);

  if (!cat) return (
    <main className="bg-white p-8 text-center" data-testid="category-not-found">
      <p className="font-bold">Category nahi mili.</p>
      <Link to="/" className="mt-3 inline-block font-bold text-blue-700 underline">Home par jayein</Link>
    </main>
  );

  return (
    <main className="bg-white pb-2" data-testid={`category-page-${cat.slug.replace("/", "-")}`}>
      <Seo title={cat.title} description={cat.desc} keywords={cat.keywords} path={cat.path} />
      {schema && <JsonLd data={schema} />}
      <nav className="px-3 pt-3 text-[12px] font-bold text-slate-600" data-testid="category-breadcrumb">
        <Link to="/" className="text-blue-700 hover:underline">Home</Link> › {cat.h1}
      </nav>
      <h1 className="px-3 pt-1 font-display font-extrabold text-[28px] leading-tight text-[#0b1a33]" data-testid="category-title">{cat.h1}</h1>
      <p className="px-3 pt-1 pb-3 text-[14px] leading-relaxed text-slate-700" data-testid="category-intro">{cat.desc}</p>
      <ul className="flex flex-col gap-[6px] px-1.5" data-testid="category-app-list">
        {apps === null && [0, 1, 2].map((i) => <li key={i} className="h-[78px] rounded-[10px] bg-slate-100 animate-pulse" />)}
        {apps !== null && list.length === 0 && <li className="py-8 text-center text-sm font-semibold text-slate-600">Is category me apps jald add hongi.</li>}
        {list.map((a, i) => <AppRow key={a.id} app={a} index={i} prefix="category-app" />)}
      </ul>
      {extra?.html && <section className={PROSE} data-testid="category-seo-content" dangerouslySetInnerHTML={{ __html: extra.html }} />}
      <h2 className="mx-2.5 mt-6 mb-2 border-l-[6px] border-blue-600 px-2 py-2 font-display font-extrabold text-[20px] text-red-600">{cat.h1} - FAQs</h2>
      <Faq items={faqList} />
      <Notice />
      <ThanksDivider />
    </main>
  );
}
