import { ICON_GRID, ICON_SHIELD, ICON_MEDAL } from "./icons";
import { GENERIC_ACCORDIONS, GENERIC_FAQ, sysreq } from "./pageContentF";
import { opening } from "./pageContentG";

// User-supplied articles (Jaiho 777, Yes Spin, Good Slots, Slots Winner). FAQs live in FAQ_H (native red FAQ box).

const steps = (list) => list.map(([t, ...ps]) => `<p><strong>${t}</strong></p>\n${ps.map((p) => `<p>${p}</p>`).join("\n")}`).join("\n");
const ul = (items) => `<ul>\n${items.map(([b, t]) => `<li><strong>${b}:</strong> ${t}</li>`).join("\n")}\n</ul>`;
const ol = (items) => `<ol>\n${items.map((t) => `<li>${t}</li>`).join("\n")}\n</ol>`;

const JAIHO_777 = `<div class="yr" lang="hi">
${opening("Jaiho 777", "Jaiho 777 APK Download करें और ₹182 Welcome Bonus की जानकारी जानें", "₹182 Welcome Bonus")}
${ul([
  ["New User Eligibility", "पता करें कि ऑफर केवल नए यूज़र्स के लिए है या नहीं।"],
  ["Account Verification", "जांचें कि Mobile Number या Identity Verification जरूरी है या नहीं।"],
  ["Deposit Requirements", "पता करें कि पात्र बनने के लिए पैसे Deposit करना आवश्यक है या नहीं।"],
  ["Bonus Usage", "जांचें कि बोनस Promotional Credit है या Cash के रूप में Withdraw किया जा सकता है।"],
  ["Wagering Requirements", "अगर कोई Play-Through या Wagering Condition लागू है, तो उसे ध्यान से पढ़ें।"],
  ["Expiry Date", "ऑफर की वैधता और समाप्ति की तारीख जांचें।"],
  ["Withdrawal Restrictions", "Minimum Withdrawal Amount और अन्य शर्तों की जानकारी प्राप्त करें।"],
])}
<p>किसी ऑफर पर बोनस की राशि दिखाई देने का मतलब यह नहीं है कि आप उसे तुरंत Cash के रूप में Withdraw कर सकते हैं। कोई भी Financial Decision लेने से पहले सभी Terms and Conditions ध्यान से पढ़ें।</p>
<h2>असली Jaiho 777 Download Source कैसे खोजें?</h2>
<p>Android Application Install करते समय विश्वसनीय Download Source की पहचान करना जरूरी है। Download करने से पहले निम्नलिखित सावधानियां बरतें:</p>
${ol(["किसी Verified Developer की वेबसाइट या विश्वसनीय App Store पर ऐप खोजें।", "सुनिश्चित करें कि Developer की पहचान सही है।", "Privacy Policy और Terms of Service पढ़ें।", "जांचें कि ऐप का Version अपडेटेड है और आपके Android Version को Support करता है।", "Installation File से जुड़ी विश्वसनीय Security Information की जांच करें।", "संदिग्ध Download Buttons और अनजान वेबसाइटों पर Redirect करने वाले Links से बचें।"])}
<p>यहां किसी आधिकारिक Download Source की पुष्टि नहीं की गई है। केवल किसी APK Website पर “Official” लिखा होने से यह साबित नहीं होता कि File असली है।</p>
<h2>Android पर Jaiho 777 APK कैसे Install करें?</h2>
<p>APK Install करने से पहले उसके Source की पुष्टि करें। Installation तभी करें, जब आपको File की Authenticity पर भरोसा हो।</p>
${steps([
  ["Step 1: File और Source Verify करें", "APK के Source और Publisher की पहचान जांचें। सुनिश्चित करें कि File किसी विश्वसनीय स्रोत से प्राप्त हुई है।"],
  ["Step 2: Security Scan करें", "APK File को किसी भरोसेमंद Mobile Security Application से Scan करें। ध्यान रखें कि Security Scan कुछ खतरों का पता लगा सकता है, लेकिन इससे पूरी सुरक्षा की गारंटी नहीं मिलती।"],
  ["Step 3: Permissions की जांच करें", "ऐप द्वारा मांगी जाने वाली Permissions को ध्यान से पढ़ें। अगर ऐप Contacts, Messages, Accessibility Services या अन्य संवेदनशील जानकारी का Access मांगता है और इसका कोई स्पष्ट कारण नहीं है, तो सावधान रहें।"],
  ["Step 4: Security Settings में अनावश्यक बदलाव न करें", "किसी अनजान ऐप को Install करने के लिए Android के Security Features बंद न करें। अगर आप अस्थायी रूप से बाहरी Source से Installation की अनुमति देते हैं, तो बाद में उस Permission को बंद कर दें।"],
  ["Step 5: Account सुरक्षित रखें", "हमेशा मजबूत Password का इस्तेमाल करें। Registration या Bonus Activation में मदद करने का दावा करने वाले किसी व्यक्ति के साथ अपना OTP, UPI PIN, Banking Password या अन्य गोपनीय जानकारी साझा न करें।"],
])}
${GENERIC_ACCORDIONS("Jaiho 777", "₹182 Welcome Bonus", "Jaiho 777 APK Download")}
${sysreq(48)}
</div>`;

const BONUS_LIST_A = (amt) => ul([
  ["Eligibility", "पता करें कि Promotion नए Users या केवल कुछ विशेष Accounts के लिए है या नहीं।"],
  ["Registration Requirements", "चेक करें कि Mobile Verification या अन्य जानकारी देना जरूरी है या नहीं।"],
  ["Deposit Requirement", "पता करें कि Bonus पाने के लिए Deposit करना आवश्यक है या नहीं।"],
  ["Bonus Type", "Verify करें कि Bonus Cash, Promotional Credit या किसी अन्य Reward के रूप में दिया जाता है।"],
  ["Withdrawal Rules", "Promotional Funds को Withdraw करने की शर्तें और Minimum Withdrawal Amount चेक करें।"],
  ["Expiry Date", "Promotion की अंतिम तारीख और उसकी वैधता की पुष्टि करें।"],
]) + `\n<p>${amt} Bonus का मतलब यह नहीं है कि आप तुरंत ${amt} Withdraw कर सकते हैं। अपनी Personal Information साझा करने या Payment करने से पहले सभी Terms &amp; Conditions ध्यान से पढ़ें।</p>`;

const YES_SPIN = `<div class="yr" lang="hi">
${opening("Yes Spin", "Yes Spin Official APK Download – ₹100 Welcome Bonus प्राप्त करें", "₹100 Welcome Bonus")}
${BONUS_LIST_A("₹100")}
<h2>Android पर Yes Spin APK Download कैसे करें?</h2>
<p>अगर आप Yes Spin नाम का Android Gaming App इस्तेमाल करना चाहते हैं, तो Install करने से पहले नीचे दिए गए Safety Steps का पालन करें।</p>
${steps([
  ["Step 1: Source Verify करें", "किसी Verifiable Developer Website या Official App Store Listing को खोजें। Download करने से पहले Application का नाम और Developer Information Confirm करें।"],
  ["Step 2: App Details चेक करें", "App Description, Privacy Policy, Contact Details और मांगी गई Permissions को Review करें। अगर कोई Application ऐसी Sensitive Information का Access मांगता है जो उसके Stated Purpose के लिए जरूरी नहीं लगती, तो सावधान रहें।"],
  ["Step 3: APK File Verify करें", "APK Files तभी Download करें जब उनका Source Trusted हो। Unlocked, Premium या Guaranteed Bonuses देने वाली Modified Applications से बचें।", "Security Scans Potential Threats की पहचान करने में मदद कर सकते हैं, लेकिन वे यह Guarantee नहीं दे सकते कि कोई App Safe है।"],
  ["Step 4: Android Security Warnings Review करें", "Play Store के बाहर से Applications Install करने पर Android Warnings दिखा सकता है। सिर्फ Promotional Offer पाने के लिए Security Warnings को Bypass न करें। अगर Developer या Download Source Verify नहीं हो पा रहा है, तो File Install करने से बचें।"],
  ["Step 5: Terms पढ़ें", "Register करने से पहले Privacy Policy, Account Rules, Promotional Conditions और Payment Information को Review करें। अगर App में Real-Money Gaming शामिल है, तो Financial Risks और Withdrawal Restrictions को समझें।"],
])}
${GENERIC_ACCORDIONS("Yes Spin", "₹100 Welcome Bonus", "Yes Spin Official APK Download")}
${sysreq(31)}
</div>`;

const GOOD_SLOTS = `<div class="yr" lang="hi">
${opening("Good Slots", "Good Slots APK Download – ₹550 Welcome Bonus प्राप्त करें", "₹550 Welcome Bonus")}
${ul([
  ["Eligibility", "पता करें कि Offer नए Users या केवल कुछ विशेष Accounts के लिए उपलब्ध है या नहीं।"],
  ["Registration Requirements", "Verify करें कि Mobile Verification या अन्य जानकारी देना जरूरी है या नहीं।"],
  ["Deposit Conditions", "चेक करें कि Offer के लिए Eligible होने हेतु Deposit करना जरूरी है या नहीं।"],
  ["Bonus Type", "पता करें कि बताई गई राशि Cash, Promotional Credit या किसी अन्य Reward के रूप में है।"],
  ["Withdrawal Restrictions", "Minimum Withdrawal Amount और Promotional Funds से जुड़ी सभी Conditions पढ़ें।"],
  ["Expiry Date", "Confirm करें कि Promotion कब शुरू और कब समाप्त होता है।"],
])}
<p>₹550 Bonus का Advertisement इस बात की गारंटी नहीं देता कि Users को ₹550 Withdrawable Cash मिलेगा। अपनी Personal Information साझा करने या Payment करने से पहले पूरी Terms &amp; Conditions पढ़ें।</p>
<h2>Android पर Good Slots APK Download कैसे करें?</h2>
<p>अगर आप Good Slots नाम वाली Android Application इस्तेमाल करने के बारे में सोच रहे हैं, तो Install करने से पहले इन सावधानियों का पालन करें।</p>
${steps([
  ["Step 1: Developer Verify करें", "Developer की ऐसी Official Website या Official App Store Listing खोजें, जिसकी पुष्टि की जा सके। Developer का नाम और Contact Information चेक करें। ऐसी Pages से बचें, जो किसी दूसरी Application की Branding की नकल करती हैं या Rewards के बारे में बिना प्रमाण के दावे करती हैं।"],
  ["Step 2: Application Details चेक करें", "App Description, Privacy Policy, Supported Android Version और मांगी गई Permissions को ध्यान से पढ़ें। अगर Application ऐसी Sensitive Information का Access मांगती है, जिसकी उसके बताए गए काम के लिए जरूरत नहीं दिखती, तो सावधान रहें।"],
  ["Step 3: APK Source Verify करें", "APK तभी Download करें, जब आप यह सुनिश्चित कर सकें कि उसका Source भरोसेमंद है। ऐसे Modified Versions से बचें, जिन्हें Unlocked, Premium या Guaranteed Bonus देने वाला बताया जाता है।", "Security Scans हानिकारक Files का पता लगाने में मदद कर सकते हैं, लेकिन वे इस बात की गारंटी नहीं देते कि कोई Application पूरी तरह सुरक्षित है।"],
  ["Step 4: Security Warnings पर ध्यान दें", "Play Store के बाहर से Application Download करने पर Android Security Warnings दिखा सकता है। किसी Promotion का लाभ लेने के लिए इन Warnings को नजरअंदाज न करें। अगर Developer या File Source Verify नहीं हो रहा है, तो Application Install करने से बचें।"],
  ["Step 5: Registration से पहले Terms पढ़ें", "Account बनाने से पहले Privacy Policy, Account Rules, Payment Information और Promotional Conditions को ध्यान से पढ़ें। अगर Platform पर Real-Money Gaming उपलब्ध है, तो आगे बढ़ने से पहले उससे जुड़े Financial Risks को समझें।"],
])}
${GENERIC_ACCORDIONS("Good Slots", "₹550 Welcome Bonus", "Good Slots APK Download")}
${sysreq(40)}
</div>`;

const li = (items) => `<ul>\n${items.map((t) => `<li>${t}</li>`).join("\n")}\n</ul>`;

const SLOTS_WINNER = `<div class="yr" lang="en">
<p><strong>Slots Winner APK Official Download: Complete Guide to the ₹199 Signup Bonus</strong> is a search term used by Android users Slots Winner App, to find information about its features, download and installation method, registration process, and promotional offers. Some users also check details about the <strong>₹199 Signup Bonus</strong> offer.</p>
<p>Before downloading any APK, it is important to understand what the application does and where the APK file comes from. Play Store from websites other than the Play Store APK Files Repacked may be repacked or bundled with additional software. Therefore, Official App Store always be cautious before installing apps from outside the official app store.</p>
<p>This guide explains Slots Winner APK what Slots Winner APK is, how to install an APK file on an Android device, the registration process, bonus details, safety tips, and what to consider before using any online gaming app.</p>
<h2>Slots Winner APK What is Slots Winner APK?</h2>
<p>Slots Winner APK, Slots Winner is the Android application file for Slots Winner. APK stands for <strong>Android Package Kit</strong> and it is the file format Android uses to install applications. Available versions, features, and installation methods may change over time.</p>
<p>Before installing any APK, verify the Application Name, Developer Information, Version, File Source, and Permissions. Do not download modified versions just to get extra features or rewards. It is generally better to rely on information from an official source rather than an unknown APK page.</p>
<h2>Slots Winner APK Download: What Should You Check First?</h2>
<p>“Slots Winner APK Download” is a promotional search term used by some websites. Before downloading anything, check the following information:</p>
${ul([["Official Source", "If the app does not have an official app store listing, check whether the developer has confirmed an official website."], ["Developer Identity", "Verify the publisher’s name and contact details."], ["Latest Version", "Compare the version number with reliable release information."], ["Android Compatibility", "Check whether the app is compatible with your Android operating system version."], ["Application Permissions", "Review the permissions requested by the app and whether they are necessary."], ["Privacy Policy", "Understand how the app collects and uses your personal information."], ["File Security", "Scan the APK file with a trusted security program before installing it."]])}
<p>A third-party website labeling a file as “Official” or “Latest” does not prove that it is genuine, safe, or up to date.</p>
<h2>Is the Instant ₹199 Signup Bonus Genuine?</h2>
<p>“₹199 Instant Signup Bonus” is a promotional offer advertised alongside some Slots Winner download searches. This offer is not guaranteed and may change over time. Check these conditions before relying on the promotion:</p>
${ul([["Eligibility", "Is it only for new users, and is it available in your region?"], ["Bonus Amount", "Is ₹199 a fixed amount or the maximum advertised bonus?"], ["Registration Requirements", "Is phone verification or other information required?"], ["Deposit Requirements", "Is a payment or purchase required to receive the bonus?"], ["Withdrawal Rules", "Is the reward actual cash or promotional credit with usage restrictions?"], ["Expiry Date", "Does the offer have an expiry date?"]])}
<p>Do not treat a balance shown in a promotion as cash. Do not pay an unknown person to claim a bonus, and never share your OTP, UPI PIN, Banking Password or any other sensitive information.</p>
<h2>Slots Winner APK: How to Install Slots Winner APK Safely?</h2>
<p>Installing APKs from unknown websites can create security risks. Follow these precautions when checking an Android application.</p>
${steps([["Step 1: Confirm the download source", "Prefer an official app store listing or the developer’s verified website. Avoid suspicious ads, unsolicited download links, and websites that imitate well-known brands."], ["Step 2: Review application details", "Check the developer name, package identifier, version number, and privacy policy. Make sure all details belong to the application you intend to install."], ["Step 3: Scan the APK file", "Scan the APK with a trusted mobile security app or file-scanning service. A clean scan may reduce some risks, but it does not guarantee complete safety."], ["Step 4: Review permissions", "If a gaming application requests access to SMS Messages, Contacts, Accessibility Services or Device Administration without a clear reason, be cautious."], ["Step 5: Protect your account and device", "Use a secure, personal device for online activities. Never give anyone your Password, OTP, UPI PIN or Banking Details even if they claim to help with installation support or bonus activation. If the download source or requested permissions seem suspicious, stop the installation."]])}
<details>
<summary>${ICON_GRID}Key Features &amp; Benefits</summary>
<div class="acc-body">
<h3>Slots Winner App Features</h3>
<p>Features may vary depending on the app version and location. An online gaming application may include:</p>
${li(["User Registration", "Account Login", "Game Sections", "User Profile", "Wallet Information", "Transaction History", "Notifications", "Promotional Offers", "Customer Support", "Account Settings"])}
<p>Not every version includes every feature, and third-party sites may publish outdated information. Do not rely on any feature or promotion without checking it at the time of use or through official information.</p>
<h3>Slots Winner Registration</h3>
<p>Registration may be required for account-based features. Depending on the platform, you may be asked for a mobile number or other account details. A privacy policy should be clearly available before you share personal data. If identity verification is required, use accurate details, and do not create multiple accounts to claim promotional offers unless the platform clearly permits it. Keep your registration data secure and never share verification codes.</p>
<h3>Slots Winner Login</h3>
<p>After creating an account, you may need to sign in using your registered details. Keep your login details private. Never share:</p>
${li(["Password", "OTP", "PIN", "Verification Code", "Payment Information"])}
<p>Be careful with messages asking for your OTP or password. If an email or text looks suspicious, contact the platform through its known support channels, and avoid login links from unknown social media accounts or random messages.</p>
<h3>Slots Winner ₹199 Signup Bonus</h3>
<p>“Slots Winner ₹199 Signup Bonus” appears in searches and promotional pages. Welcome bonuses may change, may only be available for a limited time, and may be restricted to certain users. Never consider a bonus as cash or reliable income. Review the current terms before accepting any signup offer. Important details may include:</p>
${li(["Eligibility Requirements", "Registration Conditions", "Minimum Deposit", "Gameplay Conditions", "Withdrawal Rules", "Expiration Date", "Location Restrictions", "Account Restrictions"])}
<p>Do not assume a bonus is available unless the current official terms or your confirmation show that it is. A promotional amount also does not mean that the same amount can be withdrawn as cash, because conditions may apply.</p>
<h3>Slots Winner Games</h3>
<p>Games on an online gaming platform may vary depending on the app version and location. Learn all rules and conditions before playing any game. Where money is involved, you can lose it, and there is no technique that wins every game. Online gaming is not a stable source of income, so new users should understand the rules before playing with money they cannot afford to lose.</p>
<h3>Slots Winner Wallet and Payment</h3>
<p>For apps that include wallet or payment services, understand the terms before depositing money. Check:</p>
${li(["Minimum Deposit Amount", "Available Payment Methods", "Withdrawal Requirements", "Processing Time", "Verification Requirements", "Possible Fees", "Account Restrictions"])}
<p>Always make payments through official, verified platform channels. Do not transfer money to an unknown personal account just because someone claims to work for the platform. If you have a financial problem, use official support instead of following instructions from a stranger.</p>
<h3>Slots Winner Withdrawal</h3>
<p>Check the withdrawal conditions first. Some platforms require identity verification before withdrawals, and minimum withdrawal amounts or other conditions may apply. Be cautious of sites that promise guaranteed or instant withdrawals without showing their actual terms. If you experience a withdrawal issue, use the platform’s support system, and never share your password or OTP to resolve it.</p>
<h3>Slots Winner Customer Support</h3>
<p>Customer support is important for apps that involve accounts or payments. Check whether the platform provides an official support channel before using it. This may include:</p>
${li(["In-app Support", "Help Center", "Official Website", "Email Support", "Support Tickets"])}
<p>Do not trust random phone numbers, Telegram accounts, or social media profiles listed on websites. Use a verified support method for account issues.</p>
</div>
</details>
<details>
<summary>${ICON_SHIELD}Safety &amp; Security</summary>
<div class="acc-body">
<h3>Is Slots Winner APK Safe?</h3>
<p>Whether an APK is safe depends on where it comes from and how the application handles user information. An APK from an unknown website may be outdated, tampered with, or bundled with malware. Before installing Slots Winner APK, make sure your device has a suitable antivirus tool and review the permissions requested by the app. If the app requests permissions that do not appear relevant to its purpose, examine them carefully before granting access.</p>
<h3>Slots Winner APK Safety Tips</h3>
${li(["Download from a trusted source.", "Avoid modified APK files.", "Keep Android updated.", "Check application permissions.", "Use reputable mobile security software.", "Never share OTPs.", "Never share your password.", "Avoid unknown payment links.", "Read the platform’s terms.", "Uninstall any suspicious app from your phone."])}
<p>Following these simple steps can help reduce basic risks associated with third-party Android applications.</p>
<h3>Privacy and Account Security</h3>
${li(["Use a strong, unique password and avoid reusing passwords across important accounts.", "Never share your OTP, password, or account verification code.", "If available, enable two-factor authentication.", "Do not log in through suspicious links sent by email, SMS, or social media.", "If you think your account data has been leaked, change your credentials and contact official support."])}
<h3>Real-Money Gaming</h3>
<p>Some gaming applications may offer real-money features. Users should check the laws and regulations that apply in their region. Age restrictions may also apply.</p>
${li(["Do not use money needed for rent, food, education, bills, or other essential expenses.", "Set a personal spending limit before starting, and stop when you reach it.", "Do not spend more in an attempt to recover previous losses.", "Game results are never guaranteed, and promotional bonuses are not guaranteed profit."])}
<h3>Responsible Gaming Tips</h3>
<p>Keep your spending under control and plan in advance. Avoid chasing losses, because spending more does not guarantee recovery. If gaming begins to affect your daily life, work, studies, relationships, or finances, stop and take a break. Treat promotional bonuses as conditional offers, never as a guaranteed source of income.</p>
</div>
</details>
<details>
<summary>${ICON_MEDAL}Why Choose Slots Winner</summary>
<div class="acc-body">
<h3>Slots Winner APK for Android</h3>
<p>Slots Winner APK is designed for Android devices, but compatibility may vary depending on your Android version and app build. APK installation may fail for the following reasons:</p>
${li(["Unsupported Android Version", "Damaged APK File", "Incompatible Application Build", "Insufficient Storage", "Security Restrictions", "Incorrect Package"])}
<p><strong>Important:</strong> If the APK does not install, do not download another version from random websites. Check the application source and compatibility first.</p>
<h3>What to Check Before Downloading</h3>
${li(["Is the source trustworthy?", "Is the APK version current?", "Is the developer’s information easy to find?", "Which permissions does it request?", "Are privacy terms available?", "Are the game rules clear?", "Are promotional conditions explained?", "Are there clear rules for payments and withdrawals?"])}
<p>Be cautious of websites that claim “Money Back”, “Guaranteed Wins”, “100% Winning” or “Quick Earnings”. No online gaming result can be guaranteed.</p>
<h3>Final Thoughts</h3>
<p>Android users search for Slots Winner APK Download to learn about the app, installation, registration, games, and offers. Never install modified APK files, and always check the source. Review permissions, keep your device updated, and protect your account passwords.</p>
<p>₹199 Signup Bonus may look attractive, but always refer to the latest official terms. Promotional offers may include eligibility criteria, time limits, deposit requirements, or withdrawal limits, so never treat them as guaranteed income.</p>
<p>If real-money gaming is involved, understand the rules in your region and the risks. Never gamble with money you cannot afford to lose. Trusted source choose karein, apni privacy protect karein, aur gaming ko hamesha responsibly use karein.</p>
</div>
</details>
${sysreq(53)}
</div>`;

export const CONTENT_H = { "jaiho-777-apk": JAIHO_777, "yes-spin": YES_SPIN, "good-slots-app": GOOD_SLOTS, "slots-winner": SLOTS_WINNER };

export const FAQ_H = {
  "jaiho-777-apk": GENERIC_FAQ("Jaiho 777", "Jaiho 777 APK", "₹182 Welcome Bonus"),
  "yes-spin": GENERIC_FAQ("Yes Spin", "Yes Spin APK", "₹100 Welcome Bonus"),
  "good-slots-app": GENERIC_FAQ("Good Slots", "Good Slots APK", "₹550 Welcome Bonus"),
  "slots-winner": [
    ["What is Slots Winner APK?", "Slots Winner APK is the Android application package for the Slots Winner platform. Users should check the source of any downloaded APK and avoid installing files randomly."],
    ["How can I claim the Slots Winner ₹199 Signup Bonus?", "The ₹199 signup bonus may appear on a promotional page, but bonuses vary according to current availability. The offer may not be available, or it may be withdrawable only under the official terms in effect at that time. Check before relying on it."],
    ["What are the steps to install Slots Winner APK?", "Install the APK on a compatible Android device only from trusted sources, review the installation details, and follow the on-screen steps. The exact steps may vary by Android version."],
    ["Is Slots Winner APK Safe?", "Safety depends on where you download the APK and how the application handles user information. Avoid unknown or modified APK files, review permissions, and use trusted security software."],
    ["Does Slots Winner involve real money?", "Real-money features on online gaming platforms depend on the service offered and the user’s location. Check the platform’s latest rules and the local regulations that apply in your region before participating."],
  ],
};
