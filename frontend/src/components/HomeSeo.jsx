import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { loadApps, cachedApps } from "../lib/appsCache";
import { http } from "../lib/site";

const FEATURED = ["Yono Rummy", "Rummy Ludo", "Rummy 77", "Hindi 777", "ABC Rummy", "Yono VIP", "OK Rummy", "Yes Spin", "India Slots",
  "Yono 777", "Yono Games", "91 Club", "Rumble Rummy", "IND Slots", "Rummy 888", "567 Slots", "Bingo 101", "Spin Winner", "Slots Winner",
  "Jaiho Rummy", "Jaiho Win", "Yono Arcade", "Yono Slots"];

export const DEFAULT_HOME_SEO = {
  welcome_heading: "Welcome to All Yono Games",
  welcome_paragraphs: [
    "Welcome to ABC Rummy Games, your directory to explore Yono Games, Yono Rummy and the latest Yono Game information in one place. Browse our All Yono Lists to discover popular rummy, slots and teen patti apps, along with details about Android versions and Yono Games APK availability. You can also check app features, signup offers and minimum withdrawal information before visiting an app's official platform.",
  ],
  featured_heading: "Featured Yono Games & Popular Apps",
  featured_intro: "Explore some of the popular apps available in our collection:",
  featured_apps: FEATURED,
};

let cachedHomeSeo = undefined;
export const invalidateHomeSeoCache = () => { cachedHomeSeo = undefined; };

export const HomeSeo = () => {
  const [apps, setApps] = useState(() => cachedApps() || []);
  const [custom, setCustom] = useState(() => (cachedHomeSeo !== undefined ? cachedHomeSeo : null));

  useEffect(() => { loadApps().then(setApps); }, []);
  useEffect(() => {
    if (cachedHomeSeo !== undefined) {
      setCustom(cachedHomeSeo);
      return;
    }
    let active = true;
    http.get("/site-content/home_seo")
      .then((res) => {
        if (!active) return;
        const val = res.data?.found ? res.data.content : null;
        cachedHomeSeo = val;
        setCustom(val);
      })
      .catch(() => { /* keep default content */ });
    return () => { active = false; };
  }, []);

  const bySlug = Object.fromEntries(apps.map((a) => [a.name.toLowerCase(), a.slug]));
  const featuredList = custom?.featured_apps?.length ? custom.featured_apps : FEATURED;

  return (
    <section className="bg-white px-3 py-4 text-[15px] leading-relaxed text-[#222]" style={{ fontFamily: "Arial, Helvetica, sans-serif" }} data-testid="home-seo-section">
      <h2 className="text-[19px] font-bold text-black">{custom?.welcome_heading || DEFAULT_HOME_SEO.welcome_heading}</h2>
      {custom?.welcome_paragraphs?.length ? (
        custom.welcome_paragraphs.map((para, idx) => (
          <p key={idx} className="mt-2">{para}</p>
        ))
      ) : (
        <p className="mt-2">
          Welcome to <b>ABC Rummy Games</b>, your directory to explore Yono Games, Yono Rummy and the latest Yono Game information in one place.
          Browse our All Yono Lists to discover popular rummy, slots and teen patti apps, along with details about Android versions and Yono Games APK availability.
          You can also check app features, signup offers and minimum withdrawal information before visiting an app's official platform.
        </p>
      )}
      <h2 className="mt-5 text-[19px] font-bold text-black">{custom?.featured_heading || DEFAULT_HOME_SEO.featured_heading}</h2>
      <p className="mt-2">{custom?.featured_intro || DEFAULT_HOME_SEO.featured_intro}</p>
      <p className="mt-2" data-testid="featured-apps-list">
        {featuredList.map((n, i) => {
          const slug = bySlug[n.toLowerCase()];
          return (
            <span key={`${n}-${i}`}>
              {slug ? <Link to={`/game/${slug}/`} className="font-bold text-blue-700 hover:underline">{n}</Link> : <b>{n}</b>}
              {i < featuredList.length - 1 ? ", " : ", and many more."}
            </span>
          );
        })}
      </p>
    </section>
  );
};
