import { Star } from "lucide-react";

const FEATURED = [
  ["Yono Rummy APK – India’s Popular Rummy Platform", [
    "Yono Rummy is one of the most popular mobile rummy gaming platforms designed for players who enjoy skill-based card games. The app brings together classic rummy gameplay, modern features, and a smooth mobile experience. Whether you are new to rummy or already an experienced player, Yono Rummy offers a simple and engaging way to enjoy the game anytime.",
    "The platform focuses on providing fast gameplay, easy navigation, and secure transactions for Indian users. Players can participate in different rummy formats such as Points Rummy, Pool Rummy, and Deals Rummy, each offering unique strategies and challenges. With quick matchmaking and real-time tables, the app keeps the game exciting and competitive.",
    "One of the biggest reasons players choose Yono Rummy APK is the attractive welcome rewards and regular promotions. New users often receive signup bonuses, while existing players can access daily rewards, referral benefits, and seasonal events. These features help keep the gameplay rewarding and engaging.",
    "Downloading the Yono Rummy App is quick and easy. Most users install the APK version on Android devices and start playing within minutes. The platform supports popular payment methods in India such as UPI, Paytm, PhonePe, and Google Pay, making deposits and withdrawals simple for players.",
  ]],
  ["Yono VIP – Premium Gaming Experience", [
    "Yono VIP is a premium mobile gaming platform designed for players who enjoy a combination of slot games, card games, and skill-based challenges in one place. The app has become popular among Indian players because it offers a smooth gaming experience, attractive rewards, and a wide selection of entertaining games.",
    "Unlike many single-game apps, Yono VIP APK provides access to multiple gaming categories. Players can explore rummy tables, exciting slot machines, and other arcade-style games without switching between different applications. This all-in-one approach makes the platform convenient for users who enjoy trying different games.",
    "One of the main attractions of the Yono VIP App is its reward system. New users often receive welcome bonuses, while regular players can enjoy daily rewards, promotional events, and special VIP offers. These bonuses help make gameplay more exciting and encourage players to participate in various tournaments and competitions available on the platform.",
    "The app is designed with a user-friendly interface, allowing players to easily navigate between games, manage their accounts, and track rewards. Whether you are joining a quick game or exploring new slot machines, the platform keeps the process simple and fast.",
  ]],
  ["Yono Games APK – Complete Gaming Hub", [
    "Yono Games is a growing mobile gaming platform that offers a wide collection of entertainment apps designed for players who enjoy variety and fast-paced gameplay. The platform brings together different types of games in one place, including slots, card games, arcade games, and casual mobile games, making it a popular choice among Indian users.",
    "Unlike single-game apps, Yono Games focuses on providing multiple gaming experiences in one ecosystem. Players can explore exciting slot machines, skill-based card games, and quick arcade challenges without switching between different platforms. This variety keeps the gameplay fresh and entertaining for both new and experienced players.",
    "One of the key features of Yono Games APK is its simple interface and easy navigation. Players can quickly browse available games, join tables, and start playing within minutes. The app is optimized for Android devices and works smoothly on most smartphones, allowing users to enjoy games anytime and anywhere.",
  ]],
];

export const FeaturedApps = () => (
  <section className="bg-white px-3 py-4" data-testid="featured-apps-section">
    <h2 className="text-[18px] md:text-[20px] font-extrabold text-[#2a0a5e] border-l-4 border-[#3f51b5] pl-2">Featured Gaming Apps</h2>
    <div className="mt-3 space-y-3">
      {FEATURED.map(([title, paras], i) => (
        <article key={title} className="rounded-lg border border-[#3f51b5]/20 bg-[#f6f7ff] p-3" data-testid={`featured-app-${i + 1}`}>
          <h3 className="flex items-start gap-2 text-[16px] font-extrabold text-[#3f51b5]">
            <Star size={18} className="mt-0.5 shrink-0 fill-[#ffb300] text-[#ffb300]" />{title}
          </h3>
          {paras.map((p) => <p key={p.slice(0, 30)} className="mt-2 text-[14px] leading-relaxed text-slate-700">{p}</p>)}
        </article>
      ))}
    </div>
  </section>
);
