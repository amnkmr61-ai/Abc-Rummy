export const Logo = ({ className = "w-10 h-10" }) => (
  <img src="/abc-rummy-games-logo.webp" alt="ABC Rummy Games Logo - AbcRummyGames.com" title="ABC Rummy Games"
    width="40" height="40" loading="eager" fetchpriority="high" decoding="async"
    className={`rounded-[22%] object-cover ${className}`} data-testid="site-logo-img" />
);
