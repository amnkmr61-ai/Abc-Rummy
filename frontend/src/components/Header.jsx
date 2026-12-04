import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { Home, Contact, Mail, TriangleAlert, Menu, X, ShieldCheck, FileText } from "lucide-react";
import { Logo } from "./Logo";
import { SITE } from "../lib/site";

const NAV = [
  { to: "/", label: "Home", icon: Home, id: "home" },
  { to: "/about-us", label: "About", icon: Contact, id: "about" },
  { to: "/contact-us", label: "Contact Us", icon: Mail, id: "contact" },
  { to: "/disclaimer", label: "Disclaimer", icon: TriangleAlert, id: "disclaimer" },
];
const MENU = [...NAV, { to: "/privacy-policy", label: "Privacy Policy", icon: ShieldCheck, id: "privacy" },
  { to: "/terms-and-conditions", label: "Terms", icon: FileText, id: "terms" }];

export const Header = () => {
  const [open, setOpen] = useState(false);
  return (
    <header data-testid="site-header" className="sticky top-0 z-40">
      <div className="header-grad flex items-center gap-2 px-3 py-2">
        <Link to="/" data-testid="header-logo-link" className="shrink-0"><Logo className="w-9 h-9 sm:w-10 sm:h-10" /></Link>
        <Link to="/" data-testid="header-title-link" className="font-display font-extrabold text-white text-[clamp(15px,4.3vw,26px)] leading-none flex-1 min-w-0 whitespace-nowrap overflow-hidden text-ellipsis">
          {SITE.name}
        </Link>
        <a href={SITE.telegram} target="_blank" rel="noopener noreferrer" data-testid="header-telegram-btn"
          className="shrink-0 flex items-center gap-1 rounded-full bg-[#229ED9] pl-2.5 pr-1 py-1 text-[11px] font-extrabold text-white shadow-[0_2px_0_#1a7fb0] hover:bg-[#1d8fc5] transition-colors">
          Join Us <span className="grid place-items-center w-6 h-6 rounded-full bg-white text-[#229ED9]"><i className="fa-brands fa-telegram text-[15px]" /></span>
        </a>
        <button onClick={() => setOpen((o) => !o)} data-testid="header-menu-btn" aria-label="Menu"
          className="shrink-0 flex items-center gap-1 text-white font-extrabold text-lg pl-1">
          {open ? <X size={22} /> : <Menu size={22} />} <span className="hidden min-[480px]:inline">Menu</span>
        </button>
      </div>
      {open && (
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} data-testid="header-menu-panel"
          className="grid grid-cols-3 gap-2 p-3 bg-gradient-to-b from-[#e8e8e8] to-[#c9c9c9]">
          {MENU.map(({ to, label, icon: Icon, id }) => (
            <Link key={id} to={to} onClick={() => setOpen(false)} data-testid={`menu-link-${id}`}
              className="rounded-lg bg-[linear-gradient(135deg,#3a0d63,#8e2bd1)] text-white text-[12px] font-bold py-2 px-1 text-center flex items-center justify-center gap-1 hover:brightness-110">
              <Icon size={13} /> {label}
            </Link>
          ))}
        </motion.div>
      )}
      <nav className="flex overflow-x-auto no-scrollbar justify-center bg-[#f2f2f2] border-b-2 border-[#5b1a8c]">
        {NAV.map(({ to, label, icon: Icon, id }) => (
          <NavLink key={id} to={to} end data-testid={`nav-link-${id}`}
            className={({ isActive }) => `flex items-center gap-1 whitespace-nowrap px-1.5 sm:px-2.5 py-1.5 sm:py-2 text-[11px] sm:text-[14px] font-extrabold border-r-2 border-[#e5e4e2] transition-colors ${isActive ? "bg-[linear-gradient(135deg,#5b1a8c,#8e2bd1)] text-white" : "text-black hover:bg-[#5b1a8c] hover:text-white"}`}>
            <Icon className="hidden min-[400px]:block w-3 h-3 sm:w-4 sm:h-4 shrink-0" /> {label}
          </NavLink>
        ))}
        <a href={SITE.telegram} target="_blank" rel="noopener noreferrer" data-testid="nav-link-telegram"
          className="flex items-center gap-1 whitespace-nowrap px-1.5 sm:px-2.5 py-1.5 sm:py-2 text-[11px] sm:text-[14px] font-extrabold text-[#229ED9] hover:bg-[#229ED9] hover:text-white transition-colors">
          <i className="fa-brands fa-telegram hidden min-[400px]:block text-[12px] sm:text-[16px] shrink-0" /> Join Telegram
        </a>
      </nav>
    </header>
  );
};
