import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Seo } from "../../components/Seo";
import { loadApps, cachedApps } from "../../lib/appsCache";
import "./AllYonoAppsPage.css";

const IMG_BASE = "https://abcrummygames.com/wp-content/uploads/";

const CATALOGUE_APPS = [
  ["Win Rummy", "win-rummy-apk/", "2026/08/Win-Rummy-150x150.webp", "Win Rummy APK 2026 – Download Guide, Registration, Features & Installation"],
  ["Bingo 101", "bingo-101/", "2026/07/logo-24-150x150.webp", "Bingo 101 APK 2026 – Android App Features & Registration Guide"],
  ["OK Rummy", "ok-rummy-app/", "2026/07/ok-rummy-150x150.webp", "OK Rummy APK 2026 – Version Details, Login & Installation"],
  ["Rumble Rummy", "rumble-rummy/", "2026/07/logo-17-150x150.webp", "Rumble Rummy APK 2026 – App Features, Registration & Bonus Information"],
  ["Spin 101", "spin-101/", "2026/06/logo-31-150x150.webp", "Spin 101 APK 2026 – Android App Features & Installation Guide"],
  ["Yono 777", "yono-777/", "2026/06/logo-13-150x150.webp", "Yono 777 APK 2026 – Gaming Features, Registration & Download Information"],
  ["Yono Slots", "yono-slots-app/", "2026/06/logo-48-2.webp", "Yono Slots APK 2026 – App Features, Version & Installation"],
  ["Yono Rummy", "yono-rummy-apk/", "2026/08/Yono-Rummy-Apk-150x150.png", "Yono Rummy APK 2026 – Rummy Games, Registration & Android Guide"],
  ["Yono Games", "yono-games/", "2026/08/Yono-Games-Apk-150x150.jpg", "Yono Games APK 2026 – All Yono Games, Features & App Information"],
  ["Yono VIP", "yono-vip/", "2026/06/logo-70-150x150.webp", "Yono VIP APK 2026 – Registration, App Features & Bonus Details"],
  ["Yono Arcade", "yono-arcade/", "2026/06/logo-38-150x150.webp", "Yono Arcade APK 2026 – Gaming Features & Installation Guide"],
  ["Spin Crush", "spin-crush/", "2026/06/logo-15-150x150.webp", "Spin Crush APK 2026 – Android App Features & Version Details"],
  ["Spin Dost", "spin-dost/", "2026/11/Spin-Dost-Logo-150x150.png", "Spin Dost 2026 – Dostt Spin & Win, Features & App Information"],
  ["123 Rummy", "123-rummy/", "2026/11/123-Rummy-Logo-150x150.jpg", "123 Rummy APK 2026 – Rummy App Features & Registration Guide"],
  ["567 Slots", "567-slots-2/", "2026/08/file_0000000015308208a351441de7196006-1-150x150.png", "567 Slots APK 2026 – Gaming Features & Android App Information"],
  ["Rummy 91", "rummy-91/", "2026/07/logo-21-150x150.webp", "Rummy 91 APK 2026 – Registration, Login & Installation Guide"],
  ["IND Slots", "ind-slots/", "2026/06/logo-42-150x150.webp", "IND Slots APK 2026 – App Features & Android Version Details"],
  ["Rush Gala", "rush-gala/", "2026/11/Rush-Gala-Logo-150x150.webp", "Rush Gala APK 2026 – New App Features, Registration & Updates"],
  ["Gold Rummy", "golds-rummy/", "2026/08/Gold-Rummy-1-150x150.webp", "Gold Rummy APK 2026 – Android Gaming Features & Installation"],
  ["Spin Rummy", "spin-rummy/", "2026/10/PHOTO-2026-10-29-23-14-18-150x150.jpg", "Spin Rummy APK 2026 – App Features, Registration & Download Guide"],
  ["Jaiho 91", "jaiho-91/", "2026/07/b8969452-dce7-4e5f-8c95-565b5a5353d8-150x150.webp", "Jaiho 91 APK 2026 – Registration, Features & App Information"],
  ["Jaiho 777", "jaiho-777-apk/", "2026/07/logo-19-150x150.webp", "Jaiho 777 APK 2026 – Android App Guide & Gaming Features"],
  ["Jaiho Play", "jaiho-play/", "2026/10/Jaiho-Play-150x150.jpg", "Jaiho Play APK 2026 – Registration, Version Details & Features"],
  ["Jeet Spin", "jeet-spin/", "2026/09/images-6-150x150.jpeg", "Jeet Spin APK 2026 – App Information, Features & Installation"],
  ["Money Rummy", "money-rummy/", "2026/09/Money-Rummy-150x150.webp", "Money Rummy APK 2026 – Rummy App Features & Registration"],
  ["Diwa Win", "diwa-win/", "2026/07/IMG_20260722_034022_489-150x150.webp", "Diwa Win APK 2026 – Android App Guide & Registration Details"],
  ["Diwa Game", "diwa-game-2/", "2026/07/789-2-150x150.webp", "Diwa Game APK 2026 – App Features, Version & Installation"],
  ["Spin Winner", "spin-winner/", "2026/06/logo-32-150x150.webp", "Spin Winner APK 2026 – Spin Game Features & App Information"],
  ["Spin Gold", "spin-gold/", "2026/06/logo-30-150x150.webp", "Spin Gold APK 2026 – Android App Features & Installation Guide"],
  ["Good Slots", "good-slots-app/", "2026/07/789-1-150x150.png", "Good Slots APK 2026 – Gaming App Features & Registration"],
  ["Maha Games", "maha-games/", "2026/08/Maha-GAme-Yono-Logo-Png-150x150.jpg", "Maha Games APK 2026 – Yono Games Features & Android Guide"],
  ["Spin Dosti", "spin-dosti/", "2026/12/Spin-Gold-New-Logo-150x150.png", "Spin Dosti 2026 – Dost Spin, Wallet Information & Features"],
  ["Joy Rummy", "joy-rummy-2/", "2026/07/icon_1771269375_962.webp", "Joy Rummy APK 2026 – Card Game Features & Installation"],
  ["Max Rummy", "max-rummy-apk/", "2026/08/max-rummy-Yono-Games-Maha-Yono-150x150.webp", "Max Rummy APK 2026 – Registration, App Features & Version Details"],
  ["Game Rummy", "game-rummy/", "2026/07/logo-18-150x150.webp", "Game Rummy APK 2026 – Android App Features & Login Guide"],
  ["Rummy 888", "rummy-888/", "2026/07/rummy_888-150x150.webp", "Rummy 888 APK 2026 – App Features, Registration & Installation"],
].map(([name, slug, logo, title], idx) => ({
  name,
  slug,
  url: `/game/${slug}`,
  logo: `${IMG_BASE}${logo}`,
  title,
  rank: idx + 1,
}));

const GAME_LIST = [
  ["Yono Games", "Other", "₹550", "81.2K", "https://abcrummygames.com/wp-content/uploads/2026/11/Yono_Games.png", "/yono-games/"],
  ["567 Slots", "Slots", "₹550", "61.2K", "2026/08/file_0000000015308208a351441de7196006.png", "/567-slots/"],
  ["Yono Rummy", "Rummy", "₹550", "79.2K", "2026/12/Yono-Rummy-Official.jpg", "/yono-rummy/"],
  ["Golds Rummy", "Rummy", "₹199", "Not listed", "2026/08/Upcaming-New-App-Gold-Rummy-.png", "/golds-rummy/"],
  ["Win Rummy", "Rummy", "₹1000", "411.9K", "2026/08/Win-Rummy.webp", "/win-rummy/"],
  ["OK Rummy", "Rummy", "₹550", "436.1K", "2026/07/ok-rummy.webp", "/ok-rummy/"],
  ["Rumble Rummy", "Rummy", "₹550", "425.5K", "2026/07/logo-17.webp", "/rumble-rummy/"],
  ["INR Rummy", "Rummy", "₹550", "129.2K", "2026/07/icon_1767718560_527-1.webp", "/inr-rummy/"],
  ["Club INR", "Other", "₹550", "537.2K", "2026/07/logo-14.webp", "/club-inr/"],
  ["Rummy Ludo", "Rummy", "₹550", "23.4K", "2026/07/logo-51.webp", "/rummy-ludo/"],
  ["Boss Rummy", "Rummy", "₹550", "40.4K", "2026/07/logo-50.webp", "/boss-rummy/"],
  ["Money Rummy", "Rummy", "₹550", "462.9K", "2026/09/Money-Rummy.webp", "/money-rummy/"],
  ["Vip Rummy", "Rummy", "₹35–₹500", "Not listed", "2026/10/IMG_20261021_070039_596.jpg", "/vip-rummy/"],
  ["Jeet Spin", "Spin", "₹550", "336.1K", "2026/09/images-6.jpeg", "/jeet-spin/"],
  ["Spin 101", "Spin", "₹550", "27.7K", "2026/06/logo-31.webp", "/spin-101/"],
  ["IND Rummy", "Rummy", "₹550", "18.1K", "2026/07/logo-9.webp", "/ind-rummy/"],
  ["Yono VIP", "Other", "₹550", "60.1K", "2026/06/logo-70.webp", "/yono-vip/"],
  ["Bingo 101", "Bingo", "₹550", "29.8K", "2026/07/logo-24.webp", "/bingo-101/"],
  ["Rummy 91", "Rummy", "₹550", "401.0K", "2026/07/logo-21.webp", "/rummy-91/"],
  ["Gold Rummy", "Rummy", "₹1000", "311.9K", "2026/08/Upcaming-New-App-Gold-Rummy-1-1.png", "/gold-rummy/"],
  ["Maha Yono Games", "Other", "Not listed", "Not listed", "2026/08/cropped-YonoMahaGames-Logo-Pngs.png", "/maha-yono-games/"],
  ["Hi Rummy", "Rummy", "₹550", "48.8K", "2026/08/HiRummy-apk.webp", "/hi-rummy/"],
  ["Gogo Rummy", "Rummy", "₹550", "47.7K", "2026/06/logo-36.webp", "/gogo-rummy/"],
  ["Rummy 77", "Rummy", "₹550", "39.1K", "2026/08/rummy-77-Apk.webp", "/rummy-77/"],
  ["Max Rummy", "Rummy", "₹50–₹500", "41.9K", "2026/08/max-rummy-Yono-Games-Maha-Yono.webp", "/max-rummy/"],
  ["Dhan Game", "Other", "₹1000", "321.9K", "2026/08/Dhan-Game-Maha-Games-Yono.jpg", "/dhan-game/"],
  ["Slots Spin", "Spin", "₹550", "55.1K", "2026/08/Slots-Spin-Yono-Maha-Games.png", "/slots-spin/"],
  ["Spin 777", "Spin", "₹550", "23.5K", "2026/08/unnamed-1.webp", "/spin-777/"],
  ["Share Slots", "Slots", "₹550", "47.6K", "2026/07/logo-68.webp", "/share-slots/"],
  ["Maha Games", "Other", "₹550", "45.5K", "2026/07/logo-3-1.webp", "/maha-games/"],
  ["INR Slots", "Slots", "₹1200", "Not listed", "2026/08/images.jpeg", "/inr-slots/"],
  ["Joy Rummy", "Rummy", "₹550", "Not listed", "2026/07/icon_1771269375_962-1.webp", "/joy-rummy/"],
  ["Ever 777", "Slots", "₹550", "42.3K", "2026/07/ever777-1.webp", "/ever-777/"],
  ["Rummy 888", "Rummy", "₹550", "37.0K", "2026/07/rummy_888.webp", "/rummy-888/"],
  ["777 Game", "Slots", "₹550", "38.2K", "2026/07/logo-67-1.webp", "/777-game/"],
  ["Hindi 777", "Slots", "₹550", "41.2K", "2026/07/148-1-1.webp", "/hindi-777/"],
  ["Good Slots", "Slots", "₹550", "85.4K", "2026/07/789-1.png", "/good-slots/"],
  ["Game Rummy", "Rummy", "₹550", "522.3K", "2026/07/logo-18.webp", "/game-rummy/"],
  ["Yes Spin", "Spin", "₹550", "42.4K", "2026/07/logo-1-1-1.webp", "/yes-spin/"],
  ["Love Rummy", "Rummy", "₹550", "47.5K", "2026/07/logo-12.webp", "/love-rummy/"],
  ["IND Club", "Other", "₹550", "31.8K", "2026/07/logo-6.webp", "/ind-club/"],
  ["Top Rummy", "Rummy", "₹550", "23.4K", "2026/07/logo-8-1.webp", "/top-rummy/"],
  ["Saga Slots", "Slots", "₹550", "86.4K", "2026/07/logo-11.webp", "/saga-slots/"],
  ["ABC Rummy", "Rummy", "₹550", "82.2K", "2026/07/cropped-icon_1765699052_533.webp", "/abc-rummy/"],
  ["YN 777", "Slots", "₹550", "29.6K", "2026/07/logo-1.webp", "/yn-777/"],
  ["Neta VIP", "Other", "₹550", "95.7K", "https://abcrummygames.com/wp-content/uploads/2026/11/Neta_Vip.webp", "/neta-vip/"],
  ["Slots Spin Yono", "Spin", "₹257", "Not listed", "2026/08/Slots-Spin-Yono-Maha-Games.png", "/slots-spin-yono/"],
  ["101 Z", "Other", "₹550", "74.8K", "2026/06/logo-44.webp", "/101-z/"],
  ["YONO Slots", "Slots", "₹555", "32.9K", "2026/06/logo-48-2.webp", "/yono-slots/"],
  ["Slots Winner", "Slots", "₹550", "62.2K", "2026/06/logo-34.webp", "/slots-winner/"],
  ["789 Jackpots Yono", "Slots", "₹550", "71.7K", "2026/06/logo-45.webp", "/789-jackpots-yono/"],
  ["Spin Gold", "Spin", "₹550", "66.6K", "2026/06/logo-30.webp", "/spin-gold/"],
  ["Spin Crush", "Spin", "₹550", "33.0K", "2026/06/logo-15.webp", "/spin-crush/"],
  ["MBM Bet", "Bet", "₹550", "78.1K", "2026/06/logo-27.webp", "/mbm-bet/"],
  ["Yono 777", "Slots", "₹550", "79.0K", "2026/06/logo-13.webp", "/yono-777/"],
  ["MDM Bet", "Bet", "₹550", "67.6K", "2026/06/MDM-Bet-APk.jpeg", "/mdm-bet/"],
  ["MKM Bet", "Bet", "₹550", "60.3K", "2026/06/vpb4eskwziiuwknhqhqf.webp", "/mkm-bet/"],
  ["Spin Lucky", "Spin", "₹550", "66.5K", "2026/06/logo-54.webp", "/spin-lucky/"],
  ["BET 213", "Bet", "₹550", "78.0K", "2026/06/logo-35.webp", "/bet-213/"],
  ["IND Slots", "Slots", "₹550", "62.4K", "https://abcrummygames.com/wp-content/uploads/2026/11/Ind_Slots.png", "/ind-slots/"],
  ["Spin Winner", "Spin", "₹550", "340.0K", "2026/06/logo-32.webp", "/spin-winner/"],
  ["Yono Arcade", "Arcade", "₹550", "531.9K", "2026/06/logo-38.webp", "/yono-arcade/"],
  ["My 777 Yono", "Slots", "Not listed", "Not listed", "2026/06/IMG_20251020_014914_473.webp", "/my-777-yono/"],
].map(([name, cat, bonus, players, logo, link]) => ({
  name,
  cat,
  bonus,
  players,
  logo: logo.startsWith("http") ? logo : `${IMG_BASE}${logo}`,
  link,
}));

const PER_PAGE = 18;
const STEP = 20;
const norm = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9]/g, "");
const isHttpUrl = (u) => typeof u === "string" && /^https?:\/\//i.test(u.trim());

function FallbackImg({ src, fallbackSrc, alt, className, fallbackClass, size }) {
  const [stage, setStage] = useState(0);
  const current = stage === 0 ? src : stage === 1 ? fallbackSrc : null;
  if (!current) {
    return <span className={fallbackClass}>{alt.charAt(0)}</span>;
  }
  return (
    <img
      className={className}
      src={current}
      alt={alt}
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      onError={() => setStage((s) => (s === 0 && fallbackSrc ? 1 : 2))}
    />
  );
}

export default function AllYonoAppsPage() {
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [cat, setCat] = useState("All");
  const [shown, setShown] = useState(STEP);
  const [dbApps, setDbApps] = useState(() => cachedApps() || []);
  const catalogueRef = useRef(null);

  useEffect(() => {
    loadApps().then((l) => {
      if (Array.isArray(l) && l.length) setDbApps(l);
    });
  }, []);

  const dbByNorm = useMemo(() => {
    const map = new Map();
    dbApps.forEach((d) => {
      if (d?.slug) map.set(norm(d.slug), d);
      if (d?.name) map.set(norm(d.name), d);
    });
    return map;
  }, [dbApps]);

  const filteredCat = useMemo(() => {
    const term = q.toLowerCase().trim();
    return CATALOGUE_APPS.filter((a) => a.name.toLowerCase().includes(term));
  }, [q]);

  const totalPages = Math.max(1, Math.ceil(filteredCat.length / PER_PAGE));
  const safePage = Math.max(1, Math.min(page, totalPages));
  const visibleCat = filteredCat.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);
  const mid = Math.ceil(visibleCat.length / 2);

  const cats = useMemo(() => {
    const list = ["All"];
    GAME_LIST.forEach((g) => {
      if (!list.includes(g.cat)) list.push(g.cat);
    });
    return list;
  }, []);

  const filteredGames = useMemo(
    () => GAME_LIST.filter((g) => cat === "All" || g.cat === cat),
    [cat]
  );

  const goPage = (p) => {
    setPage(p);
    if (catalogueRef.current) {
      const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      catalogueRef.current.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    }
  };

  const renderCard = (a) => {
    const dbMatch = dbByNorm.get(norm(a.slug.replace(/\/+$/, ""))) || dbByNorm.get(norm(a.name));
    return (
      <div key={a.name + a.rank} className="card">
        <span className="rk">{String(a.rank).padStart(2, "0")}</span>
        <Link to={a.url} aria-label={`${a.name} app information`}>
          <FallbackImg src={a.logo} fallbackSrc={dbMatch?.icon_url} alt={`${a.name} logo`} className="" fallbackClass="ic-ph" size={56} />
        </Link>
        <div>
          <h3><Link to={a.url}>{a.name}</Link></h3>
          <p className="t">{a.title}</p>
        </div>
        <Link className="v" to={a.url} aria-label={`View ${a.name}`}>View App →</Link>
      </div>
    );
  };

  return (
    <>
      <Seo
        title="All Yono Games APK – Yono Rummy & New Apps List 2026 | ABC Rummy Games"
        description="Browse All Yono Games, All Yono Apps and New Yono Games in one place. Check app details, bonus, minimum withdrawal and download pages."
        path="/apps/"
      />
      <div id="ayAppsPage">
        <header className="hero">
          <div className="wrap">
            <div className="hero-card">
              <span className="label">Complete App Catalogue</span>
              <h1>All Yono Games APK – <span>Yono Rummy</span> &amp; New Apps List 2026</h1>
              <p>
                <strong>All Yono Games APK (2026 New List)</strong> brings Android gaming apps together in one place, including <Link className="kw" to="/yono-games/">Yono Games</Link>, <Link className="kw" to="/all-yono-games/">All Yono Games</Link>, <Link className="kw" to="/apps/">All Yono Apps</Link>, <strong>Yono All Apps</strong> and <strong>Yono Game APK</strong>. Check app details for Yono Rummy, Yono 777, Yono VIP and new rummy apps, with reported ₹41 to ₹51 welcome bonus offers and a ₹100 UPI withdrawal requirement.
              </p>
              <p>
                <strong>Yono Games</strong> is linked with multi-game Android apps that cover cricket, football, kabaddi, rummy, poker, ludo and other interactive games. The <Link className="kw" to="/new-yono-games/">New Yono Games</Link> collection shares APK details, game features, version updates and reward information. Offers and availability depend on each app&apos;s terms and on applicable laws.
              </p>
              <nav className="pills" aria-label="Gaming app categories">
                <Link className="p" to="/yono-games/">Yono Games →</Link>
                <Link to="/apps/">All Yono Apps →</Link>
                <Link to="/all-yono-games/">All Yono Games →</Link>
                <Link to="/new-yono-games/">New Yono Games →</Link>
              </nav>
            </div>
          </div>
        </header>

        <main className="wrap">
          <section className="sec" id="catalogue" ref={catalogueRef}>
            <h2>App Catalogue</h2>
            <p className="sub">Search the guide and open a full app page for features, version details and installation help.</p>
            <div className="bar">
              <label className="search">
                <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="M16 16l5 5" /></svg>
                <input
                  id="q"
                  type="search"
                  value={q}
                  onChange={(e) => { setQ(e.target.value); setPage(1); }}
                  placeholder="Search apps..."
                  aria-label="Search gaming apps"
                  autoComplete="off"
                />
              </label>
              <span className="count" id="cc" aria-live="polite">{visibleCat.length} / {filteredCat.length} Apps</span>
            </div>

            <div className="grid" id="g1">{visibleCat.slice(0, mid).map(renderCard)}</div>

            {visibleCat.length > 0 && (
              <div className="tg" id="tg">
                <div><b>Join our Telegram</b><span>New Yono Games &amp; app updates</span></div>
                <a href="https://t.me/+u4jd9lJSP74zOWU1" target="_blank" rel="noopener noreferrer">
                  <svg viewBox="0 0 24 24"><path d="M21.5 3.5L2.5 11l6 2.2L10.8 20l3-4.2 4.7 3.5L21.5 3.5zM8.5 13.2l9-6.2" /></svg>Join now
                </a>
              </div>
            )}

            <div className="grid" id="g2">{visibleCat.slice(mid).map(renderCard)}</div>
            {visibleCat.length === 0 && <p className="empty" id="em">No matching apps found.</p>}

            {totalPages > 1 && (
              <nav className="pages" id="pg" aria-label="App catalogue pages">
                <button type="button" disabled={safePage === 1} onClick={() => goPage(safePage - 1)}>« Prev</button>
                {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((p) => (
                  <button
                    key={p}
                    type="button"
                    className={p === safePage ? "on" : undefined}
                    aria-current={p === safePage ? "page" : undefined}
                    onClick={() => goPage(p)}
                  >
                    {p}
                  </button>
                ))}
                <button type="button" disabled={safePage === totalPages} onClick={() => goPage(safePage + 1)}>Next »</button>
              </nav>
            )}
          </section>

          <section className="sec" id="games">
            <h2>New Yono Games List</h2>
            <p className="sub">Compare reported sign-up bonus, minimum withdrawal and players, then open the app page.</p>
            <div className="chips" id="chips">
              {cats.map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={c === cat}
                  onClick={() => { setCat(c); setShown(STEP); }}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="list" id="gl">
              {filteredGames.slice(0, shown).map((g) => {
                const slugKey = g.link.replace(/^\/|\/$/g, "");
                const dbMatch = dbByNorm.get(norm(slugKey)) || dbByNorm.get(norm(g.name));
                const directDownload = isHttpUrl(dbMatch?.download_url) ? dbMatch.download_url.trim() : null;
                const fallbackTarget = dbMatch ? `/game/${dbMatch.slug}/` : `/game/${slugKey}/`;
                const hasPlayers = /\d/.test(g.players);
                const dlIcon = (
                  <svg viewBox="0 0 24 24"><path d="M12 3v12M7 11l5 5 5-5M4 20h16" /></svg>
                );
                return (
                  <article key={g.name + g.link} className="row">
                    <FallbackImg src={g.logo} fallbackSrc={dbMatch?.icon_url} alt={`${g.name} logo`} className="ic" fallbackClass="ic" size={58} />
                    <div>
                      <h3>{g.name}<em>{g.cat}</em></h3>
                      <div className="m">
                        <span className="bn">Bonus <b>{g.bonus}</b></span>
                        <span>Withdraw <b>₹100</b></span>
                        {hasPlayers ? <span><b>{g.players}</b> players</span> : <span>Players not listed</span>}
                      </div>
                    </div>
                    {directDownload ? (
                      <a
                        className="dl"
                        href={directDownload}
                        target="_blank"
                        rel="noopener noreferrer nofollow"
                        aria-label={`Download ${g.name}`}
                      >
                        {dlIcon}Download
                      </a>
                    ) : (
                      <Link className="dl" to={fallbackTarget} aria-label={`Download ${g.name}`}>
                        {dlIcon}Download
                      </Link>
                    )}
                  </article>
                );
              })}
            </div>
            {shown < filteredGames.length && (
              <button className="more" id="more" type="button" onClick={() => setShown((s) => s + STEP)}>
                Show more apps ({Math.max(0, filteredGames.length - shown)} left)
              </button>
            )}
          </section>

          <section className="sec content">
            <h2>About All Yono Games</h2>
            <p><strong>All Yono Games</strong> is a collection of Android gaming apps that cover traditional Indian card games, casual entertainment, puzzle games and multi-game platforms. Each app may offer different gameplay formats, registration options and software features.</p>
            <p>The <Link className="kw" to="/yono-games/">Yono Games</Link> collection includes apps linked with cricket, football, kabaddi, rummy, poker and ludo. The categories you see depend on the publisher and the app version.</p>

            <h2>Yono Rummy APK &amp; Android App Details</h2>
            <p><Link to="/game/yono-rummy-apk/">Yono Rummy</Link> is an Android card-game app from the Yono gaming collection. You can review its APK details, game formats, Android compatibility and installation requirements.</p>
            <p>Some rummy apps include practice modes and traditional 13-card play. Features, account verification and promotional conditions can differ between versions.</p>

            <h2>All Yono Apps &amp; New Yono Games List</h2>
            <p>The <Link className="kw" to="/apps/">All Yono Apps</Link> catalogue holds app details for <Link to="/game/win-rummy-apk/">Win Rummy</Link>, <Link to="/game/yono-777/">Yono 777</Link>, <Link to="/game/yono-vip/">Yono VIP</Link>, <Link to="/game/jaiho-91/">Jaiho 91</Link>, <Link to="/game/spin-dost/">Spin Dost</Link> and other titles.</p>
            <p>More Android app information is in the <Link className="kw" to="/new-yono-games/">New Yono Games</Link> section. Read each app description for version details, game features and publisher requirements.</p>

            <h2>Yono Games APK Download Information</h2>
            <p>Before you install an Android APK, check the developer, software version, requested permissions and download source. Similar app names do not always mean the same developer or publisher.</p>

            <h2>Yono Games Registration &amp; App Features</h2>
            <p>Registration steps vary from app to app. Read the publisher&apos;s account policy, privacy information and age limits before you share personal details.</p>
            <p>Reported promotional offers and withdrawal limits depend on eligibility rules and applicable laws. Financial rewards are not guaranteed.</p>

            <div className="stats">
              <div><b id="s1">{CATALOGUE_APPS.length} Apps</b><span>App Catalogue</span></div>
              <div><b>Android</b><span>APK Information</span></div>
              <div><b>2026</b><span>App Guide Edition</span></div>
            </div>

            <p><strong>ऑल योनो गेम्स, योनो रम्मी, योनो स्लॉट्स और नए योनो ऐप्स</strong> की जानकारी एक ही जगह पाएं। APK डाउनलोड करने से पहले ऐप का वर्जन, बोनस की शर्तें और यूपीआई निकासी की जानकारी ज़रूर जांचें।</p>

            <h2>Frequently Asked Questions</h2>
            <details><summary>What is All Yono Games?</summary><p>All Yono Games is a collection of Android gaming app information that covers rummy, casual games, slots and other entertainment categories.</p></details>
            <details><summary>What is Yono Games APK?</summary><p>Yono Games APK refers to Android installation packages from apps that use the Yono Games name. Developers and features can differ.</p></details>
            <details><summary>Where can I find the All Yono Apps list?</summary><p>Open the <Link className="kw" to="/apps/">All Yono Apps</Link> page to see the full app catalogue.</p></details>
            <details><summary>Are Yono Games and Yono Rummy the same app?</summary><p>Not always. Apps with similar names can have different developers, game formats and software requirements.</p></details>
            <details><summary>Are app bonuses and withdrawals guaranteed?</summary><p>No. Promotional offers, eligibility rules and withdrawal conditions differ for each app.</p></details>
            <details><summary>Are third-party APK files safe?</summary><p>Their security cannot be guaranteed. Check the developer and download source before you install any app.</p></details>

            <p className="notice"><strong>18+ Notice:</strong> Real-money gaming involves financial risk and may be restricted or prohibited under applicable laws. Third-party APK security, rewards and withdrawals are not guaranteed.</p>
          </section>
        </main>

        <footer className="wrap foot">&copy; 2026 ABC Rummy Games. All rights reserved.</footer>
      </div>
    </>
  );
}
