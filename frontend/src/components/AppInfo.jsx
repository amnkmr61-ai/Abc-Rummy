import { SITE } from "../lib/site";

const H2 = ({ children }) => (
  <h2 className="mx-2.5 mt-6 mb-2 border-l-[6px] border-blue-600 border-b-2 border-b-slate-200 px-2 py-2 font-display font-extrabold text-[20px] text-red-600">{children}</h2>
);
const Steps = ({ items }) => (
  <ul className="mx-4 space-y-1.5 text-[15px] text-slate-800">
    {items.map((t, i) => <li key={i}><b>{i + 1}.</b> {t}</li>)}
  </ul>
);

export const AppInfo = ({ app, content }) => {
  const n = app.name;
  const dl = app.download_url || SITE.telegram;
  const rows = [["Apk Name", `${n} APK`], ["Sign Up Bonus", app.bonus], ["Minimum Withdrawal", app.min_withdraw], ["APK Size", app.size], ["Price", "Free"]];
  const table = (
      <table className="mx-auto mt-4 w-[94%] overflow-hidden rounded-lg text-[14px] bg-gradient-to-r from-[#e0e0e0] to-[#f9f9f9]" data-testid="app-details-table">
        <thead><tr><th className="p-3 text-left text-red-600">Title</th><th className="p-3 text-left text-red-600">App Details</th></tr></thead>
        <tbody>
          {rows.map(([k, v]) => <tr key={k} className="border-b-2 border-slate-200 even:bg-[#f9f9f9]"><td className="p-2.5 font-bold border-r-2 border-slate-200">{k}</td><td className="p-2.5">{v}</td></tr>)}
          <tr><td className="p-2.5 font-bold border-r-2 border-slate-200">{n} APK Download Link</td><td className="p-2.5"><a href={dl} target="_blank" rel="noopener noreferrer nofollow" className="font-bold text-blue-700" data-testid="table-download-link">Click Here</a></td></tr>
        </tbody>
      </table>
  );
  if (content) return (
    <section data-testid="app-info">
      {table}
      <h2 className="box-title mx-2.5 mt-6 mb-2 border-l-[6px] border-blue-600 border-b-2 border-b-slate-200 px-2 py-2 font-display font-extrabold text-[24px] text-red-600" data-testid="description-heading">Description</h2>
      <div data-testid="page-owner-content" dangerouslySetInnerHTML={{ __html: content }} />
    </section>
  );
  return (
    <section data-testid="app-info">
      <H2>About {n}</H2>
      <p className="mx-4 text-[15px] leading-relaxed text-slate-800">
        {app.description?.trim() || <>Experience the excitement of <b>{n}</b> and grab a sign up bonus of upto <b>{app.bonus}</b>. With a minimum withdrawal limit of just <b>{app.min_withdraw}</b>, cashing out your winnings is quick and easy. Download {n} APK now and start playing!</>}
      </p>
      {table}
      <H2>How To Get {n} Promo Code And Enjoy Free Earning</H2>
      <Steps items={[<>First join our official <b>Telegram Channel</b> <a href={SITE.telegram} className="font-bold text-blue-700" target="_blank" rel="noopener noreferrer">{SITE.telegram}</a></>,
        <>Get daily <b>new promo codes</b> of {n} and other apps.</>, <><b>Copy</b> the promo code and open the {n} app.</>,
        <>Go to the <b>Rewards / Gift</b> section.</>, "Enter or paste your promo code.", <>Done! You will get a <b>free extra bonus</b>.</>]} />
      <H2>How To Get Sign Up Bonus In {n}?</H2>
      <Steps items={[<><b>Download</b> the {n} APK.</>, <><b>Install</b> the {n} APK.</>, <><b>Open</b> the {n} app.</>,
        <>Click on the <b>Profile</b> button and bind your mobile number.</>, <>Done! You will get upto <b>{app.bonus} Sign Up Bonus</b>.</>]} />
      <H2>Withdrawal Information Of {n}</H2>
      <ul className="mx-4 space-y-1.5 text-[15px] text-slate-800">
        <li>• Minimum withdrawal amount is <b>{app.min_withdraw}</b> via UPI or bank.</li>
        <li>• Withdrawals are credited to your bank/UPI, sometimes instantly or within <b>48 hours</b>.</li>
        <li>• If you do not receive your withdrawal within 48 hours, contact <b>{n} customer service</b>.</li>
      </ul>
      <H2>How to Download and Get Started with {n}?</H2>
      <Steps items={[<>Tap on the <b>Download {n} APK</b> button above.</>, `Download the ${n} APK from the provided link.`,
        "After the APK is downloaded, tap on Install.", `Open the ${n} app after successful installation.`, <>Register and get your <b>Sign Up Bonus</b>!</>]} />
    </section>
  );
};
