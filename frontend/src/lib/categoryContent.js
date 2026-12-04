// SEO content + native FAQs for category pages (keyed by category slug)
const ul = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join("")}</ul>`;
const ol = (items) => `<ol>${items.map((i) => `<li>${i}</li>`).join("")}</ol>`;

const ALL_YONO_APPS = `
<h2>All Yono Apps – Games, Bonus &amp; Important Information</h2>
<p>All Yono Apps is an informational directory that helps users explore different mobile gaming applications across categories such as Rummy Games, Ludo Games, Slots, Bingo, Spin Games, 777 Games, Card Games, and Maha Games. Users can visit individual app pages to learn about available features, reported bonus offers, Android compatibility, and other important details.</p>
<p>Some third-party gaming platforms may advertise welcome bonuses, referral rewards, tournaments, deposits, or withdrawal facilities. However, offers, app versions, eligibility requirements, and payment conditions can vary between platforms and may change over time. Always check the latest official information and applicable terms before relying on any promotional claim.</p>
<p>ABC Rummy Games (abcrummygames.com) provides independent informational coverage of third-party gaming applications. We do not operate or manage the apps listed, control user accounts, process payments, or guarantee bonuses, withdrawals, app safety, or financial outcomes.</p>
<p>For more information, review the relevant app details, terms and conditions, and safety guidance before downloading or using any application.</p>
<p>Our directory may include different categories such as Rummy Games, Ludo Games, Slots, Yono Games, Maha Games, and other mobile gaming applications.</p>
<p><b>Popular searches:</b> All Yono Apps, All Yono Games, Yono Game List, Yono Apps List, Yono Rummy, Gold Rummy, Ludo Rummy, Maha Games, Yono VIP, 567 Slots, Top Gamer, Spin Crush, and New Yono Games.</p>
<p>App names, versions, offers, and availability can change over time. Always verify the latest information before downloading or using an application.</p>`;

const ALL_YONO_GAMES = `
<h2>All Yono Games Download for Android – Free – Latest Version</h2>
<p>All Yono Games is an informational platform for users who want to explore Yono-style gaming apps and discover different mobile game categories in one place. Android users can review available game information, app features, installation details, and the latest updates before choosing an application.</p>
<p>Whether you are looking for card games, casual games, Rummy-style apps, or other mobile gaming options, All Yono Games helps you learn about available platforms and their basic features. App availability, supported devices, registration requirements, and promotional offers may vary depending on the individual app.</p>
<h3>What Is All Yono Games?</h3>
<p>All Yono Games provides informational coverage of various gaming applications and related updates. Users can explore app details, learn about installation requirements, and review important terms before visiting an app’s official website. The platform is designed to make gaming-related information easier to understand for Android users.</p>
<h3>All Yono Games Features</h3>
${ul([
  "<b>Game Information:</b> Explore details about different Yono-style gaming applications.",
  "<b>Android Compatibility:</b> Check the device and Android version requirements for individual apps.",
  "<b>Latest Updates:</b> Review available version information before installing an application.",
  "<b>Installation Guidance:</b> Learn the general steps for downloading and installing compatible apps.",
  "<b>Offer Details:</b> Review promotional terms carefully because bonuses and eligibility conditions can change.",
  "<b>Safety Information:</b> Understand app permissions, privacy terms, and account requirements before use.",
])}
<h3>How to Download All Yono Games for Android</h3>
<p>To explore a particular game, first identify the app you want to use and check whether its official download source is available. Follow these general steps:</p>
${ol([
  "Visit the relevant official website or a trusted app distribution source.",
  "Check the app name, version information, compatibility, and permissions.",
  "Download the installation file only if the source is trustworthy.",
  "If an APK is required, review Android’s security warnings before proceeding.",
  "Follow the app’s official installation instructions and review its terms before creating an account.",
])}
<p><b>Important:</b> Do not install unknown APK files or disable device security protections for an unverified application.</p>
<h3>Games and App Categories</h3>
<p>The apps covered by All Yono Games may include card games, casual games, Rummy-style platforms, and other mobile gaming categories. The available selection depends on each individual application’s current status and distribution arrangements. Check the details of a specific app before downloading it.</p>
<h3>Bonus Offers and Account Information</h3>
<p>Some gaming applications may advertise welcome bonuses, referral rewards, or other promotional offers. These offers are controlled by the individual platform and may be subject to eligibility requirements, verification, minimum activity, or other terms. Always read the latest official conditions rather than relying on an unverified promotional claim.</p>
<p>All Yono Games does not guarantee bonus availability, withdrawals, winnings, or financial outcomes. Never share your password, OTP, or sensitive banking information with an untrusted website or person.</p>
<h3>Safety and Responsible Gaming</h3>
<p>Before using any gaming application, review its privacy policy, permissions, age requirements, and applicable local laws. Some gaming apps may involve deposits or financial risks. Do not spend money you cannot afford to lose, and avoid treating gaming as a source of guaranteed income.</p>
<p>This information is intended for adults who are legally permitted to access the relevant services in their location. Users should check applicable laws and the individual platform’s terms before participating.</p>
<h3>About All Yono Games</h3>
<p>All Yono Games is an independent informational platform. It does not operate, own, or manage every application mentioned in its content, and it does not process users’ deposits, withdrawals, or account transactions. App names and trademarks belong to their respective owners.</p>
<h3>Conclusion</h3>
<p>All Yono Games Download for Android – Free – Latest Version helps users explore gaming applications, review available features, and understand basic download and safety information. Before installing any app, verify its source, check compatibility, read the applicable terms, and make responsible decisions.</p>`;

const LIST_APPS = ["Jaiho 91", "Jaiho Play", "Yono VIP", "Yono Rummy", "Yono Slots", "Spin 777", "Spin 101", "Spin Crush", "Rummy 91", "Rummy 888", "Rummy Ludo", "OK Rummy", "IND Rummy", "Joy Rummy", "Boss Rummy", "Top Rummy", "Diwa 777", "Diwa Slots", "Hindi 777", "Ever 777", "Tara 777", "Jaiho 777", "Jaiho Slots", "Maha Games", "Gold Rummy", "567 Slots", "Saga Slots", "Bingo 101", "IND Club", "Share Slots", "Spin Gold", "Rani Slots", "YN 777", "777 Game", "Love Rummy", "Game Rummy", "Top Gamer"];

const ALL_YONO_GAMES_LIST = `
<h2>All Yono Games List – Explore Popular Yono Apps</h2>
<p>Welcome to the All Yono Games List, where users can explore different mobile gaming applications across popular categories. Our directory includes information about Yono Games, Rummy Apps, Ludo Games, Slots, 777 Games, and other gaming platforms. App features, versions, and availability may change, so check the latest details before downloading.</p>
<h3>Popular Yono Games and Apps</h3>
<ul class="cat-grid">${LIST_APPS.map((n) => `<li>${n}</li>`).join("")}</ul>
<h3>Explore Different Gaming Categories</h3>
${ul([
  "<b>Yono Apps:</b> Discover information about different Yono-style gaming applications and their features.",
  "<b>Rummy Games:</b> Explore app information for Rummy-related platforms, including Rummy 91, Rummy 888, and OK Rummy.",
  "<b>Slots and 777 Games:</b> Find information about apps such as Spin 777, Diwa Slots, Jaiho 777, and Hindi 777.",
  "<b>Ludo and Card Games:</b> Explore mobile apps featuring Ludo, cards, and other casual game categories.",
])}
<h3>Important Information</h3>
<p>This list is provided for informational purposes. App names, official download sources, versions, promotional offers, and availability may change. We do not operate or manage the third-party apps listed here and do not guarantee bonuses, withdrawals, winnings, or financial outcomes. Check app permissions, official terms, age requirements, and local laws before using any application.</p>
<p><b>Popular searches:</b> All Yono Games List, All Yono Apps List, New Yono Games, Yono Game List, Yono Rummy Apps, Yono VIP, Jaiho Play, Maha Games, 567 Slots, and Latest Yono Apps.</p>`;

const NEW_YONO_GAMES = `
<h2>New Yono Games 2026 – Latest Apps for Android</h2>
<p>Explore New Yono Games and discover apps across popular categories, including Rummy, Slots, Spin Games, 777 Games, Bingo, and Ludo. Browse the All Yono Games list to review app features, versions, and Android compatibility.</p>
<p><b>Popular Apps:</b> Jaiho Play, Yono 777, Yono Rummy, Spin Crush, 567 Slots, Bingo 101, and Jaiho Slots.</p>
<p>App availability and versions may change. Always verify the official download source, app permissions, and terms before installing. Bonuses and financial outcomes are not guaranteed.</p>`;

const rummyBlock = (h, focus) => `
<h2>${h} – Rummy Apps for Android</h2>
<p>${h} is an informational section of ABC Rummy Games where you can explore Rummy-style mobile apps in one place. ${focus} Each app page shows the reported sign up bonus, minimum withdrawal, APK size, version and FAQs, so you can compare apps before installing.</p>
<h3>What You Can Check on Each App Page</h3>
${ul(["Reported sign up bonus and minimum withdrawal (offers can change)", "App version, size and Android compatibility", "Available game types such as Points, Pool and Deals Rummy", "App permissions, safety tips and FAQs"])}
<h3>Safety and Responsible Gaming</h3>
<p>Download apps only from a source you trust, check the permissions before installing and never share your OTP, PIN or banking password with anyone. Real-money games involve financial risk – play only if you are 18+ and it is legal in your state. Bonuses, withdrawals and winnings are not guaranteed.</p>
<p><b>Popular searches:</b> ${h}, Yono Rummy, Rummy APK Download, New Rummy App, Rummy 91, Rummy 888, OK Rummy, Joy Rummy, Boss Rummy and Top Rummy.</p>`;

const UNCATEGORIZED = `
<h2>More Yono Apps – Other Rummy, Slots &amp; Spin Apps</h2>
<p>More Yono Apps lists additional Rummy, Slots, Spin and 777 apps on ABC Rummy Games that are not part of a specific category yet. Open any app page to see its reported bonus, minimum withdrawal, version and FAQs.</p>
<p>App names, versions and offers can change at any time. Always verify the official source, permissions and terms before installing. Bonuses and financial outcomes are not guaranteed.</p>`;

const genericFaqs = (h) => [
  [`What is ${h}?`, `${h} is an informational list on ABC Rummy Games where you can explore apps, their reported bonus, minimum withdrawal and other details.`],
  [`How do I download apps from ${h}?`, "Open the app page, check the version, permissions and source, and install only if you trust the source."],
  ["Are bonuses and withdrawals guaranteed?", "No. Offers, eligibility and withdrawal rules are controlled by each app and can change. Always read the latest official terms."],
  ["Is it safe to install these apps?", "Check the source and permissions before installing, never share your OTP or PIN, and play only if you are 18+ and it is legal in your state."],
];

export const CATEGORY_CONTENT = {
  "all-yono-games/all-yono-apps": {
    title: "All Yono Apps – Games, Bonus & Important Information | ABC Rummy Games",
    desc: "All Yono Apps directory – explore Rummy, Ludo, Slots, Bingo, Spin, 777 and Maha Games apps with features, reported bonus offers and Android compatibility.",
    html: ALL_YONO_APPS,
    faqs: [
      ["What is All Yono Apps?", "All Yono Apps is an informational directory of mobile gaming apps across Rummy, Ludo, Slots, Bingo, Spin, 777, Card and Maha Games categories."],
      ["Does ABC Rummy Games operate these apps?", "No. We provide independent information only. We do not operate the apps, control user accounts, process payments or guarantee bonuses, withdrawals or app safety."],
      ["Are the bonus offers fixed?", "No. Offers, app versions, eligibility and payment conditions vary between platforms and can change. Always check the latest official terms."],
      ["What should I check before downloading?", "Review the app details, terms and conditions, permissions and safety guidance before downloading or using any application."],
    ],
  },
  "all-yono-games": {
    title: "All Yono Games Download for Android – Free – Latest Version | ABC Rummy Games",
    desc: "All Yono Games Download for Android – explore Yono-style gaming apps, features, installation details, latest versions and safety information in one place.",
    html: ALL_YONO_GAMES,
    faqs: [
      ["What is All Yono Games?", "All Yono Games is a platform for exploring information about Yono-style gaming apps, their features, updates, and general installation requirements."],
      ["Can I download All Yono Games on Android?", "Android users can review individual app details and compatibility. Download availability depends on the specific application’s official distribution source."],
      ["Are all games free to play?", "Not necessarily. Some apps may offer free features, while others may include paid features or financial transactions. Check the terms of each app before use."],
      ["Are bonuses and withdrawals guaranteed?", "No. Promotional offers, eligibility conditions, and withdrawal policies vary by platform. Review the latest official terms before relying on any claim."],
    ],
  },
  "all-yono-games-list": {
    title: "All Yono Games List – Explore Popular Yono Apps 2026 | ABC Rummy Games",
    desc: "All Yono Games List – explore popular Yono apps like Jaiho 91, Jaiho Play, Yono VIP, Yono Rummy, Spin 777, Rummy 91, 567 Slots and more across Rummy, Slots and 777 categories.",
    html: ALL_YONO_GAMES_LIST,
    faqs: genericFaqs("All Yono Games List"),
  },
  "new-yono-games": {
    title: "New Yono Games 2026 – Latest Apps for Android | ABC Rummy Games",
    desc: "New Yono Games 2026 – explore the latest Rummy, Slots, Spin, 777, Bingo and Ludo apps for Android like Jaiho Play, Yono 777, Spin Crush and 567 Slots.",
    html: NEW_YONO_GAMES,
    faqs: genericFaqs("New Yono Games"),
  },
  "yono-rummy-apk": { html: rummyBlock("Yono Rummy APK", "Here you can find Rummy APK apps for Android with their latest version details."), faqs: genericFaqs("Yono Rummy APK") },
  "yono-rummy-app": { html: rummyBlock("Yono Rummy App", "Compare popular Rummy apps and their features before choosing one."), faqs: genericFaqs("Yono Rummy App") },
  "yono-rummy-game": { html: rummyBlock("Yono Rummy Game", "Explore Rummy games like Points, Pool and Deals Rummy across different apps."), faqs: genericFaqs("Yono Rummy Game") },
  uncategorized: { html: UNCATEGORIZED, faqs: genericFaqs("More Yono Apps") },
};
