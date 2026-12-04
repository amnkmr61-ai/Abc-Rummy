import { Banner } from "../components/Banner";
import { AppList } from "../components/AppList";
import { Notice } from "../components/Footer";
import { Seo } from "../components/Seo";
import { HomeSeo } from "../components/HomeSeo";
import { FeaturedApps } from "../components/FeaturedApps";
import { ThanksDivider } from "../components/ThanksDivider";

export const HOME_TITLE = "Abc Rummy (Yono) Apk Download & Free Bonus ₹45 To ₹800 - Latest Yono Games";
export const HOME_DESC = "Welcome to ABC Rummy Games, an independent informational directory to explore All Yono Apps, Yono Games, Yono Rummy, Yono 777, Rummy, Teen Patti and Slots.";

export default function Home() {
  return (
    <main data-testid="home-page">
      <Seo title={HOME_TITLE} description={HOME_DESC} path="/" />
      <h1 className="sr-only">ABC Rummy Games — All Yono Games &amp; Rummy APK Download</h1>
      <Banner />
      <AppList />
      <p className="px-3 py-3 text-[13px] leading-relaxed text-slate-700 bg-white" data-testid="home-seo-text">
        <b>ABC Rummy Games</b> - Download All Rummy & Yono Apps And Get ₹51 To ₹1500 Sign Up Bonus With Minimum Withdrawal ₹100 In Each App | Yono Rummy | Yono 777 App | Teen Patti | Yono Games | Yono App
      </p>
      <FeaturedApps />
      <HomeSeo />
      <Notice />
      <ThanksDivider />
    </main>
  );
}
