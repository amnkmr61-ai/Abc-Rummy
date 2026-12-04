import { useState } from "react";

const Letter = ({ app, className = "" }) => (
  <div className={`grid place-items-center bg-[linear-gradient(135deg,#0b1a33,#13294f)] text-[var(--gold)] font-display font-extrabold ${className}`}>
    <span className="text-[1.6em] leading-none">{(app?.name || "A").slice(0, 1)}</span>
  </div>
);

const hasLogo = (app) => Boolean(app?.icon_url) && !app.icon_url.includes("/wp-content/");
const imgProps = (app) => ({ src: app.icon_url, loading: "eager", decoding: "async", referrerPolicy: "no-referrer" });

export const AppLogo = ({ app, className = "" }) => {
  const [broken, setBroken] = useState(false);
  const ok = !broken && hasLogo(app);
  return (
    <div className={`logo-frame ${className}`}>
      {ok && <img {...imgProps(app)} alt="" aria-hidden="true" className="logo-glow" />}
      <div className="logo-inner relative">
        {!ok && <Letter app={app} className="absolute inset-0" />}
        {ok && <img {...imgProps(app)} alt={`${app?.name} Logo`} onError={() => setBroken(true)} className="relative w-full h-full object-cover" />}
      </div>
    </div>
  );
};

export const AppIcon = ({ app, className = "" }) => {
  const [broken, setBroken] = useState(false);
  if (broken || !hasLogo(app)) return <Letter app={app} className={className} />;
  return <img {...imgProps(app)} alt={`${app?.name} Logo`} onError={() => setBroken(true)} className={`object-cover ${className}`} />;
};
