import { Link } from "react-router-dom";
import { AppLogo } from "./AppIcon";

export const AppRow = ({ app, index, prefix = "app" }) => (
  <li data-testid={`${prefix}-row-${index + 1}`} className="app-row">
    <span className="app-row-num">{index + 1}.</span>
    <AppLogo app={app} className="app-row-icon" />
    <div className="flex-1 min-w-0 ml-2">
      <h3 className={`app-row-title ${(app?.name || "").length > 12 ? "app-row-title-long" : ""}`} data-testid={`${prefix}-name-${index + 1}`}>{app?.name}</h3>
      <p className="app-row-bonus"><i className="fa-solid fa-gift" /> Sign Up Bonus {app?.bonus}</p>
      <p className="app-row-withdraw"><i className="fa-solid fa-building-columns" /> Min. Withdraw {app?.min_withdraw}</p>
    </div>
    <Link to={`/game/${app?.slug}/`} data-testid={`${prefix}-download-btn-${index + 1}`} className="app-row-btn">
      <i className="fa-solid fa-download" /> Download
    </Link>
  </li>
);
