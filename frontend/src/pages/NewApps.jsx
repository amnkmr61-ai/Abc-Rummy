import { useMemo } from "react";
import { motion } from "framer-motion";
import { Sparkles, ShieldCheck, Gift, Wallet } from "lucide-react";
import { Banner } from "../components/Banner";
import { AppTabs, AppRows, useApps, pickNewApps } from "../components/AppList";
import { Notice } from "../components/Footer";
import { Seo } from "../components/Seo";
import { JsonLd } from "../components/JsonLd";
import { Faq } from "../components/Faq";
import { NEW_APPS_PATH } from "../lib/newApps";
import { ThanksDivider } from "../components/ThanksDivider";

const SITE = "https://abcrummygames.com";
const TITLE = "New Rummy Apps 2026 – Latest New Yono Games & New Rummy APK List | ABC Rummy";
const DESC = "Latest new rummy apps and new Yono games of 2026 in one list: Golds Rummy, 123 Rummy, Spin Dost, Jaiho Play, Spin Rummy, Jeet Rummy, Jeet Spin, VIP Rummy and Rush Gala. Check sign up bonus and ₹100 minimum withdrawal details.";
const KEYWORDS = "new rummy app, new rummy apps 2026, new yono games, new yono app, latest yono games, new rummy apk, new rummy app list, new rummy app today, new teen patti app, new slots app, new yono games 2026, latest rummy app, new rummy app sign up bonus, new rummy app ₹100 withdrawal, golds rummy, 123 rummy, spin dost, jaiho play, spin rummy, jeet rummy, jeet spin, vip rummy, rush gala, abc rummy new apps, abcrummygames new apps";

const POINTS = [
  [Sparkles, "Fresh List", "Sirf naye launch hue apps"],
  [Gift, "Sign Up Bonus", "Har app ka bonus detail"],
  [Wallet, "₹100 Withdraw", "Min. withdrawal info"],
  [ShieldCheck, "Check First", "Install se pehle verify karein"],
];

const FAQS = [
  ["New Rummy Apps list kya hai?", "Ye ABC Rummy Games ki New Apps list hai, jisme haal hi mein add kiye gaye rummy, Yono, slots aur spin apps hain, jaise Golds Rummy, 123 Rummy, Spin Dost, Jaiho Play, Spin Rummy, Jeet Rummy, Jeet Spin, VIP Rummy aur Rush Gala."],
  ["Kya in new apps par sign up bonus milta hai?", "Har app ke saamne dikhaya gaya sign up bonus promotional offer hai. Bonus amount, eligibility aur withdrawal conditions badal sakti hain, isliye claim karne se pehle app ke latest official terms zaroor padhein."],
  ["New Yono Games ka APK kaise download karein?", "App ke Download button par click karein, ya app ka naam tap karke uska detail page kholen. Install karne se pehle source, developer aur app permissions check karein aur modified APK files se bachein."],
  ["Kya new rummy apps safe hain?", "Kisi bhi app ki safety uske source aur developer par depend karti hai. Apna OTP, UPI PIN ya password kisi ke saath share na karein aur sirf utna hi paisa lagayein jitna aap kho sakte hain."],
  ["Ye New Apps list kab update hoti hai?", "Jab bhi koi naya app add hota hai, ye list update ki jaati hai. Latest updates ke liye hamara Telegram channel join karein."],
];

const Hero = () => (
  <motion.header initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
    className="relative overflow-hidden m-2.5 rounded-xl bg-[#2a0a5e] px-4 py-5 text-white shadow-[0_6px_20px_rgba(42,10,94,.35)]" data-testid="new-apps-hero">
    <span className="absolute -right-6 -top-6 h-28 w-28 rounded-full bg-[var(--gold)]/25 blur-2xl" aria-hidden="true" />
    <span className="inline-flex items-center gap-1 rounded-full bg-[var(--gold)] px-3 py-1 text-[12px] font-extrabold text-black" data-testid="new-apps-badge">
      <Sparkles size={14} /> NEW 2026
    </span>
    <h1 className="mt-3 text-[24px] sm:text-[30px] font-extrabold leading-tight" data-testid="new-apps-title">New Rummy Apps &amp; New Yono Games 2026</h1>
    <p className="mt-2 text-[14px] leading-relaxed text-white/90" data-testid="new-apps-intro">
      Latest <b>new rummy apps</b>, <b>new Yono games</b> aur new slots apps ki list. Har app ka sign up bonus aur ₹100 minimum withdrawal detail ek jagah dekhein.
    </p>
  </motion.header>
);

const Points = () => (
  <div className="mx-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4" data-testid="new-apps-points">
    {POINTS.map(([Icon, t, d], i) => (
      <motion.div key={t} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }}
        transition={{ delay: i * 0.06 }} className="rounded-lg border border-[#e6defa] bg-[#f7f3ff] p-3">
        <Icon size={20} className="text-[#6a1fd0]" />
        <p className="mt-1 text-[14px] font-extrabold text-[#2a0a5e]">{t}</p>
        <p className="text-[12px] text-slate-700">{d}</p>
      </motion.div>
    ))}
  </div>
);

export default function NewApps() {
  const { apps, loading, error, retry } = useApps();
  const list = useMemo(() => pickNewApps(apps), [apps]);
  const schema = useMemo(() => [
    { "@context": "https://schema.org", "@type": "CollectionPage", name: TITLE, description: DESC, url: `${SITE}${NEW_APPS_PATH}`,
      mainEntity: { "@type": "ItemList", numberOfItems: list.length,
        itemListElement: list.map((a, i) => ({ "@type": "ListItem", position: i + 1, name: a.name, url: `${SITE}/game/${a.slug}/` })) } },
    { "@context": "https://schema.org", "@type": "FAQPage",
      mainEntity: FAQS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: "New Apps", item: `${SITE}${NEW_APPS_PATH}` }] },
  ], [list]);

  return (
    <main data-testid="new-apps-page">
      <Seo title={TITLE} description={DESC} path={NEW_APPS_PATH} keywords={KEYWORDS} />
      <JsonLd data={schema} />
      <Banner />
      <AppTabs active="new" />
      <Hero />
      <Points />
      <section className="mt-2.5" data-testid="new-apps-list-section">
        <h2 className="px-3 pb-1 text-[16px] md:text-[18px] font-extrabold text-[#2a0a5e]">Latest New Apps List ({list.length})</h2>
        <AppRows apps={list} loading={loading} error={error} onRetry={retry} prefix="new" />
      </section>
      <section className="bg-white px-3 py-3 text-[14px] leading-relaxed text-slate-700" data-testid="new-apps-all-yono-text">
        <h2 className="text-[16px] md:text-[18px] font-extrabold text-[#2a0a5e]">All Yono Games APK List</h2>
        <p className="mt-1.5">Download All Yono Games from here and explore unlimited earning apps like Joy Rummy, INR Rummy, Boss Rummy, Rummy 888, Rummy 77, Rummy Ludo, OK Rummy, Game Rummy, Rumble Rummy, Love Rummy, Hi Rummy, Top Rummy, Rummy 91, IND Rummy, ABC Rummy, Jaiho Rummy, Yono Rummy, Gogo Rummy, Ever 777, Hindi 777, 777 Game, SVIP 777, Yn 777, Jaiho 777, Spin 777, Yono 777, Club INR, Yes Spin, Share Slots, Maha Games, Jaiho Win, Jaiho Slots, Jaiho Arcade, Jaiho Spin, IND Club, MQM Bet, MBM Bet, Rani Slots, Saga Slots, Slots Spin, Slots Winner, Spin Winner, Spin Gold, Spin 101, Spin Crush, Yono Games, Yono Slots, Yono Arcade, Yono VIP, Neta VIP, 789 Jackpots, 567 Slots, 101Z, Bingo 101 and Bet 213 Slots. All Yono Games APK is one of the best earning platforms where you can get ₹100 bonus with minimum redeem ₹100 in each app. Play all Yono 777 games like Jaiho 777, Spin 777, Ever 777, Yn 777, SVIP 777, Hindi 777 and 777 Game to enjoy unlimited fun and real cash rewards daily.</p>
      </section>
      <section className="bg-white px-3 py-3 text-[14px] leading-relaxed text-slate-700" data-testid="new-apps-seo-text">
        <h2 className="text-[16px] md:text-[18px] font-extrabold text-[#2a0a5e]">New Rummy App 2026 – Kaunsa Download Karein?</h2>
        <p className="mt-1.5">ABC Rummy Games par aapko har din ke <b>new rummy app</b>, <b>new Yono app</b>, Teen Patti aur slots apps ki updated list milti hai. Har app ke page par uska sign up bonus, minimum withdrawal, APK size aur FAQs diye gaye hain, taaki aap download se pehle sab check kar sakein.</p>
        <p className="mt-1.5">Bonus aur offers promotional hote hain aur badal sakte hain. Real-money gaming mein risk hota hai, isliye apne state ke rules check karein, 18+ hone par hi khelein aur responsible gaming apnayein.</p>
      </section>
      <h2 className="px-3 pt-2 text-[16px] md:text-[18px] font-extrabold text-[#2a0a5e]" data-testid="new-apps-faq-title">New Apps – Frequently Asked Questions</h2>
      <Faq items={FAQS} defaultOpen={0} />
      <Notice />
      <ThanksDivider />
    </main>
  );
}
