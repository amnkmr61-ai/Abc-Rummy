import { AppLogo } from "./AppIcon";
import { SITE } from "../lib/site";
import { appHeadline, appIntro } from "../lib/appContent";

const Stat = ({ top, label, id }) => (
  <div className="stat-box" data-testid={`app-stat-${id}`}>
    <span className="stat-top">{top}</span>
    <span className="stat-label">{label}</span>
  </div>
);

const safeUrl = (u) => (typeof u === "string" && /^https?:\/\//i.test(u.trim()) ? u.trim() : SITE.telegram);

export const AppHero = ({ app }) => {
  const dl = safeUrl(app?.download_url);
  return (
    <section className="bg-white p-3 pb-5 shadow-[0_0_10px_rgba(0,0,0,.1)]" data-testid="app-hero" style={{ fontFamily: "Arial, Helvetica, sans-serif" }}>
      <h1 className="box-3d seo-head mt-1 text-center text-[16px] min-[400px]:text-[18px] sm:text-[22px] font-bold leading-[1.45] text-black" data-testid="app-seo-headline">{appHeadline(app)}</h1>
      <div className="flex items-center gap-3 py-4">
        <AppLogo app={app} eager className="w-[46%] max-w-[230px] aspect-square text-[60px] !p-1" />
        <div className="flex-1 min-w-0 text-center">
          <h2 className="font-display font-extrabold text-[28px] sm:text-[36px] leading-tight text-black" data-testid="app-detail-name">{app.name}</h2>
          <a href={dl} target="_blank" rel="noopener noreferrer nofollow" className="mt-1 inline-block font-bold text-blue-700 hover:underline" data-testid="app-apk-link">{app.name} APK</a>
        </div>
      </div>
      <div className="grid grid-cols-4 gap-1.5 min-[400px]:gap-2 py-3" style={{ fontFamily: "Arial, Helvetica, sans-serif" }}>
        <Stat id="rating" top={<><i className="fa-solid fa-star" /> {app.rating}</>} label="Ratings" />
        <Stat id="size" top={<i className="fa-solid fa-download" />} label={app.size} />
        <Stat id="price" top={<i className="fa-solid fa-cart-plus" />} label="Free" />
        <Stat id="bonus" top={<>Upto {app.bonus}</>} label="Bonus" />
      </div>
      <a href={dl} target="_blank" rel="noopener noreferrer nofollow" data-testid="app-main-download-btn"
        className="hero-dl-btn mt-2 flex items-center justify-center gap-2 w-full rounded-full py-3 text-center text-[15px] sm:text-[17px] font-bold text-white" style={{ fontFamily: "Arial, Helvetica, sans-serif" }}>
        <i className="fa-solid fa-download" /> DOWNLOAD {app.name} APK
      </a>
      <a href={SITE.telegram} target="_blank" rel="noopener noreferrer" data-testid="app-telegram-promo-btn"
        className="tg-btn mt-4 flex items-center justify-center gap-2 w-full rounded-full py-2.5 text-[16px] sm:text-[18px] font-bold transition-colors" style={{ fontFamily: "Arial, Helvetica, sans-serif" }}>
        <i className="fa-brands fa-telegram" /> Join Our Telegram Channel <i className="fa-brands fa-telegram" />
      </a>
      <div className="box-3d seo-intro mt-6 space-y-3 text-[15px] sm:text-[16px] leading-[1.7] text-[#222]" data-testid="app-seo-intro">
        {appIntro(app).map((t, i) => <p key={i}>{t}</p>)}
      </div>
    </section>
  );
};
