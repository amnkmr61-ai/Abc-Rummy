import { GENERIC_ACCORDIONS, GENERIC_FAQ, sysreq } from "./pageContentF";
import { opening } from "./pageContentG";

// User-supplied articles (Jaiho Win, Spin Lucky, MKM Bet). FAQs live in FAQ_K (native red FAQ box).

const steps = (list) => list.map(([t, p]) => `<p><strong>${t}</strong></p>\n<p>${p}</p>`).join("\n");
const ul = (items) => `<ul>\n${items.map(([b, t]) => `<li><strong>${b}:</strong> ${t}</li>`).join("\n")}\n</ul>`;
const li = (items, tag = "ul") => `<${tag}>\n${items.map((t) => `<li>${t}</li>`).join("\n")}\n</${tag}>`;
const cut = (html, from) => html.replace(new RegExp(`<h2>${from}[\\s\\S]*$`), "");

const JAIHO_WIN = `<div class="yr" lang="hi">
${opening("Jaiho Win", "Jaiho Win APK Download से ₹200 का Welcome Bonus पाने का दावा", "₹200 Welcome Bonus")}
${ul([["New User Eligibility", "जांचें कि यह ऑफर केवल नए यूज़र्स के लिए है या नहीं।"], ["Registration", "पता करें कि Account बनाना या Identity Verification करना जरूरी है या नहीं।"], ["Deposit Requirements", "जांचें कि बोनस पाने के लिए पैसे Deposit करना आवश्यक है या नहीं।"], ["Bonus Restrictions", "पता करें कि बोनस Promotional Credit है या उसे Cash के रूप में Withdraw किया जा सकता है।"], ["Expiry Date", "ऑफर की वैधता और समाप्त होने की तारीख जांचें।"], ["Wagering Conditions", "Minimum Wagering Requirements और अन्य प्रतिबंधों को ध्यान से पढ़ें।"]])}
<p>Welcome Bonus मिलने का मतलब यह नहीं है कि पूरी राशि को सीधे Cash के रूप में Withdraw किया जा सकता है। ऑफर की सभी शर्तें पढ़ें और केवल Promotional Headline देखकर पैसे Deposit न करें।</p>
<h2>Jaiho Win APK Download करने से पहले क्या जांचें?</h2>
<p>APK Download करने से पहले निम्नलिखित सावधानियां बरतें:</p>
${li(["ऐप को किसी विश्वसनीय App Store या Verified Developer की आधिकारिक वेबसाइट पर खोजें।", "Developer का नाम और Contact Details सही होने की पुष्टि करें।", "Privacy Policy और Terms of Service पढ़ें।", "ऐप की Security Information और यूज़र्स के Feedback की जांच करें।", "ऐसा ऐप Install न करें, जो आपके क्षेत्र में कानूनी रूप से उपलब्ध नहीं है।", "ऐसी वेबसाइटों से सावधान रहें, जो संदिग्ध Redirects, गलत Download Buttons या Guaranteed Income के दावे करती हैं।"], "ol")}
<p>अगर आप Download Source या Developer की पुष्टि नहीं कर सकते, तो APK Download न करें और अपनी Personal Information साझा करने से बचें।</p>
<h2>Android पर Jaiho Win APK Install कैसे करें?</h2>
<p>अगर आपको Jaiho Win का Verified APK Version मिलता है और आप उसे Install करने का निर्णय लेते हैं, तो सावधानी से आगे बढ़ें।</p>
${steps([["Step 1: Download Source जांचें", "APK को केवल विश्वसनीय Source से Download करें। किसी वेबसाइट पर File उपलब्ध होने का मतलब यह नहीं है कि वह आधिकारिक या सुरक्षित है।"], ["Step 2: APK Scan करें", "APK File को किसी विश्वसनीय Mobile Security App से Scan करें। Scan कुछ संभावित खतरों की पहचान कर सकता है, लेकिन इससे ऐप के पूरी तरह सुरक्षित होने की गारंटी नहीं मिलती।"], ["Step 3: Permissions की जांच करें", "ऐप द्वारा मांगी जाने वाली Permissions को ध्यान से देखें। अगर ऐप बिना किसी उचित कारण के Contacts, Messages, Accessibility Services या अन्य संवेदनशील जानकारी का Access मांगता है, तो सावधान रहें।"], ["Step 4: Security Settings सुरक्षित रखें", "किसी अनजान ऐप को Install करने के लिए Android के Security Features बंद न करें। अगर आप अस्थायी रूप से बाहरी Source से ऐप Install करने की Permission देते हैं, तो Installation के बाद उसे फिर से बंद कर दें।"], ["Step 5: Account की सुरक्षा करें", "Account बनाते समय मजबूत Password का इस्तेमाल करें। अपना OTP, UPI PIN, Banking Password या अन्य गोपनीय जानकारी किसी ऐसे व्यक्ति को न दें, जो बोनस दिलाने में मदद करने का दावा करता हो।"]])}
${GENERIC_ACCORDIONS("Jaiho Win", "₹200 Welcome Bonus", "Jaiho Win APK Download")}
${sysreq(34)}
</div>`;

const SL_WALLET = `<h3>Spin Lucky Wallet और Payment</h3>
<p>जिन Apps में Wallet या Payment Services शामिल हैं, उनके लिए पैसे जमा करने से पहले Terms समझें। Check करें:</p>
${li(["Minimum Deposit Amount", "Wagering Requirements", "Withdrawal Processing Time", "लागू Fees और Charges", "Identity Verification Requirements", "Payment और Withdrawal Terms"])}
<p>हमेशा Official, Verified Platform Channels के माध्यम से भुगतान करें। किसी Unknown Personal Account में पैसे Transfer न करें, सिर्फ इसलिए कि कोई दावा करता है कि वह Platform के लिए काम करता है। अगर कोई Platform Balance Unlock करने के लिए अनजान रकम जमा करने को कहता है, अतिरिक्त Deposit मांगता है या Personal Account में पैसे ट्रांसफर करने के लिए कहता है, तो सावधान रहें — ये धोखाधड़ी के संभावित संकेत हो सकते हैं।</p>
`;

const SPIN_LUCKY = `<div class="yr" lang="hi">
${cut(opening("Spin Lucky", "Spin Lucky APK (Yono) Download (Latest Version) | ₹42 Free Bonus", "₹42 Free Bonus")
  .replace("<h2>Spin Lucky APK क्या है?</h2>", "<h2>Spin Lucky APK (Yono) क्या है?</h2>")
  .replace("उपलब्ध Versions, Features और Installation Method समय के साथ बदल सकते हैं।", "Yono शब्द का इस्तेमाल Mobile Gaming और Reward-Based Applications की खोज में भी किया जाता है।"), "Spin Lucky ₹42")}
<h2>Spin Lucky APK Latest Version कैसे डाउनलोड करें?</h2>
<p>“Spin Lucky Latest Version” एक Promotional Search Term है जिसे कुछ Websites के साथ प्रचारित किया जाता है। Spin Lucky APK का Latest Version खोजने के लिए सबसे पहले Download Source की जांच करें। किसी वेबसाइट पर Official या Updated Version लिखा होने से यह साबित नहीं होता कि फाइल वास्तविक या नवीनतम है। Application इंस्टॉल करने से पहले इन Steps को फॉलो करें:</p>
<ol>
<li><strong>Trusted Source खोजें:</strong> जांचें कि Developer की Verified Google Play Listing उपलब्ध है या वेबसाइट का संबंध सीधे Developer से है।</li>
<li><strong>Publisher की जांच करें:</strong> Developer का नाम, Contact Information और Privacy Policy पढ़ें।</li>
<li><strong>Version Information देखें:</strong> Version Number, Release Date, Update History और Android Compatibility की पुष्टि करें।</li>
<li><strong>App Permissions जांचें:</strong> बिना किसी स्पष्ट कारण के SMS, Contacts, Accessibility Services या Sensitive Device Functions की Permission मांगने वाले Apps से सावधान रहें।</li>
<li><strong>APK File Scan करें:</strong> किसी भरोसेमंद Mobile Security Software से फाइल को Scan करें।</li>
<li><strong>Modified APK से बचें:</strong> Unlocked, Premium या Guaranteed Winning का दावा करने वाली फाइलों में Unwanted Software हो सकता है।</li>
</ol>
<p>अगर Publisher या फाइल के वास्तविक स्रोत की पुष्टि नहीं हो पा रही है, तो ऐप इंस्टॉल न करें। Application का सफलतापूर्वक इंस्टॉल हो जाना उसकी सुरक्षा या प्रामाणिकता का प्रमाण नहीं है।</p>
<h2>Spin Lucky ₹42 Free Bonus कैसे चेक करें?</h2>
<p>“₹42 Free Bonus” एक Promotional Offer है जिसे कुछ Spin Lucky Download Searches के साथ प्रचारित किया जाता है। यह Offer Guaranteed नहीं है और समय के साथ बदल भी सकता है। Registration करने से पहले जांचें कि Offer वास्तव में उपलब्ध है या नहीं। इन Conditions को ध्यान से पढ़ें:</p>
${ul([["New User Eligibility", "पता करें कि Promotion केवल नए यूज़र्स के लिए है या नहीं।"], ["Registration Requirements", "जांचें कि Phone Number या अन्य Account Information की Verification जरूरी है या नहीं।"], ["Deposit Conditions", "पता करें कि Bonus पाने या इस्तेमाल करने के लिए पैसे जमा करना आवश्यक है या नहीं।"], ["Bonus Limitations", "जांचें कि Reward वास्तविक Cash है, Promotional Credit है या Virtual Points हैं।"], ["Offer Validity", "Bonus Claim करने या इस्तेमाल करने की अंतिम तारीख देखें।"], ["Withdrawal Conditions", "Minimum Withdrawal Amount, लागू Fees और Promotional Funds पर लगने वाले प्रतिबंध पढ़ें।"]])}
<p>विज्ञापन में Bonus दिखने का मतलब यह नहीं है कि रकम आपके Account में निश्चित रूप से जमा होगी। Offer उपलब्ध होने पर भी उसे इस्तेमाल करने या Withdraw करने के लिए कुछ शर्तें लागू हो सकती हैं। ऐसी वेबसाइटों से बचें जो Free Money देने के नाम पर पहले Deposit करने या Guaranteed Earnings का दावा करती हैं।</p>
<h2>Spin Lucky App के प्रमुख Features</h2>
<p>Spin Lucky के मौजूदा Features की स्वतंत्र रूप से पुष्टि नहीं हुई है। अगर आपको इसकी कोई App Listing मिलती है, तो उपलब्ध Documentation पढ़कर समझें कि Application वास्तव में कौन-सी सुविधाएं देता है।</p>
${ul([["Spin-Based Games", "उपलब्ध Games की जानकारी लें और उनके Rules को समझें।"], ["Reward Tracking", "पता करें कि ऐप Rewards, Promotional Credits और Prizes का रिकॉर्ड कैसे दिखाता है।"], ["Account Registration", "Account बनाने के लिए आवश्यक जानकारी और उसके इस्तेमाल की Conditions पढ़ें।"], ["Payment Options", "अगर ऐप Payment की सुविधा देने का दावा करता है, तो उपलब्ध Payment Methods और Transaction Conditions की पुष्टि करें।"], ["Customer Support", "Account या Payment से जुड़ी समस्याओं के लिए Customer Support और शिकायत दर्ज करने की प्रक्रिया जांचें।"], ["Privacy Policy", "समझें कि Operator आपकी Personal Information कैसे Collect, Store और Share करता है।"]])}
<p>केवल Promotional Screenshots या Unofficial APK Websites के दावों के आधार पर ऐप की सुविधाओं पर भरोसा न करें।</p>
<h2>क्या Spin Lucky APK सुरक्षित है?</h2>
<p>Spin Lucky APK की सुरक्षा उस विशेष Application, उसके Download Source और Developer द्वारा User Information को संभालने के तरीके पर निर्भर करती है। इसकी आधिकारिक स्थिति और सुरक्षा की स्वतंत्र रूप से पुष्टि नहीं हुई है। किसी अनजान APK को इंस्टॉल करने से पहले इन सावधानियों का पालन करें:</p>
${li(["केवल भरोसेमंद स्रोत से डाउनलोड करें।", "Developer की पहचान और Privacy Policy की जांच करें।", "App Permissions को ध्यान से पढ़ें।", "Android Operating System और Security Software को अपडेट रखें।", "अपना OTP, UPI PIN, Banking Password या Card PIN किसी के साथ साझा न करें।", "Rewards पाने के लिए अनपेक्षित Payment मांगने वाले Apps से बचें।", "Operator की पहचान और Data Protection Policy की पुष्टि किए बिना Identity Documents साझा न करें।"])}
<p>Security Scan कुछ ज्ञात खतरों का पता लगाने में मदद कर सकता है, लेकिन यह APK के पूरी तरह सुरक्षित होने की गारंटी नहीं देता।</p>
${GENERIC_ACCORDIONS("Spin Lucky", "₹42 Free Bonus", "Spin Lucky APK Download")
  .replace(/<h3>Spin Lucky Wallet और Payment<\/h3>[\s\S]*?(?=<h3>Spin Lucky Customer Support<\/h3>)/, SL_WALLET)}
${sysreq(33)}
</div>`;

const MKM_UPDATE = `<h3>MKM Bet Latest Version 2026</h3>
<p>“MKM Bet Latest Version 2026” Searches और Promo Pages पर दिखाई देता है। Application Updates बदल सकते हैं, केवल उस समय उपलब्ध हो सकते हैं, और कुछ Users तक सीमित हो सकते हैं। किसी भी Update को कभी Guaranteed Feature या Reliable Income न मानें। कोई भी Update Download करने से पहले मौजूदा Terms को Review करें। महत्वपूर्ण Details में ये शामिल हो सकते हैं:</p>
${li(["Verified Version Number", "Release Date और Update Notes", "Android Compatibility Requirements", "Security Updates और Bug Fixes", "क्या Update Trusted Publisher द्वारा जारी किया गया है", "नई Permissions या Data Collection Practices"])}
<p>जब तक मौजूदा Official Terms या आपकी Confirmation यह न दिखाए, Update उपलब्ध है ऐसा न मानें। केवल Website पर Latest Version लिखे होने के कारण किसी File को Install न करें।</p>
<h3>MKM Bet Games</h3>
<p>Online Betting Platform पर Games और Markets App Version और Location के आधार पर अलग हो सकते हैं। कोई भी Game खेलने या Bet लगाने से पहले सभी Rules और Conditions सीखें। जहां पैसा शामिल है, वहां आप उसे खो सकते हैं, और ऐसी कोई Technique नहीं है जो हर Bet जीते। Online Betting Stable Income नहीं है, इसलिए नए Users को उस पैसे से खेलने से पहले Rules समझने चाहिए जो वे खो न सकें।</p>
<h3>MKM Bet Deposit और Withdrawal</h3>
<p>जिन Apps में Deposit या Payment Services शामिल हैं, उनके लिए पैसे जमा करने से पहले Terms समझें। Check करें:</p>
${li(["Minimum Transaction Amount", "उपलब्ध Payment Options", "लागू Fees और Charges", "Payment Processing Time", "Promotional Balance पर लागू प्रतिबंध", "Withdrawal Requirements"])}
<p>हमेशा Official, Verified Platform Channels के माध्यम से भुगतान करें। किसी Unknown Personal Account में पैसे Transfer न करें, सिर्फ इसलिए कि कोई दावा करता है कि वह Platform के लिए काम करता है। अगर कोई Withdrawal जारी करने से पहले अचानक Fee मांगता है या Personal Bank Account में पैसे भेजने के लिए कहता है, तो सावधान रहें — ये धोखाधड़ी के संभावित संकेत हो सकते हैं।</p>
`;

const MKM_BET = `<div class="yr" lang="hi">
${cut(opening("MKM Bet", "MKM Bet APK Download 2026 (Latest Version) | Android App की पूरी जानकारी", "Latest Version 2026")
  .replace("किसी भी Online Gaming App", "किसी भी Online Betting App"), "MKM Bet Latest")}
<h2>MKM Bet APK Latest Version कैसे डाउनलोड करें?</h2>
<p>“MKM Bet APK Download 2026” एक Promotional Search Term है जिसे कुछ Websites के साथ प्रचारित किया जाता है। MKM Bet APK डाउनलोड करने से पहले यह सत्यापित करें कि Download Source भरोसेमंद है या नहीं। केवल Latest Version का दावा किए जाने के आधार पर किसी फाइल को डाउनलोड न करें। इन Steps को फॉलो करें:</p>
<ol>
<li><strong>Official Source खोजें:</strong> App Store पर Developer की Verified Listing या Developer से स्पष्ट रूप से जुड़ी वेबसाइट देखें।</li>
<li><strong>App Details जांचें:</strong> Application का नाम, Package Information और Contact Details की पुष्टि करें।</li>
<li><strong>Version Information देखें:</strong> Version Number, Release Date, Update History और Android Compatibility जांचें।</li>
<li><strong>App Permissions चेक करें:</strong> अगर ऐप बिना स्पष्ट कारण के SMS, Contacts, Accessibility Services या अन्य Sensitive Functions की Permission मांगता है, तो सावधान रहें।</li>
<li><strong>APK File Scan करें:</strong> किसी भरोसेमंद Mobile Security App से फाइल Scan करें, ताकि ज्ञात खतरों का पता लगाया जा सके।</li>
</ol>
<p>Unlocked, Premium या Guaranteed Winning का दावा करने वाली APK Files से बचें। ये Modified Files हो सकती हैं और इनमें हानिकारक Software मौजूद हो सकता है। अगर Download Source की पुष्टि नहीं हो पा रही है, तो Application इंस्टॉल न करें। किसी फाइल का डाउनलोड के लिए उपलब्ध होना उसकी सुरक्षा या प्रामाणिकता का प्रमाण नहीं है।</p>
<h2>Android पर MKM Bet कैसे इंस्टॉल करें?</h2>
<p>MKM Bet की Installation Process, Application और Download Source के अनुसार अलग हो सकती है। अगर आपको किसी भरोसेमंद स्रोत से वास्तविक Android Package मिलता है, तो Publisher के आधिकारिक निर्देशों का पालन करें। इंस्टॉलेशन से पहले इन बातों की जांच करें:</p>
${li(["सुनिश्चित करें कि ऐप आपके Android Version के साथ Compatible है।", "Publisher और APK File की जानकारी सही है या नहीं, यह जांचें।", "मांगी गई सभी Permissions को ध्यान से पढ़ें।", "अपने डिवाइस की Security Settings चालू रखें।", "अनजान फाइलों को इंस्टॉल करने के लिए Security Warnings को अनदेखा न करें।"])}
<p>Android में Untrusted App Sources से इंस्टॉल किए जाने वाले Applications पर सुरक्षा प्रतिबंध लागू हो सकते हैं। किसी अनजान वेबसाइट के कहने पर अपने फोन की Security Features बंद न करें। Application इंस्टॉल हो जाने के बाद Account Registration करने या Personal Details देने से पहले उसकी Privacy Policy और Terms and Conditions पढ़ें।</p>
<h2>MKM Bet App के Features</h2>
<p>MKM Bet के Features की स्वतंत्र रूप से पुष्टि नहीं हुई है। अगर आपको किसी वेबसाइट पर इसकी App Listing मिलती है, तो उपलब्ध Documentation के जरिए पता करें कि Application वास्तव में कौन-सी सुविधाएं देता है। इन महत्वपूर्ण पहलुओं की जांच करें:</p>
${ul([["Game Selection", "उपलब्ध Games के Description और Rules पढ़ें।"], ["Account Registration", "Account बनाने के लिए जरूरी जानकारी और Platform की Eligibility Conditions समझें।"], ["Account Security", "Secure Login और Account Recovery की सुविधाओं के बारे में जानकारी प्राप्त करें।"], ["Payment Information", "अगर ऐप Deposit या Withdrawal की सुविधा देने का दावा करता है, तो Terms, Fees, Limits और Processing Time की पुष्टि करें।"], ["Customer Support", "भरोसेमंद Contact Details और शिकायतों के समाधान की प्रक्रिया देखें।"], ["Privacy Policy", "पता करें कि Operator आपकी Personal Information तक कैसे पहुंचता है, उसे कितने समय तक रखता है और उसका इस्तेमाल कैसे करता है।"]])}
<p>किसी Third-Party Website पर बताए गए सभी Features वास्तविक Application में उपलब्ध हों, यह जरूरी नहीं है।</p>
<h2>क्या MKM Bet APK सुरक्षित है?</h2>
<p>MKM Bet APK की सुरक्षा उसके Download Source, Software और User Information को संभालने के तरीके पर निर्भर करती है। यहां MKM Bet की आधिकारिक स्थिति और सुरक्षा की पुष्टि नहीं हुई है। किसी नए Betting App का इस्तेमाल करने से पहले ये सावधानियां अपनाएं:</p>
${li(["केवल भरोसेमंद स्रोत से APK डाउनलोड करें।", "Developer की पहचान और Privacy Policy की पुष्टि करें।", "App Permissions देते समय सावधानी बरतें।", "भरोसेमंद Security Software का इस्तेमाल करें।", "Android और इंस्टॉल किए गए Apps को अपडेट रखें।", "अपना OTP, UPI PIN, Banking Password या Card PIN किसी के साथ साझा न करें।", "Account Unlock करने या Reward पाने के लिए असामान्य Payment मांगने वाले Applications से सावधान रहें।"])}
<p>Security Scan ज्ञात खतरों की पहचान करने में मदद कर सकता है, लेकिन यह किसी Application के पूरी तरह सुरक्षित होने की गारंटी नहीं देता।</p>
${GENERIC_ACCORDIONS("MKM Bet", "Latest Version 2026", "MKM Bet APK Download")
  .replace(/<h3>MKM Bet Latest Version 2026<\/h3>[\s\S]*?(?=<h3>MKM Bet Customer Support<\/h3>)/, MKM_UPDATE)
  .replace("Online Gaming Application में ये", "Online Betting Application में ये")
  .replace("कुछ Gaming Applications Real-Money", "कुछ Betting Applications Real-Money")
  .replace("कोई भी Online Gaming Result", "कोई भी Online Betting Result")
  .replace("Registration, Games और Offers के बारे", "Registration, Games और Latest Version के बारे")
  .replace("अगर Real-Money Gaming शामिल है", "अगर Real-Money Betting शामिल है")
  .replace("किसी भी Online Gaming Application का उपयोग करते समय", "किसी भी Online Betting Application का उपयोग करते समय")}
${sysreq(48)}
</div>`;

export const CONTENT_K = { "jaiho-win": JAIHO_WIN, "spin-lucky": SPIN_LUCKY, "mkm-bet": MKM_BET };

const latest = (n) => [`${n} APK का Latest Version कैसे Download करें?`, `${n} का Latest Version Trusted App Store या Developer की Verified Website से Download करें। Website पर “Latest Version” लिखे होने मात्र से भरोसा न करें, बल्कि Version Number, Release Date और Publisher Details Verify करें।`];
const sl = GENERIC_FAQ("Spin Lucky", "Spin Lucky APK", "₹42 Free Bonus");
sl[2] = latest("Spin Lucky");
const mkm = GENERIC_FAQ("MKM Bet", "MKM Bet APK", "");
mkm[1] = ["MKM Bet APK Latest Version कैसे Download करें?", latest("MKM Bet")[1]];
mkm[4] = ["क्या MKM Bet Real Money है?", "Online Betting Platforms पर Real-Money Features Offered Service और User की Location पर निर्भर करते हैं। शुरू करने से पहले Platform के Latest Rules और अपने क्षेत्र में लागू Local Regulations Check करें।"];

export const FAQ_K = {
  "jaiho-win": GENERIC_FAQ("Jaiho Win", "Jaiho Win APK", "₹200 Welcome Bonus"),
  "spin-lucky": sl,
  "mkm-bet": mkm,
};
