/* All site content, ported verbatim from the design artifact. */

export type Category = "health" | "iot" | "commerce" | "biz" | "social" | "edu";

export type Project = {
  pg: number;
  name: string;
  desc: string;
  cat: Category;
  stack: string[];
  plat: string[];
  store: boolean;
  design: string;
};

const RAW: [number, string, string, Category, string[], string[], 0 | 1, string][] = [
  [2, "Knowbour", "A social media app that keeps you informed about the latest events in your neighbourhood.", "social", ["Flutter", "Firebase", "Node JS"], ["Mobile app", "Admin web app"], 0, "Figma"],
  [3, "myBibla", "Directs, motivates and encourages people on where to read from the Bible.", "social", ["Flutter", "Firebase", "Node JS"], ["Mobile app"], 1, "Figma"],
  [4, "Terer", "Brings Malaysia’s finest F&B outlets into one app for Digital Zero Sdn Bhd.", "commerce", ["Flutter", "Firebase", "Node JS"], ["Mobile app"], 1, "Figma"],
  [5, "IRA", "Home automation for any new or pre-installed device — no need to buy a specific make.", "iot", ["Flutter", "Firebase", "Node JS"], ["Mobile app"], 1, "Figma"],
  [6, "EnglishMoo", "Learn to speak 1,000 English sentences in under 10 days, in 115+ languages.", "edu", ["Flutter", "Firebase", "Node JS"], ["Mobile app"], 1, "Figma"],
  [7, "Golfstake", "Score every round alone or with friends, with a real-time shareable scorecard.", "social", ["Flutter", "Firebase", "Node JS"], ["Mobile app"], 0, "Figma"],
  [8, "Finideas", "Stock market solutions — options training and software — for a leading wealth manager.", "biz", ["Flutter", "Node JS", "MongoDB"], ["Mobile app"], 1, "Figma"],
  [9, "BlackUp", "AI and ML matching of qualified Black candidates with open roles at leading companies.", "biz", ["Flutter", "React JS", "Firebase", "Node JS"], ["Mobile app", "Web app"], 1, "Figma"],
  [10, "FADE", "Shoppable streaming TV: discover and buy directly within premium programming.", "commerce", ["Flutter", "React JS", "Firebase", "BigCommerce"], ["Mobile app"], 1, ""],
  [11, "Alchemic", "A platform for investing in creators.", "biz", ["React JS", "MongoDB", "Node JS", "Python"], ["Web app"], 0, ""],
  [12, "PingoLearn", "Speak English like a native through real situations and conversations.", "edu", ["Flutter", "Firebase", "Node JS"], ["Mobile app · tech consulting"], 1, ""],
  [13, "Coulomb LiTech", "Companion app for battery solutions for EVs and stationary energy storage.", "iot", ["Flutter", "Firebase", "BLE", "IoT"], ["Mobile app"], 1, "Figma"],
  [14, "Pennsy", "Configure, test and deploy Pennsy Digital devices in the lab and the field.", "iot", ["Flutter", "Firebase", "IoT"], ["Mobile app"], 1, ""],
  [15, "I CarPort", "24×7 IOCL fuel station near Mumbai airport with door-to-door bulk diesel.", "commerce", ["Flutter", "Firebase", "Node JS"], ["Mobile app"], 0, "Figma"],
  [16, "DaD Labs", "At-home health testing with doorstep sample collection and online reports.", "health", ["Flutter", "Firebase", "Node JS"], ["Mobile app"], 1, "Figma"],
  [17, "Strap & Braap", "A rider app built around helmet awareness and ride tracking.", "social", ["Flutter", "Firebase", "Node JS"], ["Mobile app"], 0, "Figma"],
  [18, "A1 Wholesale", "Competitive sourcing and a diverse product range for growing businesses.", "commerce", ["Flutter", "Firebase", "Node JS"], ["Mobile app", "Web app"], 0, "Figma"],
  [19, "Wash Wise", "Connects car owners with nearby car-wash providers and saves everyone time.", "commerce", ["Flutter", "Firebase", "Node JS"], ["Mobile app"], 0, "Figma"],
  [20, "Festa", "Discover parties, music and adventures worth remembering.", "social", ["Flutter", "Firebase", "Node JS"], ["Mobile app"], 1, "Figma"],
  [21, "Thicc", "Thick, juicy sandwiches delivered to your doorstep.", "commerce", ["Flutter", "Firebase", "Node JS"], ["Progressive web app"], 0, "Figma"],
  [22, "Talentobee", "Find and connect with the best service providers, near and far.", "social", ["Flutter", "Firebase", "Node JS", "Algolia"], ["Mobile app", "Web app"], 1, "Figma"],
  [23, "Just Sayin’", "Record the laugh-out-loud things your kids say before you forget them.", "social", ["Flutter", "Firebase", "Node JS"], ["Mobile app"], 1, "Figma"],
  [24, "Mobilo", "Smart digital business card that shares contacts, scores leads and syncs to your CRM.", "biz", ["Flutter", "Firebase", "TypeScript"], ["Mobile app", "Web app"], 1, ""],
  [25, "Safe-Sight.ai", "AI on existing CCTV that detects workplace hazards in real time.", "iot", ["Flutter", "Firebase"], ["Mobile app"], 1, ""],
  [26, "Volintel", "Track and verify volunteer hours and turn them into a living résumé.", "social", ["Flutter", "Supabase", "Firebase", "TypeScript"], ["Mobile app", "Web app"], 0, "Figma"],
  [27, "Biz Card Maverick", "Turns every business card into a customer with automated follow-up.", "biz", ["Flutter", "Supabase", "Firebase", "TypeScript"], ["Mobile app"], 1, "Figma"],
  [28, "ClubGrub", "GPS-based food and beverage ordering for private clubs, golf courses and resorts.", "commerce", ["Flutter", "React", "Firebase", "PHP", "Node JS"], ["Mobile app"], 1, ""],
  [29, "HomeoIQ", "A digital clinic manager for homeopaths: records, appointments, inventory and billing.", "health", ["Flutter", "React", "Node JS", "Firebase"], ["Mobile app"], 1, ""],
  [30, "Foodies Care", "A marketplace linking local vendors, users and charities through deals and events.", "commerce", ["Express JS", "React Native", "MongoDB", "Python"], ["Mobile app", "Web app"], 1, ""],
];

export const PROJECTS: Project[] = RAW.map(([pg, name, desc, cat, stack, plat, store, design]) => ({
  pg,
  name,
  desc,
  cat,
  stack,
  plat,
  store: store === 1,
  design,
}));

export const CATS: [Category | "all", string][] = [
  ["all", "All"],
  ["health", "Health"],
  ["iot", "IoT & AI"],
  ["commerce", "Commerce & food"],
  ["biz", "Business & fintech"],
  ["social", "Social & lifestyle"],
  ["edu", "Education"],
];

/** Featured order for the "All" view. */
export const FIRST = [16, 29, 9, 13, 4, 25, 24, 28, 2];

/* ---------- leadership videos ---------- */
// Add each video's YouTube ID (the part after v= in the link) to yt.
export const YT_CHANNEL = "https://www.youtube.com/@DreamKasper/videos";
export type PersonKey = "cto" | "product";
export const PEOPLE: Record<PersonKey, { name: string; role: string; ini: string }> = {
  cto: { name: "Sachin Darde", role: "Founder & CTO", ini: "SD" },
  product: { name: "Head of Product", role: "Product & strategy", ini: "HP" },
};
export const VIDEOS: { who: PersonKey; title: string; yt: string }[] = [
  { who: "cto", title: "Flutter App Flavoring with Firebase on IOS and Android By Sachin Darde", yt: "CJ6ZPyXysFs" },
  { who: "cto", title: "Integrating ESP32 with Flutter for IoT Read Write Operations Guide by Sachin Darde.", yt: "ZDtkT7_6Opk" },
  { who: "cto", title: "Flutter GraphQL Query, Mutation & Subscription By Sachin Darde.", yt: "w32P95t_ufk" },
  { who: "product", title: "Taking an idea to an MVP your users love", yt: "" },
  { who: "product", title: "Designing health-tech products for India", yt: "" },
  { who: "product", title: "Working with overseas founders across time zones", yt: "" },
];

/* ---------- testimonials ---------- */
export const TESTIMONIALS: [quote: string, name: string, role: string][] = [
  ["Dream Kasper is a committed, diligent engineer who goes above and beyond to address issues and provide top-notch outcomes. From ideation, wireframing, UI/UX designs to QA testing, they provided excellent work with perseverance and rigor while paying close attention to the requirements of our assignment. They are now an essential component of all our product development initiatives.", "Adam Kumah Kaeti", "Founder, kotbits"],
  ["It was a pleasure working with Sachin and his team. They’re very professional and hard-working, and completed every task in the given time with maximum quality. I recommend Sachin and his agency Dream Kasper LLP very much.", "Uros Markovic", "Director, Homio"],
  ["Dream Kasper has got great Flutter skills. It has been a fantastic experience working with them.", "Shubham Maheshwari", "Co-Founder, PingoLearn"],
  ["Excellent and a very dedicated developer. I would recommend him highly.", "Manan Pandya", "EnglishMoo"],
  ["Continued working with Dream Kasper LLP to add new features to our food rating app. The developers are very knowledgeable about Flutter and always recommend good coding practices. Sachin and Vasu have a strong sense of ownership, which makes working with them very helpful.", "Uday Shri", "Client"],
];

/* ---------- about: instagram ---------- */
export const INSTAGRAM: [id: string, title: string][] = [
  ["CJYv785AcO4", "Deep dive in Flutter ListView and ScrollPhysics"],
  ["CE_5i72APk-", "Difference between async and async* in Dart"],
  ["CFmkyq0gRjS", "Flutter local authentication using biometrics"],
  ["CEWsKEbA6qC", "Reduce the size of a Flutter application"],
  ["CCdqp5Ygu_R", "Is Flutter only a front-end development tool?"],
  ["CFZw6wyAfdK", "Code generation in Dart"],
];

/* ---------- services ---------- */
export const TECH: [file: string, name: string][] = [
  ["flutter", "Flutter"],
  ["dart", "Dart"],
  ["android", "Android"],
  ["kotlin", "Kotlin"],
  ["java", "Java"],
  ["react", "React"],
  ["angular", "Angular"],
  ["nodejs", "Node.js"],
  ["wordpress", "WordPress"],
  ["aws", "Amazon Web Services"],
  ["firebase", "Firebase"],
];

export type ServiceIcon = "mob" | "web" | "ux" | "ops";
export const SERVICES: [icon: ServiceIcon, title: string, kicker: string, desc: string, points: string[]][] = [
  ["mob", "Mobile development", "Apps for every pocket", "We build software that runs on phones and tablets — native Android and iOS, or one Flutter codebase for both.", ["Product safety assured", "Custom-built products that fit their purpose", "Pixel-accurate match with your designs", "We make sure the whole team understands the product"]],
  ["web", "Web development", "Sites that grow your business", "Websites and web apps for the open internet or your private intranet, built on current technology.", ["Up-to-date technologies", "Responsive across every device", "Fast, on-time delivery", "Secure and scalable web apps", "Quick-to-market Progressive Web Apps (PWAs)"]],
  ["ux", "UI/UX design", "Interfaces people enjoy", "UI is what your users see and touch; UX is how the whole product feels. We design both, together.", ["Designed around real user needs", "Clear visual hierarchy", "A consistent design language", "User-friendly experiences", "Client-friendly tools such as Figma"]],
  ["ops", "DevOps", "Ship faster, sleep better", "We bring the processes, tools and methods that carry your software from code through deployment and maintenance.", ["Customer-centric action", "CI/CD set-up for Flutter, Node.js, Python and more", "Automated builds and testing", "Cloud deployment, security and hosting"]],
];

export type Device = "Phone" | "Tablet" | "Desktop";
/** Services hero sentences: [text, word the device sits after, device]. */
export const SVI: [text: string, key: string, device: Device][] = [
  ["We create lovable products going from vision to launch.", "lovable", "Phone"],
  ["We make memorable sites that grow your business.", "memorable", "Tablet"],
  ["We build fun experiences using cutting edge technologies.", "fun", "Desktop"],
];
/** Device outline size and gap, in em: [width, height, gap]. */
export const DEV: Record<Device, [number, number, number]> = {
  Phone: [0.807, 1.261, 1.207],
  Tablet: [1.823, 1.371, 2.223],
  Desktop: [1.823, 1.424, 2.223],
};

/* ---------- blogs ---------- */
export type BlogTag = "AR" | "IoT" | "Navigation";
export const BLOGS: [img: string, title: string, desc: string, date: string, mins: number, tag: BlogTag, slug: string][] = [
  ["ar", "AR in Flutter", "Build an augmented reality app in Flutter with a plugin that works on both Android and iOS.", "2022-12-25", 20, "AR", "ar-in-flutter"],
  ["beacon", "Beacon scanning app with Flutter", "Scan nearby Bluetooth beacons from a Flutter app using the beacons_plugin package.", "2022-12-23", 25, "IoT", "beacon-scanning"],
  ["deepar2", "Build a face filter app with Flutter and DeepAR — Part 2", "Add live face filters and effects to your Flutter camera with DeepAR.", "2022-12-19", 30, "AR", "deep-ar-part-2"],
  ["deepar1", "Build a face filter app with Flutter and DeepAR — Part 1", "Set up and install DeepAR for Android apps in Flutter, step by step.", "2022-12-15", 30, "AR", "deep-ar-part-1"],
  ["nav", "Contextless navigation in Flutter", "Move between screens from anywhere in your app — no BuildContext needed.", "2022-12-10", 15, "Navigation", "contextless-navigation-in-flutter"],
];
export const BLOG_TAGS: ("All" | BlogTag)[] = ["All", "AR", "IoT", "Navigation"];
