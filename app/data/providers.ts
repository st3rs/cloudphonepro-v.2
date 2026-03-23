export const AFFILIATE_URL = "https://www.vmoscloud.com/invite/vmosagfyu3rs";
export const MULTILOGIN_AFFILIATE_URL = "https://multilogin.com?a_aid=cloudphonehub";

export interface PricingPlan {
  name: string;
  ram: string;
  os: string;
  storage: string;
  price: string;
  period: string;
  highlight?: boolean;
  features: string[];
}

export interface Provider {
  slug: string;
  name: string;
  icon: string;
  logo: string;
  color: string;
  colorFrom: string;
  colorTo: string;
  accentBg: string;
  accentText: string;
  accentBorder: string;
  btnBg: string;
  btnHover: string;
  affiliateUrl: string;
  rating: number;
  ratingCount: number;
  bestFor: string;
  tagline: string;
  description: string;
  priceFrom: string;
  pros: string[];
  cons: string[];
  ram: string;
  os: string;
  storage: string;
  dataCenters: string;
  pricing: PricingPlan[];
  performance: { latency: number; fps: number; stability: number };
  faqs: { q: string; a: string }[];
  reviews: { name: string; avatar: string; text: string; rating: number }[];
}

export const providers: Provider[] = [
  {
    slug: "ldcloud",
    name: "LDCloud",
    icon: "⚡",
    logo: "/logos/ldcloud.svg",
    color: "yellow",
    colorFrom: "from-yellow-500",
    colorTo: "to-amber-600",
    accentBg: "bg-yellow-500",
    accentText: "text-yellow-400",
    accentBorder: "border-yellow-500/30",
    btnBg: "bg-yellow-500 hover:bg-yellow-400",
    btnHover: "hover:border-yellow-500/50",
    affiliateUrl: AFFILIATE_URL,
    rating: 4.8,
    ratingCount: 312,
    bestFor: "Gaming",
    tagline: "Best for Mobile Gaming & High Performance",
    description:
      "LDCloud delivers the lowest latency and highest FPS for mobile gaming on cloud phones. Ideal for gamers who need responsive, lag-free gameplay on virtual Android devices.",
    priceFrom: "$11.49",
    pros: [
      "Ultra-low latency & high FPS",
      "Optimized gaming environments",
      "Consistent performance bonuses",
    ],
    cons: [
      "Higher price than competitors",
      "Limited regional availability",
    ],
    ram: "4GB / 6GB / 8GB",
    os: "Android 9 / 10",
    storage: "32GB / 64GB / 128GB",
    dataCenters: "US, TW, SG, TH",
    pricing: [
      {
        name: "Basic",
        ram: "4GB RAM",
        os: "Android 9/10",
        storage: "32GB Storage",
        price: "$11.49",
        period: "/mo",
        features: ["4GB RAM", "Android 9/10", "32GB Storage", "Standard Support", "1 Device"],
      },
      {
        name: "VIP",
        ram: "6GB RAM",
        os: "Android 9/10",
        storage: "64GB Storage",
        price: "$13.99",
        period: "/mo",
        highlight: true,
        features: ["6GB RAM", "Android 9/10", "64GB Storage", "Priority Support", "2 Devices"],
      },
      {
        name: "SVIP",
        ram: "8GB RAM",
        os: "Android 10",
        storage: "128GB Storage",
        price: "$16.99",
        period: "/mo",
        features: ["8GB RAM", "Android 10", "128GB Storage", "Priority Support", "3 Devices"],
      },
    ],
    performance: { latency: 95, fps: 92, stability: 88 },
    faqs: [
      {
        q: "What is LDCloud?",
        a: "LDCloud is a cloud-based Android phone service optimized for mobile gaming. It provides virtual Android devices with dedicated GPU resources for smooth, lag-free gaming.",
      },
      {
        q: "How does LDCloud compare to physical phones?",
        a: "LDCloud offers comparable or better gaming performance than mid-range phones, with the advantage of 24/7 uptime, remote access, and no hardware maintenance.",
      },
      {
        q: "Is LDCloud secure?",
        a: "Yes. LDCloud uses encrypted connections, isolated virtual environments, and regular security updates to keep your data and accounts safe.",
      },
      {
        q: "Can I use LDCloud for non-gaming tasks?",
        a: "Absolutely. While optimized for gaming, LDCloud works great for any Android app — social media, automation, testing, and more.",
      },
    ],
    reviews: [
      {
        name: "caulmmcha",
        avatar: "C",
        text: "Best cloud phone for gaming I've tried. The latency is incredibly low and games run smoothly even on the basic plan.",
        rating: 5,
      },
      {
        name: "uorido",
        avatar: "U",
        text: "Switched from a competitor and the FPS improvement is noticeable. Great for running mobile games 24/7.",
        rating: 5,
      },
      {
        name: "nerhoof",
        avatar: "N",
        text: "Good performance overall. Would love to see more data center locations in Europe, but for Asia it's excellent.",
        rating: 4,
      },
    ],
  },
  {
    slug: "redfinger",
    name: "Redfinger",
    icon: "🔴",
    logo: "/logos/redfinger.svg",
    color: "red",
    colorFrom: "from-red-500",
    colorTo: "to-red-700",
    accentBg: "bg-red-500",
    accentText: "text-red-400",
    accentBorder: "border-red-500/30",
    btnBg: "bg-red-500 hover:bg-red-400",
    btnHover: "hover:border-red-500/50",
    affiliateUrl: AFFILIATE_URL,
    rating: 4.8,
    ratingCount: 456,
    bestFor: "Automation",
    tagline: "The Most Stable Cloud Phone for 24/7 Operation",
    description:
      "Redfinger excels at reliability and automation. With 99.9% uptime and robust scripting support, it's the go-to choice for teams running automated workflows around the clock.",
    priceFrom: "$9.90",
    pros: [
      "24/7 uptime stability",
      "Cross-platform support",
      "Global data centers",
    ],
    cons: [
      "Requires stable internet",
      "No free hardware trial",
    ],
    ram: "4GB / 6GB / 8GB",
    os: "Android 10",
    storage: "64GB / 128GB / 256GB",
    dataCenters: "US, TW, SG, TH",
    pricing: [
      {
        name: "S Series",
        ram: "4GB RAM",
        os: "Android 10",
        storage: "64GB Storage",
        price: "$9.90",
        period: "/mo",
        features: ["4GB RAM", "Android 10", "64GB Storage", "Standard Support", "1 Device"],
      },
      {
        name: "K Series",
        ram: "6GB RAM",
        os: "Android 10",
        storage: "128GB Storage",
        price: "$12.90",
        period: "/mo",
        highlight: true,
        features: ["6GB RAM", "Android 10", "128GB Storage", "Priority Support", "2 Devices"],
      },
      {
        name: "V Series",
        ram: "8GB RAM",
        os: "Android 10",
        storage: "256GB Storage",
        price: "$15.90",
        period: "/mo",
        features: ["8GB RAM", "Android 10", "256GB Storage", "Priority Support", "3 Devices"],
      },
    ],
    performance: { latency: 88, fps: 82, stability: 96 },
    faqs: [
      {
        q: "What is Redfinger?",
        a: "Redfinger is a cloud phone platform known for its exceptional stability and 24/7 uptime. It's widely used for automation, farming, and running apps continuously.",
      },
      {
        q: "How stable is Redfinger?",
        a: "Redfinger boasts 99.9% uptime with automatic recovery. Your cloud phones keep running even if your local device disconnects.",
      },
      {
        q: "Does Redfinger support scripting?",
        a: "Yes. Redfinger supports automation scripts and macro recording, making it ideal for repetitive tasks and batch operations.",
      },
      {
        q: "What regions does Redfinger support?",
        a: "Redfinger has data centers in the US, Taiwan, Singapore, and Thailand, with more regions planned.",
      },
    ],
    reviews: [
      {
        name: "automaster",
        avatar: "A",
        text: "Been running automation scripts 24/7 for 6 months without a single crash. Redfinger is rock solid.",
        rating: 5,
      },
      {
        name: "techrunner",
        avatar: "T",
        text: "The stability is unmatched. I've tried 4 other providers and Redfinger is the only one that never drops.",
        rating: 5,
      },
      {
        name: "cloudops",
        avatar: "C",
        text: "Great for automation. The scripting support is better than competitors, though the UI could use some polish.",
        rating: 4,
      },
    ],
  },
  {
    slug: "vmos",
    name: "VMOS Cloud",
    icon: "☁️",
    logo: "/logos/vmos.svg",
    color: "cyan",
    colorFrom: "from-cyan-500",
    colorTo: "to-blue-600",
    accentBg: "bg-cyan-500",
    accentText: "text-cyan-400",
    accentBorder: "border-cyan-500/30",
    btnBg: "bg-cyan-500 hover:bg-cyan-400",
    btnHover: "hover:border-cyan-500/50",
    affiliateUrl: AFFILIATE_URL,
    rating: 4.6,
    ratingCount: 289,
    bestFor: "Multi-Account",
    tagline: "Google Certified Real Machine Cloud Phone with 201+ Device Models",
    description:
      "VMOS Cloud offers Google Triple Green Certified cloud phones with 201+ real device models including Samsung Galaxy, Google Pixel, Xiaomi, and OPPO. Powered by MediaTek Dimensity 8000 processor with up to 12GB RAM and 85GB storage. Supports Android 10–16 across 16 global regions.",
    priceFrom: "$1/day",
    pros: [
      "201+ real phone models (Samsung, Pixel, Xiaomi, OPPO)",
      "Google Triple Green Certified (CTS)",
      "Android 10/13/14/15/16 supported",
      "16 global data center regions",
    ],
    cons: [
      "Pricing varies by region",
      "No offline access",
    ],
    ram: "4GB / 12GB",
    os: "Android 10 / 13 / 14 / 15 / 16",
    storage: "32GB / 85GB",
    dataCenters: "HK, US, DE, VN, SG, FR, ID, BR, KR, TW, AU, IT, JP, TH, MY, PH",
    pricing: [
      {
        name: "Daily",
        ram: "12GB RAM",
        os: "Android 10–16",
        storage: "85GB Storage",
        price: "$1",
        period: "/day",
        features: ["12GB RAM", "High-end Real Machine", "85GB Storage", "Google CTS", "1 Device"],
      },
      {
        name: "Monthly",
        ram: "12GB RAM",
        os: "Android 10–16",
        storage: "85GB Storage",
        price: "$11.99",
        period: "/30 days",
        highlight: true,
        features: ["12GB RAM", "High-end Real Machine", "85GB Storage", "Google CTS", "15% Off"],
      },
      {
        name: "Annual",
        ram: "12GB RAM",
        os: "Android 10–16",
        storage: "85GB Storage",
        price: "$112.14",
        period: "/year",
        features: ["12GB RAM", "High-end Real Machine", "85GB Storage", "Google CTS", "25% Off"],
      },
    ],
    performance: { latency: 90, fps: 85, stability: 92 },
    faqs: [
      {
        q: "What is VMOS Cloud?",
        a: "VMOS Cloud is a Google Triple Green Certified cloud phone platform with 201+ real device models. It runs actual phone hardware in the cloud — including Samsung Galaxy, Google Pixel, Xiaomi, and OPPO models — with up to 12GB RAM and MediaTek Dimensity 8000 processor.",
      },
      {
        q: "What Android versions does VMOS Cloud support?",
        a: "VMOS Cloud supports Android 10, 13, 14, 15, and 16. You can choose your preferred version when creating a cloud phone instance.",
      },
      {
        q: "What phone models are available?",
        a: "VMOS offers 201+ models including Samsung Galaxy A53, S20, S23, Google Pixel 4/7 Pro/9 Pro, Xiaomi Poco X4 Pro, OPPO Reno 6 Pro, and many more from brands like Vivo, Realme, HONOR, OnePlus, Infinix, Motorola, iQOO, and POCO.",
      },
      {
        q: "Which regions are supported?",
        a: "VMOS Cloud has data centers in 16 regions: Hong Kong, United States, Germany, Vietnam, Singapore, France, Indonesia, Brazil, South Korea, Taiwan, Australia, Italy, Japan, Thailand, Malaysia, and Philippines.",
      },
      {
        q: "What does Google Triple Green Certified mean?",
        a: "Google CTS (Compatibility Test Suite) certification means VMOS Cloud devices pass Google's official tests. This ensures full compatibility with Google Play Store, Google services, and apps that require SafetyNet/Play Integrity checks.",
      },
    ],
    reviews: [
      {
        name: "socialpro",
        avatar: "S",
        text: "Perfect for managing multiple social media accounts. Each device is completely isolated which is exactly what I needed.",
        rating: 5,
      },
      {
        name: "marketer99",
        avatar: "M",
        text: "The multi-account support is fantastic. I run 10 accounts across different platforms with zero issues.",
        rating: 4,
      },
      {
        name: "devtester",
        avatar: "D",
        text: "Great for app testing across different Android versions. The Standard plan gives good value for the price.",
        rating: 4,
      },
    ],
  },
  {
    slug: "ugphone",
    name: "UgPhone",
    icon: "📱",
    logo: "/logos/ugphone.svg",
    color: "purple",
    colorFrom: "from-purple-500",
    colorTo: "to-violet-700",
    accentBg: "bg-purple-500",
    accentText: "text-purple-400",
    accentBorder: "border-purple-500/30",
    btnBg: "bg-purple-500 hover:bg-purple-400",
    btnHover: "hover:border-purple-500/50",
    affiliateUrl: AFFILIATE_URL,
    rating: 4.3,
    ratingCount: 198,
    bestFor: "Budget",
    tagline: "Affordable Cloud Phone for Everyone",
    description:
      "UgPhone offers the most affordable cloud phone plans without sacrificing essential features. Perfect for individuals and small teams looking to get started with cloud phones on a budget.",
    priceFrom: "$5.99",
    pros: [
      "Lowest cost in the market",
      "Simple, easy-to-use interface",
      "Good basic performance",
    ],
    cons: [
      "Limited advanced features",
      "Fewer data center locations",
    ],
    ram: "2GB / 4GB / 6GB",
    os: "Android 9 / 10",
    storage: "32GB / 64GB / 128GB",
    dataCenters: "US, SG, TH",
    pricing: [
      {
        name: "Lite",
        ram: "2GB RAM",
        os: "Android 9",
        storage: "32GB Storage",
        price: "$5.99",
        period: "/mo",
        features: ["2GB RAM", "Android 9", "32GB Storage", "Email Support", "1 Device"],
      },
      {
        name: "Standard",
        ram: "4GB RAM",
        os: "Android 10",
        storage: "64GB Storage",
        price: "$8.99",
        period: "/mo",
        highlight: true,
        features: ["4GB RAM", "Android 10", "64GB Storage", "Standard Support", "2 Devices"],
      },
      {
        name: "Plus",
        ram: "6GB RAM",
        os: "Android 10",
        storage: "128GB Storage",
        price: "$12.99",
        period: "/mo",
        features: ["6GB RAM", "Android 10", "128GB Storage", "Priority Support", "3 Devices"],
      },
    ],
    performance: { latency: 82, fps: 78, stability: 85 },
    faqs: [
      {
        q: "What is UgPhone?",
        a: "UgPhone is a budget-friendly cloud phone service that provides virtual Android devices at the lowest price point in the market.",
      },
      {
        q: "Is UgPhone good for beginners?",
        a: "Yes! UgPhone's simple interface and affordable pricing make it the best entry point for anyone new to cloud phones.",
      },
      {
        q: "What can I do with UgPhone?",
        a: "You can run Android apps, manage accounts, automate simple tasks, and access your cloud phone from anywhere — all at an affordable price.",
      },
      {
        q: "Does UgPhone support automation?",
        a: "Basic automation features are included. For advanced scripting and 24/7 automation, you may want to consider Redfinger instead.",
      },
    ],
    reviews: [
      {
        name: "budgetking",
        avatar: "B",
        text: "Best value for money. Does everything I need at a fraction of the cost of other providers.",
        rating: 5,
      },
      {
        name: "newuser",
        avatar: "N",
        text: "Great starter cloud phone. Simple to set up and the price can't be beat. Perfect for my needs.",
        rating: 4,
      },
      {
        name: "thrifty",
        avatar: "T",
        text: "Decent performance for the price. Don't expect gaming-level FPS but for basic tasks it's more than enough.",
        rating: 4,
      },
    ],
  },
  {
    slug: "multilogin",
    name: "Multilogin",
    icon: "🛡️",
    logo: "/logos/multilogin.svg",
    color: "blue",
    colorFrom: "from-blue-500",
    colorTo: "to-indigo-700",
    accentBg: "bg-blue-600",
    accentText: "text-blue-400",
    accentBorder: "border-blue-500/30",
    btnBg: "bg-blue-600 hover:bg-blue-500",
    btnHover: "hover:border-blue-500/50",
    affiliateUrl: MULTILOGIN_AFFILIATE_URL,
    rating: 4.7,
    ratingCount: 387,
    bestFor: "Anti-Detect",
    tagline: "Run Cloud Phones with Anti-Detect Technology",
    description:
      "Multilogin is the industry leader in anti-detect cloud phone technology. Manage multiple accounts on TikTok, Instagram, and Reddit without physical phones. Built-in proxy integration, Android version management, and 24/7 support.",
    priceFrom: "€99",
    pros: [
      "Best-in-class anti-detect fingerprinting",
      "Built-in proxy integration per profile",
      "Multiple Android versions supported",
      "24/7 dedicated support",
    ],
    cons: [
      "Premium pricing",
      "Steeper learning curve for beginners",
    ],
    ram: "4GB / 8GB / 16GB",
    os: "Android 9 / 10 / 12",
    storage: "50GB / 100GB / Unlimited",
    dataCenters: "US, EU, SG, JP",
    pricing: [
      {
        name: "Solo",
        ram: "4GB RAM",
        os: "Android 10",
        storage: "50GB Storage",
        price: "€99",
        period: "/mo",
        features: ["5 Profiles", "2 Users", "Basic Support", "Proxy Integration", "1 Cloud Phone"],
      },
      {
        name: "Team",
        ram: "8GB RAM",
        os: "Android 10/12",
        storage: "100GB Storage",
        price: "€199",
        period: "/mo",
        highlight: true,
        features: ["50 Profiles", "10 Users", "Priority Support", "API Access", "3 Cloud Phones"],
      },
      {
        name: "Scale",
        ram: "16GB RAM",
        os: "Android 12",
        storage: "Unlimited",
        price: "€399",
        period: "/mo",
        features: ["Unlimited Profiles", "Unlimited Users", "Dedicated Account Manager", "Custom Automation", "10+ Cloud Phones"],
      },
    ],
    performance: { latency: 91, fps: 86, stability: 94 },
    faqs: [
      {
        q: "What is Multilogin?",
        a: "Multilogin is an anti-detect cloud phone platform that lets you manage multiple accounts across social media and apps without detection. Each profile has a unique browser fingerprint and device identity.",
      },
      {
        q: "How does Multilogin's anti-detect work?",
        a: "Multilogin spoofs browser fingerprints, canvas, WebGL, WebRTC, and AudioContext data. Each cloud phone has a unique identity that appears as a real, separate device to platforms.",
      },
      {
        q: "Can I use Multilogin for social media management?",
        a: "Absolutely. Multilogin is designed for managing multiple accounts on TikTok, Instagram, Facebook, Reddit, and more — each with its own isolated environment and IP address.",
      },
      {
        q: "Does Multilogin include proxy support?",
        a: "Yes. Multilogin has built-in proxy integration for each profile. You can assign different proxies per cloud phone for complete IP isolation.",
      },
    ],
    reviews: [
      {
        name: "agencyowner",
        avatar: "A",
        text: "The anti-detect features are unmatched. We manage 200+ social media accounts for clients and haven't had a single ban since switching to Multilogin.",
        rating: 5,
      },
      {
        name: "dropshipper",
        avatar: "D",
        text: "Premium price but worth every penny. The proxy integration and fingerprint management save us hours of manual work.",
        rating: 5,
      },
      {
        name: "smmanager",
        avatar: "S",
        text: "Best tool for multi-account management. The Team plan is perfect for our agency. Learning curve is real but the documentation helps.",
        rating: 4,
      },
    ],
  },
];

export function getProvider(slug: string): Provider | undefined {
  return providers.find((p) => p.slug === slug);
}

export const bestPicks = [
  {
    category: "Gaming",
    provider: "LDCloud",
    slug: "ldcloud",
    reason: "Low Latency & High FPS",
    gradient: "from-emerald-500/20 to-emerald-700/20",
    border: "border-emerald-500/30",
    badge: "bg-emerald-500",
    text: "text-emerald-400",
  },
  {
    category: "Automation",
    provider: "Redfinger",
    slug: "redfinger",
    reason: "Reliable Scripts & 24/7 Uptime",
    gradient: "from-orange-500/20 to-orange-700/20",
    border: "border-orange-500/30",
    badge: "bg-orange-500",
    text: "text-orange-400",
  },
  {
    category: "Multi-Account",
    provider: "VMOS Cloud",
    slug: "vmos",
    reason: "Isolated Environments",
    gradient: "from-blue-500/20 to-blue-700/20",
    border: "border-blue-500/30",
    badge: "bg-blue-500",
    text: "text-blue-400",
  },
  {
    category: "Budget",
    provider: "UgPhone",
    slug: "ugphone",
    reason: "Lowest Cost",
    gradient: "from-purple-500/20 to-purple-700/20",
    border: "border-purple-500/30",
    badge: "bg-purple-500",
    text: "text-purple-400",
  },
  {
    category: "Anti-Detect",
    provider: "Multilogin",
    slug: "multilogin",
    reason: "Best Fingerprint Protection",
    gradient: "from-blue-500/20 to-indigo-700/20",
    border: "border-blue-500/30",
    badge: "bg-blue-600",
    text: "text-blue-400",
  },
];

export const comparisonFeatures = [
  { feature: "Browser Fingerprint Management", us: true, others: false },
  { feature: "Canvas & WebGL Spoofing", us: true, others: false },
  { feature: "WebRTC Leak Prevention", us: true, others: false },
  { feature: "Isolated Cookies & Cache", us: true, others: false },
  { feature: "Cloud Profile Storage", us: true, others: false },
  { feature: "Automation Support", us: true, others: false },
];
