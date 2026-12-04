import { ICON_GRID, ICON_SHIELD, ICON_MEDAL } from "./icons";
import { GENERIC_ACCORDIONS, GENERIC_FAQ, sysreq } from "./pageContentF";
import { opening } from "./pageContentG";

// User-supplied articles (789 Jackpots Yono, Diwa Game, Top Rummy). FAQs live in FAQ_I (native red FAQ box).

const steps = (list) => list.map(([t, p]) => `<p><strong>${t}</strong></p>\n<p>${p}</p>`).join("\n");
const ul = (items) => `<ul>\n${items.map(([b, t]) => `<li><strong>${b}:</strong> ${t}</li>`).join("\n")}\n</ul>`;
const li = (items, tag = "ul") => `<${tag}>\n${items.map((t) => `<li>${t}</li>`).join("\n")}\n</${tag}>`;

const J789_INTRO = opening("789 Jackpots Yono", "789 Jackpots Yono APK Download: ₹50 Free Coins की पूरी जानकारी", "₹50 Free Coins")
  .replace(/<h2>789 Jackpots Yono ₹50 Free Coins<\/h2>[\s\S]*$/, "");

const JACKPOTS_789 = `<div class="yr" lang="hi">
${J789_INTRO}
<h2>789 Jackpots Yono APK का Latest Version कैसे जांचें?</h2>
<p>“789 Jackpots Yono Latest Version” एक Promotional Search Term है जिसे कुछ Websites के साथ प्रचारित किया जाता है। किसी भी Download से पहले नीचे दी गई जानकारी जरूर चेक करें:</p>
${ul([["Developer Verification", "Developer की पहचान और उसकी आधिकारिक वेबसाइट जांचें।"], ["Version Number", "Version Number को विश्वसनीय Release Information से मिलाएं।"], ["Android Compatibility", "सुनिश्चित करें कि ऐप आपके Android Operating System Version के साथ Compatible है।"], ["File Security", "APK को किसी भरोसेमंद Security Tool से Scan करें।"], ["Application Permissions", "देखें कि ऐप किन Permissions की मांग करता है और क्या वे जरूरी हैं।"], ["Privacy Policy", "समझें कि ऐप आपकी Personal Information कैसे Collect और Use करता है।"]])}
<p>किसी वेबसाइट पर File को “Latest Version” बताने से यह गारंटी नहीं मिलती कि वह असली या सुरक्षित है। अनजान लोगों द्वारा Upload की गई Files और आधिकारिक वेबसाइट जैसी दिखने वाली संदिग्ध Pages से बचें।</p>
<h2>क्या 789 Jackpots Yono पर ₹50 Bonus मिलता है?</h2>
<p>“₹50 Free Coins” एक Promotional Offer है जिसे कुछ 789 Jackpots Yono Download Searches के साथ प्रचारित किया जाता है। यह Offer Guaranteed नहीं है और समय के साथ बदल भी सकता है। किसी Reward या Signup Offer को स्वीकार करने से पहले इन बातों की जांच करें:</p>
${ul([["Eligibility", "क्या यह ऑफर केवल नए यूजर्स के लिए है और क्या आपके क्षेत्र में उपलब्ध है?"], ["Bonus Amount", "क्या ₹50 निश्चित Bonus है या विज्ञापित अधिकतम राशि?"], ["Registration Conditions", "क्या Registration, Verification या अन्य शर्तें पूरी करनी होंगी?"], ["Payment Requirement", "क्या Bonus पाने के लिए Deposit या Purchase करना जरूरी है?"], ["Reward Type", "क्या यह Cash है या सीमित इस्तेमाल वाला Promotional Reward?"], ["Expiry Date", "क्या Promotion की कोई समय सीमा या अतिरिक्त शर्तें हैं?"]])}
<p>यह न मानें कि स्क्रीन पर दिखाई देने वाले सभी Bonuses को Cash के रूप में Withdraw किया जा सकता है। किसी Reward को Activate करने के लिए अग्रिम Payment न करें और अपना OTP, UPI PIN, Banking Password या अन्य संवेदनशील जानकारी साझा न करें।</p>
<h2>789 Jackpots Yono APK को सुरक्षित तरीके से कैसे Install करें?</h2>
<p>अनजान वेबसाइट से APK Download और Install करने पर Android डिवाइस की सुरक्षा को खतरा हो सकता है। किसी भी Gaming Application को Install करते समय इन सावधानियों का पालन करें।</p>
${steps([["Step 1: Download Source की पुष्टि करें", "आधिकारिक App Store Listing या Developer की सत्यापित वेबसाइट को प्राथमिकता दें। बिना मांगे भेजे गए Links, संदिग्ध Advertisements और किसी प्रसिद्ध Brand की नकल करने वाली Websites से बचें।"], ["Step 2: Application Details जांचें", "Developer का नाम, Package ID, Version Number और Privacy Policy देखें। सुनिश्चित करें कि ये विवरण उसी Application से मेल खाते हैं जिसे आप Install करना चाहते हैं।"], ["Step 3: APK File Scan करें", "किसी भरोसेमंद Mobile Security Software या File-Scanning Service से APK को Scan करें। Clean Scan कुछ जोखिमों का पता लगाने में मदद कर सकता है, लेकिन यह ऐप की 100% सुरक्षा की गारंटी नहीं देता।"], ["Step 4: App Permissions की समीक्षा करें", "यदि कोई Game App बिना स्पष्ट कारण के SMS Messages, Contacts, Accessibility Services या Device Administration का Access मांगता है, तो सावधान रहें।"], ["Step 5: Personal Information सुरक्षित रखें", "Bonus Activation या Installation Support में मदद करने का दावा करने वाले किसी व्यक्ति को Password, OTP, UPI PIN या Banking Details न दें। यदि Download Source या मांगी गई Permissions संदिग्ध लगें, तो Installation रोक दें।"]])}
${GENERIC_ACCORDIONS("789 Jackpots Yono", "₹50 Free Coins", "789 Jackpots Yono APK Download").replace("₹50 Free Coins आकर्षक लग सकता है", "₹50 Free Coins आकर्षक लग सकते हैं")}
${sysreq(55)}
</div>`;

const TOP_RUMMY = `<div class="yr" lang="hi">
${opening("Top Rummy", "Top Rummy APK Download करें और ₹200 Welcome Bonus पाने का दावा जानें", "₹200 Welcome Bonus")}
${ul([["New User Eligibility", "क्या यह ऑफर केवल नए यूज़र्स के लिए है?"], ["Registration Requirements", "क्या Registration के लिए Mobile Number या Identity Verification जरूरी है?"], ["Deposit Requirements", "क्या बोनस पाने के लिए पैसे Deposit करने की शर्त है?"], ["Bonus Restrictions", "क्या बोनस Promotional Credit है या इसे Cash के रूप में Withdraw किया जा सकता है?"], ["Expiration Date", "ऑफर की समाप्ति की तारीख क्या है?"], ["Withdrawal Conditions", "Wagering Conditions, Minimum Balance Requirements और अन्य प्रतिबंधों की जांच करें।"]])}
<p>Welcome Bonus का दावा होने का मतलब यह नहीं है कि आप पूरी राशि Cash के रूप में Withdraw कर सकते हैं। कोई भी Financial Decision लेने से पहले ऑफर की सभी शर्तें ध्यान से पढ़ें।</p>
<h2>Top Rummy APK की उपलब्धता कैसे जांचें?</h2>
<p>ऐप Install करने से पहले निम्नलिखित सावधानियां बरतें:</p>
${li(["ऐप को किसी विश्वसनीय App Store या Verified Developer की वेबसाइट पर खोजें।", "Developer का नाम और Contact Details Verify करें।", "Privacy Policy और Terms of Use पढ़ें।", "उपलब्ध Security Information और यूज़र्स के Feedback की जांच करें।", "पता करें कि यह सेवा आपके क्षेत्र में कानूनी रूप से उपलब्ध है या नहीं।", "ऐसी वेबसाइटों से सावधान रहें, जो संदिग्ध Redirects, नकली Download Buttons या Guaranteed Profits के दावे करती हैं।"], "ol")}
<p>अगर आप ऐप की Authenticity की पुष्टि नहीं कर सकते, तो उसे Install न करें और अपनी Personal Details साझा न करें।</p>
<h2>Android पर Top Rummy APK कैसे Install करें?</h2>
<p>अगर आपको Top Rummy की कोई Verified APK File मिलती है और आप उसे Install करने का निर्णय लेते हैं, तो सावधानी से आगे बढ़ें।</p>
${steps([["Step 1: Download Source Verify करें", "APK को केवल विश्वसनीय Source से Download करें। किसी वेबसाइट पर File को Official बताने से यह साबित नहीं होता कि वह असली या सुरक्षित है।"], ["Step 2: APK File Scan करें", "Downloaded APK को किसी भरोसेमंद Mobile Security Application से Scan करें। Scan कुछ खतरों की पहचान कर सकता है, लेकिन सभी संभावित खतरों का पता चलने की गारंटी नहीं है।"], ["Step 3: Permissions की जांच करें", "ऐप द्वारा मांगी जाने वाली Permissions को ध्यान से देखें। अगर कोई Game बिना स्पष्ट कारण के Contacts, Messages, Accessibility Services या अन्य संवेदनशील जानकारी का Access मांगता है, तो सावधान रहें।"], ["Step 4: Android Security चालू रखें", "किसी अनजान ऐप को Install करने के लिए Android के जरूरी Security Features बंद न करें। अगर आप अस्थायी रूप से बाहरी Source से Installation की अनुमति देते हैं, तो Installation के बाद उस Permission को बंद कर दें।"], ["Step 5: Account सुरक्षित रखें", "हमेशा मजबूत Password का इस्तेमाल करें। बोनस दिलाने में मदद करने का दावा करने वाले किसी व्यक्ति के साथ अपना OTP, UPI PIN, Banking Password या अन्य गोपनीय जानकारी साझा न करें।"]])}
${GENERIC_ACCORDIONS("Top Rummy", "₹200 Welcome Bonus", "Top Rummy APK Download")}
${sysreq(37)}
</div>`;

const DIWA_GAME = `<div class="yr" lang="en">
<p><strong>Diwa Game</strong> is a name users may search for when looking for online gaming apps and welcome bonus offers. The keyword “Diwa Game Latest APK Download – Receive ₹200” targets users who want to learn about the app, understand its possible bonus offer, and check how to download it safely.</p>
<p>However, the official developer, download source, available games and ₹200 bonus offer have not been independently verified. Users should confirm these details before installing an application or sharing personal information.</p>
<p>This guide explains what to check before downloading Diwa Game and how to protect your device and account.</p>
<h2>What Is Diwa Game?</h2>
<p>Diwa Game is a platform name associated with searches for gaming apps and promotional offers. Its exact features and official status cannot be confirmed from the name alone.</p>
<p>Before using an app with this name, check the developer’s identity, official website, contact information, privacy policy and terms of service. These details can help you understand who operates the platform and how your information may be used. Be careful with websites that use similar names or logos. A website offering an APK is not necessarily operated by the original developer.</p>
<h2>How to Check the Latest Diwa Game APK</h2>
<p>Before downloading an APK file, verify its source and review the app’s details.</p>
<h3>1. Verify the Website</h3>
<p>Look for a reliable source that clearly identifies the developer. Check the website address carefully and avoid unfamiliar pages with misleading download buttons or repeated pop-ups.</p>
<h3>2. Check Developer Information</h3>
<p>A trustworthy service should provide clear information about its operator, privacy practices and support channels. If these details are missing, treat the app cautiously.</p>
<h3>3. Review App Permissions</h3>
<p>Check the permissions requested during installation. Be cautious if a gaming app requests access to messages, contacts, accessibility services or other sensitive features without a clear reason.</p>
<h3>4. Check for Updates</h3>
<p>Use a verified source to check the app version and update information. Avoid modified APK files that claim to provide unlimited bonuses, special rewards or guaranteed withdrawals.</p>
<details>
<summary>${ICON_GRID}Key Features &amp; Benefits</summary>
<div class="acc-body">
<h3>Diwa Game ₹200 Bonus Offer</h3>
<p>The title mentions a ₹200 bonus, but this offer has not been independently verified. Check the platform’s official terms before assuming that the bonus is available. Promotional offers may include conditions such as:</p>
${li(["Registration with a new account", "Mobile number or identity verification", "A minimum deposit", "Wagering or play-through requirements", "A limited claim period", "Restrictions on withdrawals or bonus use"])}
<p>A bonus displayed in an app may be promotional credit rather than cash that can be withdrawn. Read all conditions carefully before accepting an offer.</p>
<p><strong>Important:</strong> Do not deposit money just to claim an advertised ₹200 bonus.</p>
<h3>Is the Diwa Game ₹200 Bonus Genuine?</h3>
<p>The ₹200 bonus claim cannot be confirmed without reliable information from the platform’s verified operator. Before accepting the offer, check:</p>
${li(["Whether the promotion is currently active", "Who is eligible to claim it", "Whether registration or a deposit is required", "Whether the bonus can be withdrawn", "Whether wagering conditions apply", "When the promotion expires"])}
<p>Do not trust claims of guaranteed earnings or instant withdrawals without clear, verifiable terms. Promotional advertisements are not proof that an offer is genuine.</p>
</div>
</details>
<details>
<summary>${ICON_SHIELD}Safety &amp; Security</summary>
<div class="acc-body">
<h3>How to Download Diwa Game Safely</h3>
<p>An official download link for Diwa Game has not been confirmed here. Do not install an APK from an unverified website simply because it claims to offer the latest version. Follow these safety steps:</p>
${li(["Find and verify the developer’s official website or app-store listing.", "Read the privacy policy and terms of service.", "Check the app’s permissions before installing it.", "Keep your Android device and security software updated.", "Avoid APK files shared through unknown social media accounts or messaging groups.", "Never share your OTP, banking PIN or account password with anyone claiming to provide support."], "ol")}
<p>If you cannot confirm the app’s authenticity, avoid installing it.</p>
<h3>Important Safety Tips</h3>
<p>Keep these points in mind before using any unfamiliar gaming application.</p>
<h3>Protect Your Personal Information</h3>
<p>Provide only the information necessary for a legitimate service. Avoid uploading sensitive documents unless you have verified the operator and understand how the information will be handled.</p>
<h3>Avoid Unnecessary Payments</h3>
<p>Do not pay a separate fee to unlock a bonus or release supposed winnings without verifying the terms. Be cautious of requests for additional payments through personal accounts.</p>
<h3>Understand Financial Risks</h3>
<p>If a platform involves real-money gaming, you may lose money. Set a strict limit, never borrow money to participate, and avoid using funds needed for essential expenses.</p>
<h3>Check Local Laws</h3>
<p>Online gaming laws and restrictions vary across India. Check the rules applicable to your state and the type of service before participating.</p>
<h3>Follow Age Restrictions</h3>
<p>Do not use real-money gaming services if you are below the applicable legal age.</p>
</div>
</details>
<details>
<summary>${ICON_MEDAL}Why Choose Diwa Game</summary>
<div class="acc-body">
<h3>Final Words</h3>
<p>“Diwa Game Latest APK Download – Receive ₹200” is a search term for users looking for information about a gaming app and a possible promotional offer. Before downloading the APK, verify the app’s source and developer, review the bonus conditions, and check the applicable laws.</p>
<p>The ₹200 bonus should not be treated as guaranteed until confirmed through reliable information. Protect your personal data, avoid unverified downloads, and never risk money you cannot afford to lose.</p>
</div>
</details>
${sysreq("30.5")}
</div>`;

export const CONTENT_I = { "789-jackpots": JACKPOTS_789, "top-rummy": TOP_RUMMY, "diwa-game-2": DIWA_GAME };

const j789 = GENERIC_FAQ("789 Jackpots Yono", "789 Jackpots Yono APK", "₹50 Free Coins");
j789[1][1] = j789[1][1].replace("₹50 Free Coins Promo Page पर दिख सकता है", "₹50 Free Coins Promo Page पर दिख सकते हैं");
j789[2] = ["789 Jackpots Yono APK का Latest Version कैसे Download करें?", "789 Jackpots Yono का Latest Version Trusted App Store या Developer की Verified Website से Download करें। Website पर “Latest Version” लिखे होने मात्र से भरोसा न करें, बल्कि Version Number, Release Date और Publisher Details Verify करें।"];

export const FAQ_I = {
  "789-jackpots": j789,
  "top-rummy": GENERIC_FAQ("Top Rummy", "Top Rummy APK", "₹200 Welcome Bonus"),
  "diwa-game-2": [
    ["What is Diwa Game?", "Diwa Game is a name users may encounter while searching for online gaming applications. Its official developer and exact features have not been verified here."],
    ["Is the Diwa Game ₹200 bonus available?", "The ₹200 offer has not been independently verified. Check reliable information from the platform’s verified operator for eligibility and current terms."],
    ["How can I download the latest Diwa Game APK?", "First, verify the developer and official download source. Avoid third-party APK files if their authenticity and security cannot be established."],
    ["Can I withdraw the ₹200 bonus?", "Withdrawal depends on the actual promotion’s terms. The bonus may have restrictions, wagering requirements or other conditions. Do not assume that it is withdrawable cash."],
    ["Is Diwa Game safe for Android users?", "Its safety cannot be confirmed from the name alone. Verify the developer, app permissions, privacy policy, download source and applicable legal requirements before installing it."],
  ],
};
