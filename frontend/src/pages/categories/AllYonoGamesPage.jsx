import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Seo } from "../../components/Seo";
import { loadApps, cachedApps } from "../../lib/appsCache";
import "./AllYonoGamesPage.css";

const RAW_APPS = [
  { name: "Yono Games", logo: "https://abcrummygames.com/wp-content/uploads/2026/11/Yono_Games.png", cat: "Other", bonus: "₹550", withdraw: "₹100", rating: "", players: "81.2K", link: "/yono-games/" },
  { name: "567 Slots", logo: "https://abcrummygames.com/wp-content/uploads/2026/08/file_0000000015308208a351441de7196006.png", cat: "Slots", bonus: "₹550", withdraw: "₹100", rating: "", players: "61.2K", link: "/567-slots/" },
  { name: "Yono Rummy", logo: "https://abcrummygames.com/wp-content/uploads/2026/12/Yono-Rummy-Official.jpg", cat: "Rummy", bonus: "₹550", withdraw: "₹100", rating: "", players: "79.2K", link: "/yono-rummy/" },
  { name: "Golds Rummy", logo: "https://abcrummygames.com/wp-content/uploads/2026/08/Upcaming-New-App-Gold-Rummy-.png", cat: "Rummy", bonus: "₹199", withdraw: "₹100", rating: "", players: "Not listed", link: "/golds-rummy/" },
  { name: "Win Rummy", logo: "https://abcrummygames.com/wp-content/uploads/2026/08/Win-Rummy.webp", cat: "Rummy", bonus: "₹1000", withdraw: "₹100", rating: "", players: "411.9K", link: "/win-rummy/" },
  { name: "OK Rummy", logo: "https://abcrummygames.com/wp-content/uploads/2026/07/ok-rummy.webp", cat: "Rummy", bonus: "₹550", withdraw: "₹100", rating: "", players: "436.1K", link: "/ok-rummy/" },
  { name: "Rumble Rummy", logo: "https://abcrummygames.com/wp-content/uploads/2026/07/logo-17.webp", cat: "Rummy", bonus: "₹550", withdraw: "₹100", rating: "", players: "425.5K", link: "/rumble-rummy/" },
  { name: "INR Rummy", logo: "https://abcrummygames.com/wp-content/uploads/2026/07/icon_1767718560_527-1.webp", cat: "Rummy", bonus: "₹550", withdraw: "₹100", rating: "", players: "129.2K", link: "/inr-rummy/" },
  { name: "Club INR", logo: "https://abcrummygames.com/wp-content/uploads/2026/07/logo-14.webp", cat: "Other", bonus: "₹550", withdraw: "₹100", rating: "", players: "537.2K", link: "/club-inr/" },
  { name: "Rummy Ludo", logo: "https://abcrummygames.com/wp-content/uploads/2026/07/logo-51.webp", cat: "Rummy", bonus: "₹550", withdraw: "₹100", rating: "", players: "23.4K", link: "/rummy-ludo/" },
  { name: "Boss Rummy", logo: "https://abcrummygames.com/wp-content/uploads/2026/07/logo-50.webp", cat: "Rummy", bonus: "₹550", withdraw: "₹100", rating: "", players: "40.4K", link: "/boss-rummy/" },
  { name: "Money Rummy", logo: "https://abcrummygames.com/wp-content/uploads/2026/09/Money-Rummy.webp", cat: "Rummy", bonus: "₹550", withdraw: "₹100", rating: "", players: "462.9K", link: "/money-rummy/" },
  { name: "Vip Rummy", logo: "https://abcrummygames.com/wp-content/uploads/2026/10/IMG_20261021_070039_596.jpg", cat: "Rummy", bonus: "₹35–₹500", withdraw: "₹100", rating: "", players: "Not listed", link: "/vip-rummy/" },
  { name: "Jeet Spin", logo: "https://abcrummygames.com/wp-content/uploads/2026/09/images-6.jpeg", cat: "Spin", bonus: "₹550", withdraw: "₹100", rating: "", players: "336.1K", link: "/jeet-spin/" },
  { name: "Spin 101", logo: "https://abcrummygames.com/wp-content/uploads/2026/06/logo-31.webp", cat: "Spin", bonus: "₹550", withdraw: "₹100", rating: "", players: "27.7K", link: "/spin-101/" },
  { name: "IND Rummy", logo: "https://abcrummygames.com/wp-content/uploads/2026/07/logo-9.webp", cat: "Rummy", bonus: "₹550", withdraw: "₹100", rating: "", players: "18.1K", link: "/ind-rummy/" },
  { name: "Yono VIP", logo: "https://abcrummygames.com/wp-content/uploads/2026/06/logo-70.webp", cat: "Other", bonus: "₹550", withdraw: "₹100", rating: "", players: "60.1K", link: "/yono-vip/" },
  { name: "Bingo 101", logo: "https://abcrummygames.com/wp-content/uploads/2026/07/logo-24.webp", cat: "Bingo", bonus: "₹550", withdraw: "₹100", rating: "", players: "29.8K", link: "/bingo-101/" },
  { name: "Rummy 91", logo: "https://abcrummygames.com/wp-content/uploads/2026/07/logo-21.webp", cat: "Rummy", bonus: "₹550", withdraw: "₹100", rating: "", players: "401.0K", link: "/rummy-91/" },
  { name: "Gold Rummy", logo: "https://abcrummygames.com/wp-content/uploads/2026/08/Upcaming-New-App-Gold-Rummy-1-1.png", cat: "Rummy", bonus: "₹1000", withdraw: "₹100", rating: "", players: "311.9K", link: "/gold-rummy/" },
  { name: "Maha Yono Games", logo: "https://abcrummygames.com/wp-content/uploads/2026/08/cropped-YonoMahaGames-Logo-Pngs.png", cat: "Other", bonus: "Not listed", withdraw: "₹100", rating: "", players: "Not listed", link: "/maha-yono-games/" },
  { name: "Hi Rummy", logo: "https://abcrummygames.com/wp-content/uploads/2026/08/HiRummy-apk.webp", cat: "Rummy", bonus: "₹550", withdraw: "₹100", rating: "", players: "48.8K", link: "/hi-rummy/" },
  { name: "Gogo Rummy", logo: "https://abcrummygames.com/wp-content/uploads/2026/06/logo-36.webp", cat: "Rummy", bonus: "₹550", withdraw: "₹100", rating: "", players: "47.7K", link: "/gogo-rummy/" },
  { name: "Rummy 77", logo: "https://abcrummygames.com/wp-content/uploads/2026/08/rummy-77-Apk.webp", cat: "Rummy", bonus: "₹550", withdraw: "₹100", rating: "", players: "39.1K", link: "/rummy-77/" },
  { name: "Max Rummy", logo: "https://abcrummygames.com/wp-content/uploads/2026/08/max-rummy-Yono-Games-Maha-Yono.webp", cat: "Rummy", bonus: "₹50–₹500", withdraw: "₹100", rating: "", players: "41.9K", link: "/max-rummy/" },
  { name: "Dhan Game", logo: "https://abcrummygames.com/wp-content/uploads/2026/08/Dhan-Game-Maha-Games-Yono.jpg", cat: "Other", bonus: "₹1000", withdraw: "₹100", rating: "", players: "321.9K", link: "/dhan-game/" },
  { name: "Slots Spin", logo: "https://abcrummygames.com/wp-content/uploads/2026/08/Slots-Spin-Yono-Maha-Games.png", cat: "Spin", bonus: "₹550", withdraw: "₹100", rating: "", players: "55.1K", link: "/slots-spin/" },
  { name: "Spin 777", logo: "https://abcrummygames.com/wp-content/uploads/2026/08/unnamed-1.webp", cat: "Spin", bonus: "₹550", withdraw: "₹100", rating: "", players: "23.5K", link: "/spin-777/" },
  { name: "Share Slots", logo: "https://abcrummygames.com/wp-content/uploads/2026/07/logo-68.webp", cat: "Slots", bonus: "₹550", withdraw: "₹100", rating: "", players: "47.6K", link: "/share-slots/" },
  { name: "Maha Games", logo: "https://abcrummygames.com/wp-content/uploads/2026/07/logo-3-1.webp", cat: "Other", bonus: "₹550", withdraw: "₹100", rating: "", players: "45.5K", link: "/maha-games/" },
  { name: "INR Slots", logo: "https://abcrummygames.com/wp-content/uploads/2026/08/images.jpeg", cat: "Slots", bonus: "₹1200", withdraw: "₹100", rating: "", players: "Not listed", link: "/inr-slots/" },
  { name: "Joy Rummy", logo: "https://abcrummygames.com/wp-content/uploads/2026/07/icon_1771269375_962-1.webp", cat: "Rummy", bonus: "₹550", withdraw: "₹100", rating: "", players: "Not listed", link: "/joy-rummy/" },
  { name: "Ever 777", logo: "https://abcrummygames.com/wp-content/uploads/2026/07/ever777-1.webp", cat: "Slots", bonus: "₹550", withdraw: "₹100", rating: "", players: "42.3K", link: "/ever-777/" },
  { name: "Rummy 888", logo: "https://abcrummygames.com/wp-content/uploads/2026/07/rummy_888.webp", cat: "Rummy", bonus: "₹550", withdraw: "₹100", rating: "", players: "37.0K", link: "/rummy-888/" },
  { name: "777 Game", logo: "https://abcrummygames.com/wp-content/uploads/2026/07/logo-67-1.webp", cat: "Slots", bonus: "₹550", withdraw: "₹100", rating: "", players: "38.2K", link: "/777-game/" },
  { name: "Hindi 777", logo: "https://abcrummygames.com/wp-content/uploads/2026/07/148-1-1.webp", cat: "Slots", bonus: "₹550", withdraw: "₹100", rating: "", players: "41.2K", link: "/hindi-777/" },
  { name: "Good Slots", logo: "https://abcrummygames.com/wp-content/uploads/2026/07/789-1.png", cat: "Slots", bonus: "₹550", withdraw: "₹100", rating: "", players: "85.4K", link: "/good-slots/" },
  { name: "Game Rummy", logo: "https://abcrummygames.com/wp-content/uploads/2026/07/logo-18.webp", cat: "Rummy", bonus: "₹550", withdraw: "₹100", rating: "", players: "522.3K", link: "/game-rummy/" },
  { name: "Yes Spin", logo: "https://abcrummygames.com/wp-content/uploads/2026/07/logo-1-1-1.webp", cat: "Spin", bonus: "₹550", withdraw: "₹100", rating: "", players: "42.4K", link: "/yes-spin/" },
  { name: "Love Rummy", logo: "https://abcrummygames.com/wp-content/uploads/2026/07/logo-12.webp", cat: "Rummy", bonus: "₹550", withdraw: "₹100", rating: "", players: "47.5K", link: "/love-rummy/" },
  { name: "IND Club", logo: "https://abcrummygames.com/wp-content/uploads/2026/07/logo-6.webp", cat: "Other", bonus: "₹550", withdraw: "₹100", rating: "", players: "31.8K", link: "/ind-club/" },
  { name: "Top Rummy", logo: "https://abcrummygames.com/wp-content/uploads/2026/07/logo-8-1.webp", cat: "Rummy", bonus: "₹550", withdraw: "₹100", rating: "", players: "23.4K", link: "/top-rummy/" },
  { name: "Saga Slots", logo: "https://abcrummygames.com/wp-content/uploads/2026/07/logo-11.webp", cat: "Slots", bonus: "₹550", withdraw: "₹100", rating: "", players: "86.4K", link: "/saga-slots/" },
  { name: "ABC Rummy", logo: "https://abcrummygames.com/wp-content/uploads/2026/07/cropped-icon_1765699052_533.webp", cat: "Rummy", bonus: "₹550", withdraw: "₹100", rating: "", players: "82.2K", link: "/abc-rummy/" },
  { name: "YN 777", logo: "https://abcrummygames.com/wp-content/uploads/2026/07/logo-1.webp", cat: "Slots", bonus: "₹550", withdraw: "₹100", rating: "", players: "29.6K", link: "/yn-777/" },
  { name: "Neta VIP", logo: "https://abcrummygames.com/wp-content/uploads/2026/11/Neta_Vip.webp", cat: "Other", bonus: "₹550", withdraw: "₹100", rating: "", players: "95.7K", link: "/neta-vip/" },
  { name: "Slots Spin Yono", logo: "https://abcrummygames.com/wp-content/uploads/2026/08/Slots-Spin-Yono-Maha-Games.png", cat: "Spin", bonus: "₹257", withdraw: "₹100", rating: "", players: "Not listed", link: "/slots-spin-yono/" },
  { name: "101 Z", logo: "https://abcrummygames.com/wp-content/uploads/2026/06/logo-44.webp", cat: "Other", bonus: "₹550", withdraw: "₹100", rating: "", players: "74.8K", link: "/101-z/" },
  { name: "YONO Slots", logo: "https://abcrummygames.com/wp-content/uploads/2026/06/logo-48-2.webp", cat: "Slots", bonus: "₹555", withdraw: "₹100", rating: "", players: "32.9K", link: "/yono-slots/" },
  { name: "Slots Winner", logo: "https://abcrummygames.com/wp-content/uploads/2026/06/logo-34.webp", cat: "Slots", bonus: "₹550", withdraw: "₹100", rating: "", players: "62.2K", link: "/slots-winner/" },
  { name: "789 Jackpots Yono", logo: "https://abcrummygames.com/wp-content/uploads/2026/06/logo-45.webp", cat: "Slots", bonus: "₹550", withdraw: "₹100", rating: "", players: "71.7K", link: "/789-jackpots-yono/" },
  { name: "Spin Gold", logo: "https://abcrummygames.com/wp-content/uploads/2026/06/logo-30.webp", cat: "Spin", bonus: "₹550", withdraw: "₹100", rating: "", players: "66.6K", link: "/spin-gold/" },
  { name: "Spin Crush", logo: "https://abcrummygames.com/wp-content/uploads/2026/06/logo-15.webp", cat: "Spin", bonus: "₹550", withdraw: "₹100", rating: "", players: "33.0K", link: "/spin-crush/" },
  { name: "MBM Bet", logo: "https://abcrummygames.com/wp-content/uploads/2026/06/logo-27.webp", cat: "Bet", bonus: "₹550", withdraw: "₹100", rating: "", players: "78.1K", link: "/mbm-bet/" },
  { name: "Yono 777", logo: "https://abcrummygames.com/wp-content/uploads/2026/06/logo-13.webp", cat: "Slots", bonus: "₹550", withdraw: "₹100", rating: "", players: "79.0K", link: "/yono-777/" },
  { name: "MDM Bet", logo: "https://abcrummygames.com/wp-content/uploads/2026/06/MDM-Bet-APk.jpeg", cat: "Bet", bonus: "₹550", withdraw: "₹100", rating: "", players: "67.6K", link: "/mdm-bet/" },
  { name: "MKM Bet", logo: "https://abcrummygames.com/wp-content/uploads/2026/06/vpb4eskwziiuwknhqhqf.webp", cat: "Bet", bonus: "₹550", withdraw: "₹100", rating: "", players: "60.3K", link: "/mkm-bet/" },
  { name: "Spin Lucky", logo: "https://abcrummygames.com/wp-content/uploads/2026/06/logo-54.webp", cat: "Spin", bonus: "₹550", withdraw: "₹100", rating: "", players: "66.5K", link: "/spin-lucky/" },
  { name: "BET 213", logo: "https://abcrummygames.com/wp-content/uploads/2026/06/logo-35.webp", cat: "Bet", bonus: "₹550", withdraw: "₹100", rating: "", players: "78.0K", link: "/bet-213/" },
  { name: "IND Slots", logo: "https://abcrummygames.com/wp-content/uploads/2026/11/Ind_Slots.png", cat: "Slots", bonus: "₹550", withdraw: "₹100", rating: "", players: "62.4K", link: "/ind-slots/" },
  { name: "Spin Winner", logo: "https://abcrummygames.com/wp-content/uploads/2026/06/logo-32.webp", cat: "Spin", bonus: "₹550", withdraw: "₹100", rating: "", players: "340.0K", link: "/spin-winner/" },
  { name: "Yono Arcade", logo: "https://abcrummygames.com/wp-content/uploads/2026/06/logo-38.webp", cat: "Arcade", bonus: "₹550", withdraw: "₹100", rating: "", players: "531.9K", link: "/yono-arcade/" },
  { name: "My 777 Yono", logo: "https://abcrummygames.com/wp-content/uploads/2026/06/IMG_20251020_014914_473.webp", cat: "Slots", bonus: "Not listed", withdraw: "₹100", rating: "", players: "Not listed", link: "/my-777-yono/" }
];

const num = (s) => {
  const m = String(s).replace(/,/g, "").match(/\d+(\.\d+)?/);
  return m ? parseFloat(m[0]) : 0;
};
const playersNum = (s) => {
  const n = num(s);
  return /K/i.test(s) ? n * 1000 : n;
};
const norm = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9]/g, "");
const isHttpUrl = (u) => typeof u === "string" && /^https?:\/\//i.test(u.trim());

function AppRowLogo({ src, fallbackSrc, name }) {
  const [stage, setStage] = useState(0);
  const current = stage === 0 ? src : stage === 1 ? fallbackSrc : null;
  if (!current) {
    return <span className="yg-logo-fallback">{name.charAt(0)}</span>;
  }
  return (
    <img
      className="yg-logo"
      src={current}
      alt={`${name} APK`}
      width={52}
      height={52}
      loading="lazy"
      onError={() => setStage((s) => (s === 0 && fallbackSrc ? 1 : 2))}
    />
  );
}

export default function AllYonoGamesPage() {
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("default");
  const [dbApps, setDbApps] = useState(() => cachedApps() || []);

  useEffect(() => {
    loadApps().then((l) => {
      if (Array.isArray(l) && l.length) setDbApps(l);
    });
  }, []);

  const dbByNorm = useMemo(() => {
    const map = new Map();
    dbApps.forEach((d) => {
      if (d?.name) map.set(norm(d.name), d);
      if (d?.slug) map.set(norm(d.slug), d);
    });
    return map;
  }, [dbApps]);

  const cats = useMemo(() => {
    const list = ["All"];
    RAW_APPS.forEach((a) => {
      if (!list.includes(a.cat)) list.push(a.cat);
    });
    return list;
  }, []);

  const items = useMemo(() => {
    const query = q.toLowerCase();
    const filtered = RAW_APPS.filter(
      (a) => (cat === "All" || a.cat === cat) && (!query || a.name.toLowerCase().includes(query))
    );
    if (sort === "players") return [...filtered].sort((a, b) => playersNum(b.players) - playersNum(a.players));
    if (sort === "bonus") return [...filtered].sort((a, b) => num(b.bonus) - num(a.bonus));
    if (sort === "name") return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    return filtered;
  }, [cat, q, sort]);

  return (
    <>
      <Seo
        title="All Yono Games – Complete Yono App List 2026 | ABC Rummy Games"
        description="Browse the full All Yono Games list in one place: Yono Games, Yono Rummy APK, slots, spin, bingo and arcade apps. Filter by category, search by app name and compare reported bonus points."
        path="/all-yono-games/"
      />
      <div id="ygList">
        <section className="yg-hero">
          <h1>All Yono Games &ndash; Complete Yono App List 2026</h1>
          <p>
            Browse the full <strong>All Yono Games</strong> list in one place: <Link className="yg-inline" to="/yono-games/">Yono Games</Link>, Yono Rummy APK, slots, spin, bingo and arcade apps. Filter by category, search by app name and compare reported bonus points, minimum withdrawal and player counts before you open an app page.
          </p>
          <p>
            Looking for something else? Visit <Link className="yg-inline" to="/apps/">All Yono Apps</Link>, <Link className="yg-inline" to="/all-yono-games/">All Yono Games</Link> or <Link className="yg-inline" to="/new-yono-games/">New Yono Games</Link>. Bonus and redemption details depend on each app&apos;s own terms and on applicable laws.
          </p>
          <div className="yg-facts">
            <div className="yg-fact"><b id="ygTotal">{RAW_APPS.length}</b><span>Apps listed</span></div>
            <div className="yg-fact"><b id="ygCats">{cats.length - 1}</b><span>Categories</span></div>
            <div className="yg-fact"><b>2026</b><span>Guide edition</span></div>
          </div>
          <nav className="yg-quick" aria-label="Yono Games Categories">
            <Link to="/yono-games/">Yono Games</Link>
            <Link to="/apps/">All Yono Apps</Link>
            <Link to="/all-yono-games/">All Yono Games</Link>
            <Link to="/new-yono-games/">New Yono Games</Link>
          </nav>
        </section>

        <div className="yg-toolbar">
          <div className="yg-tools">
            <input
              className="yg-search"
              id="ygSearch"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search an app, e.g. Win Rummy"
              aria-label="Search Yono apps"
            />
            <select
              className="yg-sort"
              id="ygSort"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              aria-label="Sort apps"
            >
              <option value="default">Sort: Default order</option>
              <option value="players">Sort: Most players</option>
              <option value="bonus">Sort: Highest reported bonus</option>
              <option value="name">Sort: Name A&ndash;Z</option>
            </select>
          </div>
          <div className="yg-tabs" id="ygTabs" role="tablist" aria-label="App categories">
            {cats.map((c) => {
              const n = c === "All" ? RAW_APPS.length : RAW_APPS.filter((a) => a.cat === c).length;
              return (
                <button
                  key={c}
                  type="button"
                  className={`yg-tab${cat === c ? " on" : ""}`}
                  onClick={() => setCat(c)}
                >
                  {c}<i>{n}</i>
                </button>
              );
            })}
          </div>
          <p className="yg-count" id="ygCount">Showing {items.length} of {RAW_APPS.length} apps</p>
        </div>

        <ul className="yg-list" id="ygItems">
          {items.length === 0 ? (
            <li className="yg-empty">No app matches your search. Try a different name or choose All.</li>
          ) : (
            items.map((a) => {
              const slugKey = a.link.replace(/^\/|\/$/g, "");
              const dbMatch = dbByNorm.get(norm(slugKey)) || dbByNorm.get(norm(a.name));
              const target = dbMatch ? `/game/${dbMatch.slug}/` : `/game/${slugKey}/`;
              const directDownload = isHttpUrl(dbMatch?.download_url) ? dbMatch.download_url.trim() : null;
              return (
                <li key={a.name + a.link} className="yg-row">
                  <Link className="yg-logo-link" to={target}>
                    <AppRowLogo src={a.logo} fallbackSrc={dbMatch?.icon_url} name={a.name} />
                  </Link>
                  <div className="yg-name">
                    <h3><Link to={target}>{a.name}</Link></h3>
                    <div className="yg-meta">
                      <span className="yg-tag">{a.cat}</span>
                      <span className="yg-stat">Bonus<b className="bonus">{a.bonus}</b></span>
                      <span className="yg-stat">Min. withdrawal<b>{a.withdraw}</b></span>
                      <span className="yg-stat">Players<b>{a.players}</b></span>
                    </div>
                  </div>
                  {directDownload ? (
                    <a
                      className="yg-btn"
                      href={directDownload}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                    >
                      Download
                    </a>
                  ) : (
                    <Link className="yg-btn" to={target}>Download</Link>
                  )}
                </li>
              );
            })
          )}
        </ul>

        <a className="yg-tg" href="https://t.me/+u4jd9lJSP74zOWU1" target="_blank" rel="noopener noreferrer">
          <span><strong>Join our Telegram channel</strong><small>New Yono apps &amp; gaming information</small></span>
          <span className="b">Join now</span>
        </a>

        <div className="yg-content">
          <h2>What is the All Yono Games category?</h2>
          <p>
            This category gathers Android gaming applications that are searched under the <strong>Yono Games</strong> name, including rummy, card games, slots, spin games, Teen Patti and multi-game platforms. Each app has its own page with details such as version, features and reported promotional conditions.
          </p>
          <p>
            The list covers <strong>Yono Game, Yono Rummy APK, Yono All Apps and All Yono Rummy Apps</strong> from different publishers. Game formats, sign-up steps and bonus terms are not the same across apps, so always read the page of the app you plan to use.
          </p>
          <p>
            AbcRummyGames.com is an independent directory. It organizes information for visitors who search for Android APK details, new gaming apps and updates.
          </p>

          <h2>Yono Game Store 2026: how to use this list</h2>
          <ul className="yg-checks">
            <li>Pick a category tab such as Rummy, Slots or Spin to narrow the list.</li>
            <li>Use the search box to find an app by name.</li>
            <li>Sort by players or reported bonus to compare apps quickly.</li>
            <li>Open the app page to read its details before you decide anything.</li>
          </ul>
          <p>
            More lists are available in <Link to="/game/category/all-yono-games/">All Yono Games List</Link> and <Link to="/new-yono-games/">New Yono Games</Link>. Features and availability can differ by publisher.
          </p>

          <h2>Rummy 41 &amp; 51 bonus apps &ndash; reported figures</h2>
          <p>
            Searches for <strong>Rummy 41 Bonus, Rummy 51 Bonus, ₹100 signup bonus</strong> and minimum UPI withdrawal relate to many Android gaming apps. Publishers can change or stop an offer at any time. The figures below are reported and have not been independently verified.
          </p>
          <div className="yg-tablewrap">
            <table>
              <thead><tr><th>App name</th><th>Reported bonus</th><th>Reported min. withdrawal</th></tr></thead>
              <tbody>
                <tr><td><Link to="/game/win-rummy-apk/">Win Rummy</Link></td><td>₹51</td><td>₹100</td></tr>
                <tr><td><Link to="/game/spin-101/">Spin 101</Link></td><td>₹51</td><td>₹100</td></tr>
                <tr><td><Link to="/game/bingo-101/">Bingo 101</Link></td><td>₹51</td><td>₹100</td></tr>
                <tr><td><Link to="/game/ok-rummy-app/">OK Rummy</Link></td><td>₹51</td><td>₹100</td></tr>
                <tr><td>Rummy Gold</td><td>₹51</td><td>₹100</td></tr>
                <tr><td>Rummy Meet</td><td>₹51</td><td>₹100</td></tr>
                <tr><td>Rummy Blast</td><td>₹100</td><td>₹50</td></tr>
                <tr><td>Rainbow Rummy</td><td>₹100</td><td>₹100</td></tr>
                <tr><td>VIP 3 Patti</td><td>₹100</td><td>₹50</td></tr>
                <tr><td>Rummy Bharat</td><td>₹51</td><td>₹50</td></tr>
              </tbody>
            </table>
          </div>

          <div className="yg-note">
            <h3>Bonus points are not cash</h3>
            <p>
              Offers shown as <strong>₹299, ₹499 or ₹1500+ welcome bonuses</strong> may depend on account eligibility, promotional points, redemption limits and other publisher conditions.
            </p>
            <p>
              Bonus points are not always withdrawable cash. Read the current app terms and check the law in your state. Rewards and withdrawals are not guaranteed.
            </p>
          </div>

          <h2>Power of the Kraken &ndash; Yono Games</h2>
          <p>
            <strong>Power of the Kraken</strong> is a themed, slot-style game title that people search for together with Yono All Game and Yono Slots. Whether it is available, and how it works, depends on the platform you use.
          </p>

          <h2>Yono VIP Games &amp; Android app features</h2>
          <p>
            <Link to="/game/yono-vip/"><strong>Yono VIP Games</strong></Link> is linked with prediction-style gameplay, interactive challenges and other entertainment formats. Prediction-based games involve chance and financial risk, and features differ by app.
          </p>

          <h2>Featured apps in this list</h2>
          <div className="yg-chips">
            <span>Yono Games</span><span>Yono Rummy</span><span>Yono VIP</span><span>Yono 777</span><span>Jaiho Arcade</span><span>Jaiho 91</span><span>Jaiho 777</span><span>Maha Games</span><span>Win Rummy</span><span>Bingo 101</span><span>OK Rummy</span><span>Spin 101</span><span>Rumble Rummy</span><span>Rummy Mars</span><span>Gold Rummy</span><span>Jeet Spin</span><span>Spin Dost</span><span>Yono Slots</span><span>Rummy Meet</span><span>Rummy Blast</span><span>Rainbow Rummy</span><span>Rummy Bharat</span>
          </div>

          <h2>How to download a Yono Games APK safely</h2>
          <p>Similar app names do not always mean the same publisher. Check the following before you install anything:</p>
          <ul className="yg-checks">
            <li>Review the app details and the developer identity.</li>
            <li>Confirm the APK comes from a source you trust.</li>
            <li>Check Android compatibility and the permissions the app asks for.</li>
            <li>Keep Google Play Protect and device security turned on.</li>
            <li>Read the age limits, privacy terms and local laws.</li>
          </ul>
          <p>Stay away from modified APK files, suspicious links and apps that promise guaranteed cash rewards.</p>

          <h2>Free earning app tricks &ndash; real or fake?</h2>
          <p>Ads often push free earning tricks, unlimited bonus methods and instant withdrawal offers. Treat these claims with caution: signing up or installing an app does not guarantee any return.</p>
          <p>Never share an OTP, UPI PIN or banking credentials, and avoid unofficial mods and unknown payment links.</p>

          <h2>Registration &amp; account information</h2>
          <p>Registration rules differ by app. Some publishers ask for mobile number verification, age confirmation or extra identity checks. Read an app&apos;s privacy policy before you share personal details.</p>

          <h2>Related Yono app resources</h2>
          <p>
            More Android gaming app information is available at <a href="https://latestallgames.com/" target="_blank" rel="noopener noreferrer">Latest Yono Games</a>, <a href="https://allyonoappslists.com/" target="_blank" rel="noopener noreferrer">All Yono Games Lists</a> and <a href="https://teenpattiallstore.com/yono-rummy/" target="_blank" rel="noopener noreferrer">Teen Patti App</a>. Details and availability vary by publisher.
          </p>
          <p>
            <strong>ऑल योनो गेम्स, योनो रम्मी APK, रम्मी 41 और 51 बोनस, नए योनो ऐप्स और न्यूनतम यूपीआई विथड्रॉल की जानकारी।</strong> किसी भी ऐप का उपयोग करने से पहले उसकी सुरक्षा, आधिकारिक शर्तें और स्थानीय कानून जरूर जांचें।
          </p>

          <h2>Frequently asked questions</h2>
          <details>
            <summary>What is All Yono Games (All Yono Store)?</summary>
            <p>All Yono Games, also searched as All Yono Store or Yono Game Store, is a directory of Android gaming apps such as Yono Rummy, slots, Teen Patti and more. You can check APK details, features and reported promotional conditions.</p>
          </details>
          <details>
            <summary>How do I download Rummy 41 &amp; 51 bonus APKs safely?</summary>
            <p>Check the developer identity, the permissions the app requests and where the file comes from. Security of third-party APKs cannot be guaranteed, so keep Android protections on and avoid unverified links.</p>
          </details>
          <details>
            <summary>Which Yono apps advertise ₹51 or ₹100 signup bonuses?</summary>
            <p>Win Rummy, Spin 101, Bingo 101, OK Rummy, Rummy Gold and Rummy Meet are listed with reported ₹51 offers. Others in the table above show ₹100. Current eligibility and availability have not been independently verified.</p>
          </details>
          <details>
            <summary>Are the apps in this list updated for 2026?</summary>
            <p>This page is the 2026 guide edition. APK versions, features and bonus terms can change at any time, so check the app&apos;s own page for current details.</p>
          </details>
          <details>
            <summary>What are the Rummy 41 &amp; 51 bonus rules?</summary>
            <p>Rules differ by publisher and can include eligibility, account verification, usage limits and redemption conditions. A promotional bonus does not guarantee withdrawable cash.</p>
          </details>
          <details>
            <summary>What is Power of the Kraken in Yono Games?</summary>
            <p>It is a themed game title people search for alongside Yono slots. Availability and gameplay depend on the platform.</p>
          </details>
          <details>
            <summary>Are ₹299, ₹499 and ₹1500 welcome bonuses guaranteed?</summary>
            <p>No. Advertised amounts can carry restrictions and may not be withdrawable cash. Check the publisher&apos;s current terms and eligibility rules.</p>
          </details>
          <details>
            <summary>Are free earning app tricks real or fake?</summary>
            <p>Guaranteed-earning claims and unlimited reward tricks are usually misleading. Avoid unofficial mods, suspicious payment requests and apps that promise risk-free returns.</p>
          </details>

          <div className="yg-disc">
            <h2>Disclaimer</h2>
            <p><strong>18+ only.</strong> App details, bonus offers, reward points and withdrawal conditions may change. Real-money gaming carries financial risk and may be restricted or prohibited under applicable laws.</p>
            <p>AbcRummyGames.com is an independent information directory and does not guarantee third-party app security, bonuses, payments or financial returns.</p>
            <p><strong>केवल 18+ उपयोगकर्ताओं के लिए। किसी भी गेम का उपयोग करने से पहले आधिकारिक शर्तें और स्थानीय कानून जरूर पढ़ें।</strong></p>
          </div>
        </div>
      </div>
    </>
  );
}
