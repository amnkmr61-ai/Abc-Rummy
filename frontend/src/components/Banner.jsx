export const Banner = () => (
  <section data-testid="promo-banner" className="banner-wrap">
    <div className="banner-card">
      <img src="/banner-3-m.webp" srcSet="/banner-3-m.webp 800w, /banner-3.webp 1439w" sizes="(max-width: 560px) 100vw, 560px"
        alt="ABC Rummy Games - All Yono Games Banner" width="1439" height="256"
        loading="eager" fetchpriority="high" decoding="sync" className="block w-full h-auto object-contain" />
    </div>
  </section>
);
