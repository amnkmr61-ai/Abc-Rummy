const all = () => true;
const isNew = (a) => a?.is_new;
const rummy = (a) => /rummy/i.test(a?.name || "");

const KW = (h) => {
  const k = h.toLowerCase();
  const b = k.replace(/ (apk|app|game)$/, "");
  return [...new Set([k, `${k} 2026`, `${b} apk`, `${b} apk download`, `${b} app`, `${k} list`, `new ${k}`, `latest ${k}`, `${k} bonus`, `${k} ₹51 bonus`,
    `${k} ₹100 withdrawal`, `${k} real cash`, `${k} telegram`, "abc rummy", "abc rummy games", "all yono games", "yono rummy",
    "yono games", "rummy apk download", "teen patti apk"])].join(", ");
};

const C = (slug, h1, title, desc, rule) => ({ slug, path: `/game/category/${slug}/`, h1, title, desc, rule, keywords: KW(h1) });

export const CATEGORIES = [
  C("all-yono-games", "All Yono Games",
    "All Yono Games List 2026 - Download All Yono Games With ₹51 To ₹500 Bonus | ABC Rummy Games",
    "All Yono Games list - Download all Yono games, Yono Rummy, Yono Slots and Teen Patti apps with ₹51 to ₹500 sign up bonus and ₹100 minimum withdrawal on ABC Rummy Games.", all),
  C("all-yono-games/all-yono-apps", "All Yono Apps",
    "All Yono Apps - Download All Yono Apps List With ₹51 Bonus | ABC Rummy Games",
    "All Yono Apps in one place - Download every Yono app APK with upto ₹500 sign up bonus and ₹100 minimum withdrawal. Daily updated list on ABC Rummy Games.", all),
  C("all-yono-games-list", "All Yono Games List",
    "All Yono Games List - Complete Yono Game APK List 2026 | ABC Rummy Games",
    "Complete All Yono Games List 2026 - Yono 777, Yono VIP, Yono Arcade, Spin and Slots apps with sign up bonus and minimum withdrawal details.", all),
  C("new-yono-games", "New Yono Games",
    "New Yono Games 2026 - Download Latest Yono Apps With New Sign Up Bonus | ABC Rummy Games",
    "New Yono Games 2026 - Download the latest launched Yono and Rummy apps with fresh sign up bonus and ₹100 minimum withdrawal. Updated daily.", isNew),
  C("yono-rummy-apk", "Yono Rummy APK",
    "Yono Rummy APK Download - All Rummy APK With ₹51 Bonus | ABC Rummy Games",
    "Yono Rummy APK download - Get all Rummy APK files with ₹51 to ₹500 sign up bonus and ₹100 minimum withdrawal. Safe and updated links.", rummy),
  C("yono-rummy-app", "Yono Rummy App",
    "Yono Rummy App - Best Rummy Apps List With Sign Up Bonus | ABC Rummy Games",
    "Yono Rummy App list - Find the best Rummy apps with sign up bonus, fast UPI withdrawal and ₹100 minimum withdrawal on ABC Rummy Games.", rummy),
  C("yono-rummy-game", "Yono Rummy Game",
    "Yono Rummy Game - Play All Rummy Games With Bonus | ABC Rummy Games",
    "Yono Rummy Game list - Download and play all Rummy games with sign up bonus and ₹100 minimum withdrawal. New Rummy games added daily.", rummy),
  C("uncategorized", "More Yono Apps",
    "More Yono Apps - Other Rummy & Slots Apps | ABC Rummy Games",
    "More Yono apps and other Rummy, Slots and Spin games with sign up bonus and ₹100 minimum withdrawal on ABC Rummy Games.", all),
];

export const appsForCategory = (cat, apps) => {
  const list = Array.isArray(apps) ? apps : [];
  const tagged = list.filter((a) => Array.isArray(a?.categories) && a.categories.includes(cat.slug));
  return tagged.length ? tagged : list.filter(cat.rule);
};
