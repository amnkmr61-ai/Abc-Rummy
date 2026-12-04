import { Seo } from "../components/Seo";
import { SITE } from "../lib/site";

const D = SITE.domain;
export const PAGES = {
  "about-us": {
    h: "About Us",
    title: "About Us - ABC Rummy Games | All Rummy & Yono Apps List",
    desc: "About ABC Rummy Games - India's daily updated list of all Rummy, Teen Patti and Yono apps with sign up bonus and ₹100 minimum withdrawal.",
    body: [
      `Welcome to ${D}. We share a daily updated list of the latest Rummy, Teen Patti, Slots and Yono apps along with their sign up bonus and minimum withdrawal details.`,
      "Our goal is to help users find new apps quickly in one place. We check the bonus and withdrawal information shared by each app before listing it.",
      "Join our Telegram channel to get new app updates and promo codes first.",
    ],
  },
  "contact-us": {
    h: "Contact Us",
    title: "Contact Us - ABC Rummy Games",
    desc: "Contact ABC Rummy Games for app listing, removal requests or any query. Reach us on Telegram or email.",
    body: [
      "For app listing, removal requests, advertisement or any other query, contact us using the details below.",
      `Telegram: ${SITE.telegram}`,
      `Email: ${SITE.email}`,
      "We usually reply within 24 to 48 hours.",
    ],
  },
  disclaimer: {
    h: "Disclaimer",
    title: "Disclaimer - ABC Rummy Games",
    desc: "Read the ABC Rummy Games disclaimer. We do not own or run any listed app. Rummy apps involve financial risk and are for 18+ users only.",
    body: [
      `${D} is only an information website. We do not own, operate or promote any of the apps listed here, and we are not responsible for any profit or loss.`,
      "These games involve an element of financial risk and may be addictive. Please play responsibly and at your own risk. Only for 18+ users.",
      "Rummy and similar real money games are banned in Andhra Pradesh, Sikkim, Nagaland, Assam, Arunachal Pradesh, Tamil Nadu, Odisha and Telangana. Users from these states should not download these apps.",
      "All logos and trademarks belong to their respective owners.",
    ],
  },
  "privacy-policy": {
    h: "Privacy Policy",
    title: "Privacy Policy - ABC Rummy Games",
    desc: "Privacy Policy of ABC Rummy Games. Learn how we handle visitor information.",
    body: [
      `${D} does not ask visitors to create an account or share personal information.`,
      "We may use basic analytics and cookies to understand how visitors use the website. Links to third party apps are governed by their own privacy policies.",
      `For any privacy related question, email us at ${SITE.email}.`,
    ],
  },
  "terms-and-conditions": {
    h: "Terms & Conditions",
    title: "Terms & Conditions - ABC Rummy Games",
    desc: "Terms and Conditions for using ABC Rummy Games website.",
    body: [
      `By using ${D} you agree that you are 18 years or older and that you use the listed apps at your own risk.`,
      "App bonus and withdrawal details can change at any time by the app owners. We try to keep information updated but do not guarantee accuracy.",
      "We may update these terms at any time without notice.",
    ],
  },
};

export default function InfoPage({ slug }) {
  const p = PAGES[slug];
  return (
    <main className="bg-white min-h-[60vh] px-4 py-6" data-testid={`page-${slug}`}>
      <Seo title={p.title} description={p.desc} path={`/${slug}`} />
      <h1 className="font-display font-extrabold text-3xl text-[#0b1a33] border-l-[6px] border-[#0b1a33] pl-3">{p.h}</h1>
      <div className="mt-5 space-y-3 text-[15px] leading-relaxed text-slate-700">
        {p.body.map((t, i) => <p key={i}>{t}</p>)}
      </div>
    </main>
  );
}
