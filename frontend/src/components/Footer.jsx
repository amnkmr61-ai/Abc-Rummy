import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { TriangleAlert, LayoutGrid, ChevronRight, ArrowRight, Home, Users, Mail, ShieldAlert, Lock, FileText, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { SITE, SEO_TAGS, IS_TOUCH } from "../lib/site";
import { Logo } from "./Logo";

const BROWSE_CATEGORIES = [
  { slug: "all-yono-games", label: "All Yono Games", path: "/all-yono-games/" },
  { slug: "yono-games", label: "Yono Games", path: "/yono-games/" },
  { slug: "apps", label: "All Yono Apps", path: "/apps/" },
  { slug: "new-yono-games", label: "New Yono Games", path: "/new-yono-games/" },
  { slug: "all-yono-games-list", label: "All Yono Games List", path: "/game/category/all-yono-games-list/" },
  { slug: "yono-rummy-apk", label: "Yono Rummy APK", path: "/game/category/yono-rummy-apk/" },
  { slug: "yono-rummy-app", label: "Yono Rummy App", path: "/game/category/yono-rummy-app/" },
  { slug: "yono-rummy-game", label: "Yono Rummy Game", path: "/game/category/yono-rummy-game/" },
];

const share = async () => {
  const data = { title: document.title, text: `${document.title}\n\n${SITE.domain}`, url: window.location.href };
  if (navigator.share) { try { await navigator.share(data); } catch (e) { /* cancelled */ } return; }
  await navigator.clipboard?.writeText(window.location.href);
  toast.success("Link copy ho gaya! Doston ke saath share karein.");
};

const LINKS = [["Home", "/", Home], ["About Us", "/about-us", Users], ["Contact Us", "/contact-us", Mail],
  ["Disclaimer", "/disclaimer", ShieldAlert], ["Privacy Policy", "/privacy-policy", Lock], ["Terms & Conditions", "/terms-and-conditions", FileText]];

const waShare = () => `https://wa.me/?text=${encodeURIComponent(`${document.title}\n${window.location.href}`)}`;

const ACTIONS = [
  { id: "telegram", title: "Join Our Telegram", sub: "Daily new apps & bonus updates", btn: "Join Now", icon: "fa-brands fa-telegram", color: "#229ED9", dark: "#1a7fb0", bg: "#eaf6fd", href: () => SITE.telegram },
  { id: "whatsapp", title: "WhatsApp", sub: "Send this site on WhatsApp", btn: "Send Now", icon: "fa-brands fa-whatsapp", color: "#25D366", dark: "#128C4A", bg: "#ebfbf1", href: waShare },
  { id: "share", title: "Share With Friends", sub: "Share this website", btn: "Share Now", icon: "fa-solid fa-share-nodes", color: "#8e2bd1", dark: "#5b1a8c", bg: "#f5ecfd" },
];

const ActionCard = ({ a }) => {
  const cls = "foot-act-btn shrink-0 flex items-center gap-1 rounded-lg px-3 min-[400px]:px-4 py-2 text-[13px] min-[400px]:text-[14px] font-extrabold text-white";
  const style = { background: `linear-gradient(180deg, ${a.color}, ${a.dark})`, boxShadow: `0 3px 0 ${a.dark}` };
  return (
    <div className="flex items-center gap-2.5 rounded-xl border-2 p-2.5 min-[400px]:p-3" style={{ background: a.bg, borderColor: `${a.color}55` }} data-testid={`footer-${a.id}-card`}>
      <span className="grid place-items-center w-10 h-10 shrink-0 rounded-full text-white text-[20px]" style={{ background: a.color }}><i className={a.icon} /></span>
      <span className="min-w-0 flex-1">
        <b className="block truncate text-[15px] min-[400px]:text-[16px] font-extrabold" style={{ color: a.dark }}>{a.title}</b>
        <span className="block truncate text-[11.5px] min-[400px]:text-[12px] text-slate-600">{a.sub}</span>
      </span>
      {a.href
        ? <a href="#" onClick={(e) => { e.preventDefault(); window.open(a.href(), "_blank", "noopener"); }} className={cls} style={style} data-testid={`footer-${a.id}-btn`}>{a.btn} <ArrowRight size={15} /></a>
        : <button onClick={share} className={cls} style={style} data-testid={`footer-${a.id}-btn`}>{a.btn} <ArrowRight size={15} /></button>}
    </div>
  );
};

export const Notice = () => (
  <motion.div initial={IS_TOUCH ? false : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }}
    data-testid="important-notice" className="m-2.5 rounded bg-[#fff7f7] border-2 border-[#ff5733] p-3 text-[13px] leading-relaxed text-black">
    <p className="text-center font-extrabold underline flex items-center justify-center gap-1"><TriangleAlert size={15} /> Important Notice</p>
    <p className="mt-2"><b>{SITE.domain}</b> does not run or own the apps listed here. <b>Rummy apps</b> can be addictive and financially risky, so use them carefully. Only for <b>18+ people</b>.</p>
    <p className="mt-2">Please read our <Link to="/disclaimer" className="font-bold text-blue-700 underline" data-testid="notice-disclaimer-link">Disclaimer page</Link> and the specific disclaimer of each app.</p>
    <p className="mt-2"><b className="underline">Alert:</b> <b>Rummy</b> is banned in <b>Andhra Pradesh, Sikkim, Nagaland, Assam, Arunachal Pradesh, Tamil Nadu, Odisha and Telangana</b>.</p>
  </motion.div>
);

export const Footer = () => (
  <footer data-testid="site-footer">
    <div className="mx-2 mb-3 rounded-xl bg-[linear-gradient(135deg,#2a0a4a,#4a1478)] p-2.5 min-[400px]:p-3 shadow-[0_8px_24px_rgba(42,10,74,.3)]" data-testid="footer-categories">
      <p className="mb-2.5 flex items-center gap-1.5 font-display font-extrabold text-[14px] sm:text-[16px] text-white">
        <LayoutGrid size={15} className="text-[var(--gold)]" /> Browse Categories
        <span className="ml-1 h-px flex-1 bg-gradient-to-r from-[var(--gold)]/60 to-transparent" />
      </p>
      <div className="grid grid-cols-2 gap-1.5 min-[400px]:gap-2">
        {BROWSE_CATEGORIES.map((c) => (
          <Link key={c.slug} to={c.path} data-testid={`category-link-${c.slug.replace("/", "-")}`}
            className="group flex items-center justify-between gap-1 rounded-lg border border-[var(--gold)]/35 bg-white/[0.06] pl-2.5 pr-1.5 min-[400px]:px-3 h-9 text-[11.5px] min-[400px]:text-[12px] sm:text-[13px] font-bold text-amber-100 hover:bg-[var(--gold)] hover:text-[#0b1a33] transition-colors duration-200">
            <span className="truncate">{c.label}</span><ChevronRight size={14} className="shrink-0 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        ))}
      </div>
    </div>
    <div className="flex items-stretch border border-dashed border-red-500 bg-black overflow-hidden" data-testid="tags-marquee">
      <span className="shrink-0 bg-[#0013a4] text-yellow-300 font-extrabold text-xs px-3 grid place-items-center">Tags:</span>
      <div className="overflow-hidden py-1.5">
        <div className="marquee-track flex w-max whitespace-nowrap text-[12px] font-semibold text-white">
          <span className="pr-8">{SEO_TAGS}</span><span className="pr-8">{SEO_TAGS}</span>
        </div>
      </div>
    </div>
    <div className="m-2.5 space-y-2.5">{ACTIONS.map((a) => <ActionCard key={a.id} a={a} />)}</div>
    <div className="foot-shell mx-2.5 mb-3 rounded-2xl p-2.5 min-[400px]:p-3 text-white" data-testid="footer-brand-box">
      <div className="rounded-xl border border-[var(--gold)]/30 bg-white/[0.06] p-3">
        <div className="flex items-center gap-3">
          <Logo className="w-14 h-14 shrink-0 ring-2 ring-[var(--gold)]/60" />
          <div className="min-w-0 flex-1 text-center">
            <p className="font-display font-extrabold text-[19px] min-[400px]:text-[21px] text-[var(--gold)] truncate">{SITE.domain}</p>
            <p className="text-[12px] text-purple-100">Your Android Gaming Directory</p>
          </div>
        </div>
        <p className="mt-2.5 text-[13px] min-[400px]:text-[14px] leading-relaxed text-purple-50">Discover All Yono Games, Yono Rummy, Yono Slots, Android apps, reviews and APK updates.</p>
      </div>
      <nav className="mt-2.5 grid grid-cols-3 gap-2" data-testid="footer-links">
        {LINKS.map(([l, to, Icon]) => (
          <Link key={to} to={to} data-testid={`footer-link-${to.slice(1) || "home"}`}
            className="foot-link flex flex-col items-center justify-center gap-1.5 rounded-xl border border-[var(--gold)]/25 bg-white/[0.06] px-1 py-3 text-center text-[11.5px] min-[400px]:text-[13px] font-bold leading-tight">
            <Icon size={18} className="text-[var(--gold)]" />{l}
          </Link>
        ))}
      </nav>
      <div className="mt-2.5 rounded-xl bg-black/30 border border-white/10 px-3 py-3 text-center" data-testid="footer-copyright">
        <p className="flex items-center justify-center gap-1.5 font-extrabold text-[14px] text-[var(--gold)]"><ShieldCheck size={17} /> 18+ | Responsible Gaming</p>
        <p className="mt-1 text-[12.5px] text-purple-100">Stay informed. Avoid financial risks.</p>
        <div className="my-2.5 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
        <p className="text-[13px] font-bold">© 2026 {SITE.domain}</p>
        <p className="text-[12px] text-amber-200">All Rights Reserved.</p>
      </div>
    </div>
  </footer>
);
