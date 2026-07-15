import { createContext, useCallback, useContext, useMemo, useSyncExternalStore, type ReactNode } from "react";

export type Lang = "en" | "hi";

const STORAGE_KEY = "sarkar-lang";

// English -> Hindi dictionary. Keys are the English source strings.
// If a key is missing we fall back to the key itself.
const HI: Record<string, string> = {
  // Header / nav
  "Find Workers": "कारीगर खोजें",
  "Join as Worker": "कारीगर बनें",
  "Store": "स्टोर",
  "Contact": "संपर्क",
  "Dashboard": "डैशबोर्ड",
  "Sign out": "साइन आउट",
  "Sign up": "साइन अप",
  "Login": "लॉगिन",
  "Login / Sign up": "लॉगिन / साइन अप",
  "Toggle theme": "थीम बदलें",
  "Toggle menu": "मेन्यू",
  "Language": "भाषा",

  // Floating nav
  "Global navigation": "मुख्य नेविगेशन",
  "Go back to previous page": "पिछले पेज पर जाएँ",
  "Go to home page": "होम पेज पर जाएँ",

  // Home hero
  "Every mistri, one platform.": "हर मिस्त्री, एक प्लेटफ़ॉर्म।",
  "one": "एक",
  "Verified electricians, plumbers, painters, mechanics and every skilled worker in your district — plus a full electrical & electronics store.":
    "अपने ज़िले के भरोसेमंद इलेक्ट्रीशियन, प्लंबर, पेंटर, मैकेनिक और हर कुशल कारीगर — साथ में पूरा इलेक्ट्रिकल और इलेक्ट्रॉनिक्स स्टोर।",
  "Search by profession, city or district…": "पेशा, शहर या ज़िले से खोजें…",
  "Search": "खोजें",
  "Browse workers": "कारीगर देखें",
  "Register as worker": "कारीगर के रूप में रजिस्टर करें",
  "Admin verified": "एडमिन द्वारा सत्यापित",
  "All UP districts": "उत्तर प्रदेश के सभी ज़िले",
  "Free to browse": "ब्राउज़ करना मुफ़्त",

  // Categories
  "Categories": "श्रेणियाँ",
  "Whatever you need": "जो भी आपको",
  "fixed": "ठीक कराना हो",
  ".": "।",
  "View all →": "सभी देखें →",

  // Store teaser
  "Sarkar2.0 Store": "Sarkar2.0 स्टोर",
  "Electrical": "इलेक्ट्रिकल",
  "Electronics": "इलेक्ट्रॉनिक्स",
  "Wires, switches, MCBs, fans, lights, inverters, solar — every electrical essential in one shelf.":
    "तार, स्विच, MCB, पंखे, लाइट, इन्वर्टर, सोलर — हर इलेक्ट्रिकल ज़रूरत एक ही जगह।",
  "Mobiles, laptops, TVs, CCTV, appliances and components — shop with confidence.":
    "मोबाइल, लैपटॉप, टीवी, CCTV, उपकरण और पार्ट्स — बेफ़िक्र होकर खरीदें।",
  "Enter store": "स्टोर में जाएँ",

  // How it works
  "How it works": "यह कैसे काम करता है",
  "Three": "तीन",
  "simple": "आसान",
  "steps.": "क़दम।",
  "Pick your district, city, area and worker category.": "अपना ज़िला, शहर, इलाक़ा और श्रेणी चुनें।",
  "Choose": "चुनें",
  "Compare ratings, experience and charges. Only admin-verified profiles.":
    "रेटिंग, अनुभव और शुल्क की तुलना करें। केवल सत्यापित प्रोफ़ाइल।",
  "Book & pay": "बुक करें और भुगतान करें",
  "Call, WhatsApp or book. Rate the work and keep a permanent history.":
    "कॉल, WhatsApp या बुक करें। काम की रेटिंग दें और स्थायी रिकॉर्ड रखें।",

  // Footer
  "Platform": "प्लेटफ़ॉर्म",
  "Register as Worker": "कारीगर के रूप में रजिस्टर करें",
  "Every skilled worker across Uttar Pradesh — verified, nearby, one tap away.":
    "उत्तर प्रदेश के हर कुशल कारीगर — सत्यापित, नज़दीक, एक टैप दूर।",
  "All rights reserved.": "सर्वाधिकार सुरक्षित।",

  // Workers list
  "Workers directory": "कारीगर निर्देशिका",
  "Find your": "अपना",
  "mistri": "मिस्त्री",
  "find": "ढूँढें",
  "Only admin-verified profiles. Showing": "केवल सत्यापित प्रोफ़ाइल। दिखा रहे हैं",
  "results.": "परिणाम।",
  "Loading…": "लोड हो रहा है…",
  "No workers found yet.": "अभी कोई कारीगर नहीं मिला।",
  "Be the first to register in your area.": "अपने इलाक़े में पहले रजिस्टर करने वाले बनें।",

  // Worker detail
  "Worker not available": "कारीगर उपलब्ध नहीं है",
  "← Back to workers": "← कारीगरों पर वापस",
  "Back": "वापस",
  "reviews": "समीक्षाएँ",
  "yrs experience": "साल का अनुभव",
  "Available:": "उपलब्ध:",
  "Call": "कॉल करें",
  "WhatsApp": "WhatsApp",
  "Report": "रिपोर्ट",
  "Address": "पता",
  "Report this worker": "इस कारीगर की रिपोर्ट करें",
  "Fake Profile": "फ़र्ज़ी प्रोफ़ाइल",
  "Wrong Contact Number": "ग़लत संपर्क नंबर",
  "Fraud": "धोखाधड़ी",
  "Poor Service": "ख़राब सेवा",
  "Misbehavior": "दुर्व्यवहार",
  "Spam": "स्पैम",
  "Other": "अन्य",
  "Details (optional)": "विवरण (वैकल्पिक)",
  "Cancel": "रद्द करें",
  "Submit": "जमा करें",
  "Submitting…": "जमा हो रहा है…",
  "Report submitted": "रिपोर्ट जमा हो गई",
  "Please sign in to report": "रिपोर्ट करने के लिए साइन इन करें",

  // Register worker
  "Worker registration": "कारीगर रजिस्ट्रेशन",
  "Join Sarkar2.0.": "Sarkar2.0 से जुड़ें।",
  "Fill this once. Our admin will verify and publish your profile so customers across your district can find you.":
    "एक बार भरें। हमारा एडमिन आपकी प्रोफ़ाइल सत्यापित कर प्रकाशित करेगा ताकि आपके ज़िले के ग्राहक आपको ढूँढ सकें।",
  "You need to": "आपको",
  "sign in": "साइन इन",
  "before submitting your worker profile.": "करना होगा प्रोफ़ाइल जमा करने से पहले।",
  "Full name": "पूरा नाम",
  "Mobile": "मोबाइल",
  "Email (optional)": "ईमेल (वैकल्पिक)",
  "Select district": "ज़िला चुनें",
  "City / Town": "शहर / क़स्बा",
  "Area / Locality": "इलाक़ा / मोहल्ला",
  "Full address": "पूरा पता",
  "Select category": "श्रेणी चुनें",
  "Profession title": "पेशा",
  "Years of experience": "अनुभव के साल",
  "Charges (e.g. ₹300/visit)": "शुल्क (जैसे ₹300/विज़िट)",
  "Available time": "उपलब्ध समय",
  "UPI ID (optional)": "UPI ID (वैकल्पिक)",
  "Submit for verification": "सत्यापन के लिए जमा करें",
  "Please sign in first": "पहले साइन इन करें",
  "Application submitted. An admin will review shortly.": "आवेदन जमा हो गया। एडमिन शीघ्र समीक्षा करेगा।",

  // Contact
  "Say": "नमस्ते",
  "hello": "कहिए",
  "Phone": "फ़ोन",
  "Email": "ईमेल",

  // Auth
  "Create account": "अकाउंट बनाएँ",
  "Welcome back": "वापसी पर स्वागत है",
  "Book skilled workers and shop the Sarkar2.0 store.": "कुशल कारीगर बुक करें और Sarkar2.0 स्टोर से खरीदारी करें।",
  "Sign in to continue.": "जारी रखने के लिए साइन इन करें।",
  "Continue with Google": "Google से जारी रखें",
  "or": "या",
  "Password": "पासवर्ड",
  "Sign in": "साइन इन",
  "Please wait…": "कृपया प्रतीक्षा करें…",
  "New here? Create an account →": "नए हैं? अकाउंट बनाएँ →",
  "Already have an account? Sign in →": "पहले से अकाउंट है? साइन इन →",
  "← Back to home": "← होम पर वापस",
  "Account created. You're signed in.": "अकाउंट बन गया। आप साइन इन हैं।",
  "Welcome back.": "वापसी पर स्वागत है।",
  "Something went wrong": "कुछ ग़लत हो गया",
  "Google sign-in failed": "Google साइन-इन विफल",

  // Store hub
  "Pick your": "अपना",
  "store": "स्टोर चुनें",
  "Two completely independent storefronts with their own catalog, search, filters, cart, wishlist and orders.":
    "दो पूरी तरह अलग स्टोर — अपने कैटलॉग, खोज, फ़िल्टर, कार्ट, विशलिस्ट और ऑर्डर के साथ।",
  "Electrical Store": "इलेक्ट्रिकल स्टोर",
  "Electronics Store": "इलेक्ट्रॉनिक्स स्टोर",
  "Wires, cables, MCB, RCCB, switches, DB, fans, lights, motors, stabilizers, inverters, batteries, solar, tools.":
    "तार, केबल, MCB, RCCB, स्विच, DB, पंखे, लाइट, मोटर, स्टेबलाइज़र, इन्वर्टर, बैटरी, सोलर, टूल्स।",
  "Mobiles, laptops, TVs, CCTV, DVR, NVR, SSD, RAM, appliances, mobile & laptop accessories, components.":
    "मोबाइल, लैपटॉप, टीवी, CCTV, DVR, NVR, SSD, RAM, उपकरण, मोबाइल व लैपटॉप एक्सेसरीज़, पार्ट्स।",

  // Coming soon
  "Electrical & Electronics Store –": "इलेक्ट्रिकल व इलेक्ट्रॉनिक्स स्टोर –",
  "Coming Soon": "जल्द आ रहा है",
  "We're working hard to bring you a complete range of high-quality electrical and electronics products. Stay tuned for our grand launch!":
    "हम आपके लिए बेहतरीन इलेक्ट्रिकल व इलेक्ट्रॉनिक्स उत्पादों की पूरी रेंज ला रहे हैं। हमारे भव्य लॉन्च का इंतज़ार कीजिए!",
  "Notify Me": "मुझे सूचित करें",
  "Back to Home": "होम पर वापस",
  "Get notified": "सूचना पाएँ",
  "Be the first to know when we launch.": "लॉन्च होते ही सबसे पहले जानें।",
  "Enter your name": "अपना नाम दर्ज करें",
  "Mobile or email": "मोबाइल या ईमेल",
  "Enter mobile number or email": "मोबाइल नंबर या ईमेल दर्ज करें",
  "Please enter your full name.": "कृपया अपना पूरा नाम दर्ज करें।",
  "Please enter your mobile number or email.": "कृपया मोबाइल नंबर या ईमेल दर्ज करें।",
  "Please enter a valid mobile number or email address.": "कृपया सही मोबाइल नंबर या ईमेल दर्ज करें।",
  "You're on the list!": "आप सूची में हैं!",
  "Close": "बंद करें",

  // 404 / error
  "Page not found": "पेज नहीं मिला",
  "The page you're looking for doesn't exist or has been moved.": "जिस पेज को आप ढूँढ रहे हैं वह मौजूद नहीं है।",
  "Go home": "होम पर जाएँ",
  "This page didn't load": "यह पेज लोड नहीं हुआ",
  "Something went wrong on our end. You can try refreshing or head back home.": "हमारी तरफ़ से कुछ ग़लत हो गया। रीफ़्रेश करें या होम पर जाएँ।",
  "Try again": "फिर से प्रयास करें",

  // Chat
  "Ask in Hindi or English…": "हिंदी या अंग्रेज़ी में पूछें…",
  "Open chat assistant": "चैट सहायक खोलें",
  "Close chat": "चैट बंद करें",
  "Send": "भेजें",
  "Thinking…": "सोच रहा है…",
};

const DICTS: Record<Lang, Record<string, string>> = { en: {}, hi: HI };

// External store so SSR + hydration stay consistent (server always returns "en").
const listeners = new Set<() => void>();
function getSnapshot(): Lang {
  if (typeof window === "undefined") return "en";
  const v = window.localStorage.getItem(STORAGE_KEY);
  return v === "hi" ? "hi" : "en";
}
function getServerSnapshot(): Lang {
  return "en";
}
function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = () => cb();
  window.addEventListener("sarkar-lang-change", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("sarkar-lang-change", onStorage);
  };
}

export function setLang(next: Lang) {
  window.localStorage.setItem(STORAGE_KEY, next);
  document.documentElement.setAttribute("lang", next);
  window.dispatchEvent(new Event("sarkar-lang-change"));
}

type Ctx = { lang: Lang; t: (s: string) => string; setLang: (l: Lang) => void };
const LangContext = createContext<Ctx | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const t = useCallback(
    (s: string) => (lang === "en" ? s : DICTS.hi[s] ?? s),
    [lang]
  );
  const value = useMemo<Ctx>(() => ({ lang, t, setLang }), [lang, t]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useT() {
  const ctx = useContext(LangContext);
  if (!ctx) {
    // Safe fallback if used outside provider (e.g. error boundary)
    return { lang: "en" as Lang, t: (s: string) => s, setLang };
  }
  return ctx;
}
