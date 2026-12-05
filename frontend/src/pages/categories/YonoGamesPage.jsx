import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Seo } from "../../components/Seo";
import { loadApps, cachedApps } from "../../lib/appsCache";
import "./YonoGamesPage.css";

const IMG_BASE = "https://abcrummygames.com/wp-content/uploads/";

const RAW_DATA = [
  ["Yono Games", "yono-games/", "2026/08/Yono-Games-Apk-150x150.jpg"],
  ["Yono Rummy", "yono-rummy-apk/", "2026/08/Yono-Rummy-Apk-150x150.png"],
  ["Yono Slots", "yono-slots-app/", "2026/06/logo-48-2.webp"],
  ["Yono 777", "yono-777/", "2026/06/logo-13-150x150.webp"],
  ["Yono VIP", "yono-vip/", "2026/06/logo-70-150x150.webp"],
  ["Yono Arcade", "yono-arcade/", "2026/06/logo-38-150x150.webp"],
  ["Spin Dosti", "spin-dosti/", "2026/12/Spin-Gold-New-Logo-150x150.png"],
  ["Spin Dost", "spin-dost/", "2026/11/Spin-Dost-Logo-150x150.png"],
  ["Spin Rummy", "spin-rummy/", "2026/10/PHOTO-2026-10-29-23-14-18-150x150.jpg"],
  ["Jaiho 91", "jaiho-91/", "2026/07/b8969452-dce7-4e5f-8c95-565b5a5353d8-150x150.webp"],
  ["Jaiho 777", "jaiho-777-apk/", "2026/07/logo-19-150x150.webp"],
  ["Jaiho Play", "jaiho-play/", "2026/10/Jaiho-Play-150x150.jpg"],
  ["Jeet Spin", "jeet-spin/", "2026/09/images-6-150x150.jpeg"],
  ["Rush Gala", "rush-gala/", "2026/11/Rush-Gala-Logo-150x150.webp"],
  ["567 Slots", "567-slots-2/", "2026/08/file_0000000015308208a351441de7196006-1-150x150.png"],
  ["Win Rummy", "win-rummy-apk/", "2026/08/Win-Rummy-150x150.webp"],
  ["OK Rummy", "ok-rummy-app/", "2026/07/ok-rummy-150x150.webp"],
  ["Rumble Rummy", "rumble-rummy/", "2026/07/logo-17-150x150.webp"],
  ["Gold Rummy", "golds-rummy/", "2026/08/Gold-Rummy-1-150x150.webp"],
  ["Money Rummy", "money-rummy/", "2026/09/Money-Rummy-150x150.webp"],
  ["Diwa Win", "diwa-win/", "2026/07/IMG_20260722_034022_489-150x150.webp"],
  ["Diwa Game", "diwa-game-2/", "2026/07/789-2-150x150.webp"],
  ["Spin Winner", "spin-winner/", "2026/06/logo-32-150x150.webp"],
  ["Spin Gold", "spin-gold/", "2026/06/logo-30-150x150.webp"],
  ["Spin Crush", "spin-crush/", "2026/06/logo-15-150x150.webp"],
  ["Spin 101", "spin-101/", "2026/06/logo-31-150x150.webp"],
  ["Bingo 101", "bingo-101/", "2026/07/logo-24-150x150.webp"],
  ["Good Slots", "good-slots-app/", "2026/07/789-1-150x150.png"],
  ["Maha Games", "maha-games/", "2026/08/Maha-GAme-Yono-Logo-Png-150x150.jpg"],
  ["123 Rummy", "123-rummy/", "2026/11/123-Rummy-Logo-150x150.jpg"],
];

const FILTERS = [
  ["All", () => true],
  ["Rummy", (n) => /rummy/i.test(n)],
  ["Spin", (n) => /spin/i.test(n)],
  ["Slots & 777", (n) => /slots|777/i.test(n)],
  ["Others", (n) => !/rummy|spin|slots|777/i.test(n)],
];

const norm = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9]/g, "");

function TileLogo({ src, fallbackSrc, name }) {
  const [stage, setStage] = useState(0);
  const current = stage === 0 ? src : stage === 1 ? fallbackSrc : null;
  if (!current) return <span className="yx-logo-fallback">{name.charAt(0)}</span>;
  return (
    <img
      src={current}
      alt={`${name} logo`}
      width={72}
      height={72}
      loading="lazy"
      onError={() => setStage((s) => (s === 0 && fallbackSrc ? 1 : 2))}
    />
  );
}

export default function YonoGamesPage() {
  const [cur, setCur] = useState(0);
  const [q, setQ] = useState("");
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

  const list = useMemo(() => {
    const query = q.toLowerCase().trim();
    return RAW_DATA.filter((a) => FILTERS[cur][1](a[0]) && a[0].toLowerCase().includes(query));
  }, [cur, q]);

  const mid = Math.ceil(list.length / 2);

  const renderTile = (a) => {
    const slugKey = a[1].replace(/\/+$/, "");
    const dbMatch = dbByNorm.get(norm(slugKey)) || dbByNorm.get(norm(a[0]));
    const url = `/game/${a[1]}`;
    return (
      <article key={a[0] + a[1]} className="yx-tile">
        <Link className="yx-logo" to={url}>
          <TileLogo src={`${IMG_BASE}${a[2]}`} fallbackSrc={dbMatch?.icon_url} name={a[0]} />
        </Link>
        <h3><Link to={url}>{a[0]}</Link></h3>
        <small>Android App Information</small>
        <Link className="yx-btn" to={url}>View App &rarr;</Link>
      </article>
    );
  };

  return (
    <>
      <Seo
        title="Yono Games – Android Game List 2027 | ABC Rummy Games"
        description="Browse every Yono Games app on this site in one icon grid: card games, slots, spin games, arcade titles and multi-game platforms."
        path="/yono-games/"
      />
      <div id="yxPage">
        <section className="yx-hero">
          <h1>Yono Games &ndash; Android Game List 2027</h1>
          <p>
            Browse every <strong>Yono Games</strong> app on this site in one icon grid: card games, slots, spin games, arcade titles and multi-game platforms. Open an app page to read its version details, install notes and listed features.
          </p>
          <p>
            Also see <Link to="/game/yono-rummy-apk/">Yono Rummy</Link> and <Link to="/game/yono-slots-app/">Yono Slots</Link>. Features differ by publisher, so check each app page first.
          </p>
          <label className="yx-search">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            <input
              type="search"
              id="yxQ"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search Yono Games, e.g. Yono Rummy"
              aria-label="Search Yono Games"
            />
          </label>
        </section>

        <div className="yx-bar">
          <div className="yx-chips" id="yxChips" role="tablist" aria-label="Filter apps">
            {FILTERS.map((f, i) => {
              const n = RAW_DATA.filter((a) => f[1](a[0])).length;
              return (
                <button
                  key={f[0]}
                  type="button"
                  className={`yx-chip${i === cur ? " on" : ""}`}
                  onClick={() => setCur(i)}
                >
                  {f[0]} ({n})
                </button>
              );
            })}
          </div>
          <span className="yx-count" id="yxCount">{list.length} apps</span>
        </div>

        <div className="yx-grid" id="yxFirst">
          {list.length ? (
            list.slice(0, mid).map(renderTile)
          ) : (
            <p className="yx-empty">No app found. Try another name or choose All.</p>
          )}
        </div>

        <a className="yx-tg" href="https://t.me/+u4jd9lJSP74zOWU1" target="_blank" rel="noopener noreferrer">
          <span><strong>Join our Telegram channel</strong><small>New app updates &amp; information</small></span>
          <b>Join now</b>
        </a>

        <div className="yx-grid" id="yxSecond">
          {list.slice(mid).map(renderTile)}
        </div>

        <section className="yx-info">
          <h2>About Yono Games</h2>
          <div className="yx-panels">
            <div className="yx-panel">
              <h3>What the name covers</h3>
              <p>Yono Games is a name linked with Android multi-game apps. Depending on the publisher, an app may offer rummy, ludo, poker, sports-style games or other casual play.</p>
              <p>Each app in the grid is a separate listing, so open its page for details.</p>
            </div>
            <div className="yx-panel">
              <h3>Features and categories</h3>
              <p>Features are not the same in every app. Some focus on classic card games, while others add puzzles, matching mechanics or multiplayer rooms.</p>
              <p>Use the filter chips above to narrow the list by type.</p>
            </div>
            <div className="yx-panel">
              <h3>Power of the Kraken</h3>
              <p>Power of the Kraken is a game title that appears in some app descriptions. Confirm its publisher, availability and rules in the app itself.</p>
            </div>
            <div className="yx-panel">
              <h3>Before you install an APK</h3>
              <p>Check the developer, Android compatibility, requested permissions and where the file comes from. Similar names do not always mean the same publisher.</p>
            </div>
          </div>
        </section>

        <section className="yx-faq">
          <h2>Frequently asked questions</h2>
          <details><summary>What is Yono Games?</summary><p>It is a name linked with several Android gaming apps and multi-game platforms.</p></details>
          <details><summary>Does Yono Games include rummy?</summary><p>Some apps include card games such as rummy. What is available depends on the publisher.</p></details>
          <details><summary>Is every Yono Games APK the same?</summary><p>No. Apps with similar names can have different developers, features and requirements.</p></details>
          <details><summary>Where can I find new app information?</summary><p>Browse the grid above or open our New Yono Games category.</p></details>
          <details><summary>Are gaming rewards guaranteed?</summary><p>No. Promotions and eligibility rules vary, and financial returns are not guaranteed.</p></details>
        </section>

        <p className="yx-note"><strong>18+ where applicable.</strong> Real-money gaming involves financial risk and may be prohibited under applicable laws. AbcRummyGames.com is an independent information site.</p>
      </div>
    </>
  );
}
