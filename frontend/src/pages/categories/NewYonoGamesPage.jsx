import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Seo } from "../../components/Seo";
import { loadApps, cachedApps } from "../../lib/appsCache";
import "./NewYonoGamesPage.css";

const APPS = [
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
  { name: "My 777 Yono", logo: "https://abcrummygames.com/wp-content/uploads/2026/06/IMG_20251020_014914_473.webp", cat: "Slots", bonus: "Not listed", withdraw: "₹100", rating: "", players: "Not listed", link: "/my-777-yono/" },
];

const norm = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9]/g, "");

function NewAppLogo({ src, fallbackSrc, name }) {
  const [stage, setStage] = useState(0);
  const current = stage === 0 ? src : stage === 1 ? fallbackSrc : null;
  if (!current) return <span className="ph">{name.charAt(0)}</span>;
  return (
    <img
      src={current}
      alt={`${name} logo`}
      width={64}
      height={64}
      loading="lazy"
      onError={() => setStage((s) => (s === 0 && fallbackSrc ? 1 : 2))}
    />
  );
}

export default function NewYonoGamesPage() {
  const [cur, setCur] = useState("All");
  const [dbApps, setDbApps] = useState(() => cachedApps() || []);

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

  const cats = useMemo(() => {
    const list = ["All"];
    APPS.forEach((a) => {
      if (!list.includes(a.cat)) list.push(a.cat);
    });
    return list;
  }, []);

  const filtered = useMemo(
    () => APPS.filter((a) => cur === "All" || a.cat === cur),
    [cur]
  );

  return (
    <>
      <Seo
        title="New Yono Games – Latest Yono Games APK List | ABC Rummy Games"
        description="Browse the newest Yono Games and rummy apps added to ABC Rummy Games, with sign-up bonus, minimum withdrawal and download links."
        path="/new-yono-games/"
      />
      <div id="nygPage">
        <header className="top">
          <div className="wrap">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link><span>›</span><Link to="/all-yono-games/">All Yono Games</Link><span>›</span><b>New Yono Games</b>
            </nav>
            <div className="hd">
              <div>
                <span className="tag">Updated: December 2026</span>
                <h1>New <span>Yono Games</span> Apps</h1>
                <p className="lede">The latest Yono Games and rummy apps added to our list. Compare each app&apos;s sign-up bonus, minimum withdrawal and rating, then open its page to download the APK. For players aged 18+ only.</p>
                <div className="cta">
                  <a className="btn a" href="#list">See new apps</a>
                  <a className="btn o" href="https://t.me/+u4jd9lJSP74zOWU1" target="_blank" rel="nofollow noopener noreferrer">
                    <svg viewBox="0 0 24 24"><path d="M21.5 3.5L2.5 11l6 2.2L10.8 20l3-4.2 4.7 3.5L21.5 3.5zM8.5 13.2l9-6.2" /></svg>Join Telegram
                  </a>
                </div>
              </div>
              <div className="stats" aria-label="At a glance">
                <div><b id="n">{APPS.length}</b><span>New apps listed</span></div>
                <div><b>₹100</b><span>Usual min. withdrawal</span></div>
                <div><b>Android</b><span>APK download</span></div>
                <div><b>18+</b><span>Players only</span></div>
              </div>
            </div>
          </div>
        </header>

        <main className="wrap">
          <section className="sec" id="list">
            <h2>Latest Yono Games added</h2>
            <p className="sub">Newest first. Filter by category or tap an app for full details.</p>
            <div className="bar">
              <div className="chips" id="chips">
                {cats.map((c) => (
                  <button
                    key={c}
                    type="button"
                    aria-pressed={c === cur}
                    onClick={() => setCur(c)}
                  >
                    {c}
                  </button>
                ))}
              </div>
              <span className="cnt" id="cnt">{filtered.length} app{filtered.length === 1 ? "" : "s"}</span>
            </div>
            <div className="list" id="grid">
              {filtered.length === 0 ? (
                <div className="empty">No apps in this category yet.</div>
              ) : (
                filtered.map((a, i) => {
                  const slugKey = a.link.replace(/^\/|\/$/g, "");
                  const dbMatch = dbByNorm.get(norm(slugKey)) || dbByNorm.get(norm(a.name));
                  const target = dbMatch ? `/game/${dbMatch.slug}/` : `/game/${slugKey}/`;
                  const hasPlayers = /\d/.test(a.players);
                  return (
                    <article key={a.name + a.link} className="item">
                      <div className="lg">
                        <NewAppLogo src={a.logo} fallbackSrc={dbMatch?.icon_url} name={a.name} />
                        {i < 3 && <span className="nw">NEW</span>}
                      </div>
                      <div className="inf">
                        <div className="nm">
                          <h3>{a.name}</h3>
                          <span className="ct">{a.cat}</span>
                        </div>
                        <div className="mt">
                          <span className="bn">Bonus <b>{a.bonus}</b></span>
                          <span>Withdraw <b>{a.withdraw}</b></span>
                          {a.rating && <span>&#9733; <b>{a.rating}</b></span>}
                          {hasPlayers ? <span><b>{a.players}</b> players</span> : <span>Players not listed</span>}
                        </div>
                      </div>
                      <Link className="dl" to={target} aria-label={`Download ${a.name}`}>
                        <svg viewBox="0 0 24 24"><path d="M12 3v12M7 11l5 5 5-5M4 20h16" /></svg>Download
                      </Link>
                    </article>
                  );
                })
              )}
            </div>
          </section>

          <section className="sec">
            <h2>How to download a new Yono Games app</h2>
            <div className="steps">
              <div className="step"><h3>Pick an app</h3><p>Choose a new app from the list and check its bonus and minimum withdrawal first.</p></div>
              <div className="step"><h3>Download the APK</h3><p>Tap Download. If your phone asks, allow “Unknown Sources” for your browser in Settings.</p></div>
              <div className="step"><h3>Install and register</h3><p>Open the file, install it, then sign up with your mobile number and OTP.</p></div>
            </div>
          </section>

          <div className="band">
            <div>
              <h2>Get new app alerts on Telegram</h2>
              <p>We share new Yono Games, updated links and bonus codes on our channel as soon as they are listed.</p>
            </div>
            <a className="btn a" href="https://t.me/+u4jd9lJSP74zOWU1" target="_blank" rel="nofollow noopener noreferrer">
              <svg viewBox="0 0 24 24"><path d="M21.5 3.5L2.5 11l6 2.2L10.8 20l3-4.2 4.7 3.5L21.5 3.5zM8.5 13.2l9-6.2" /></svg>Join our channel
            </a>
          </div>

          <section className="sec">
            <h2>Frequently asked questions</h2>
            <div className="faq">
              <details><summary>What counts as a new Yono Games app?</summary><p>Any app recently added to our list. We show the newest ones first and update the list regularly.</p></details>
              <details><summary>Are new apps free to download?</summary><p>Yes, downloading is free. You only add money if you choose to play cash games inside an app.</p></details>
              <details><summary>Can I withdraw the sign-up bonus straight away?</summary><p>Usually not. Bonuses come with wagering rules that differ from app to app, so check the terms inside the app.</p></details>
              <details><summary>Why does my phone warn me about the APK?</summary><p>APKs installed outside the Play Store show a standard warning. Only install files from sources you trust.</p></details>
            </div>
          </section>

          <p className="disc"><b>Disclaimer:</b> ABC Rummy Games is an independent listing website. We do not own or run any app listed here, and bonus, withdrawal limits and rules are set by each app and can change. Real money games carry financial risk and are for 18+ players only. Play responsibly and check the laws in your state.</p>
        </main>

        <footer className="wrap foot">&copy; 2026 ABC Rummy Games. All rights reserved.</footer>
      </div>
    </>
  );
}
