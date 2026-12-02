import img from "./assets/images/ahmed-cutout.webp";
import heroImg from "./assets/images/ahmed-office.webp";
import img2 from "./assets/images/thewiggleapp.webp";
import img3 from "./assets/images/djpage.webp";
import img4 from "./assets/images/hypernetwork.webp";
import img9 from "./assets/images/issue-tracker.webp";
import img10 from "./assets/images/frimark.webp";
import img12 from "./assets/images/Moon.webp";

// Set NEXT_PUBLIC_SITE_URL if the site moves to another domain.
const meta = {
  title: "Ahmed Sharif — Developer, designer & founder",
  description:
    "I build apps, design brands and make the content that launches them. Founder & CTO at SaveMeal, based in Stockholm.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://ahmed-s-portfolio-beryl.vercel.app",
};

const portrait = img;
const heroPortrait = heroImg;
const cv = "/cv/CV.pdf";

const email = "ahmed.sharif@live.se";

const nav = [
  { label: "Work", href: "#work" },
  { label: "Design & SoMe", href: "#some" },
  { label: "Creatune", href: "#brand" },
  { label: "Say hi", href: "#hi", primary: true },
];

const work = [
  {
    name: "Wiggle App",
    span: 4,
    stack: "React Native",
    img: img2,
    link: "https://thewiggleapp.com/",
  },
  {
    name: "Frimark",
    span: 2,
    stack: "React · PWA",
    img: img10,
    link: "https://zippy-parfait-feebde.netlify.app/",
  },
  {
    name: "DJ Jusuf",
    span: 2,
    stack: "Web",
    img: img3,
    link: "https://dj-jusuf.netlify.app/",
  },
  {
    name: "Hypernetwork",
    span: 4,
    stack: "React",
    img: img4,
    link: "https://hypernetworkfed25.github.io/hypernetwork",
  },
  {
    name: "Issue Tracker",
    span: 3,
    stack: "Next.js · Node",
    img: img9,
    link: "https://issuetracker-team8.vercel.app/",
  },
  {
    name: "Artemareon",
    span: 3,
    stack: "JavaScript",
    img: img12,
    link: "https://hyperispace.github.io/artemareon/",
  },
];

const heroRows = [
  ["Developer", "Designer"],
  ["Designer", "Developer"],
  ["SoMe", "Creator"],
  ["Founder", "Entrepreneur"],
];

// Still hero words. `prefix` is set small in front of the word.
const heroWords = [
  { word: "Developer" },
  { word: "Designer" },
  { word: "Creator", prefix: "SoMe" },
  { word: "Founder" },
];

const info = [
  "Stockholm, SE & London, UK",
  "Apps · Brands · Social",
];

const marquee = [
  "React Native",
  "Next.js",
  "Figma",
  "Photoshop",
  "Instagram",
  "TikTok",
  "Firebase",
];

const caps = [
  "Brand identity",
  "UI / UX",
  "Instagram",
  "TikTok",
  "LinkedIn",
  "Campaigns",
  "Figma",
  "Photoshop",
];

const jobs = [
  {
    role: "Founder & CTO",
    where: "SaveMeal AB",
    date: "2025 — now",
    d: "A digital service for restaurants — sales, customer flows and time-limited offers. I lead all technical development.",
  },
  {
    role: "Bartender",
    where: "Haymarket by Scandic",
    date: "2025 — now",
    d: "High-tempo hotel bar with international guests — drinks, service, events and large parties.",
  },
  {
    role: "COO",
    where: "Tayst",
    date: "May — Oct 2025",
    d: "Ran operations and product development, coordinating production, design and marketing.",
  },
  {
    role: "Systems Developer",
    where: "Wrenchlane",
    date: "2024 — 2025",
    d: "Built the company website and mobile app in a startup environment.",
  },
  {
    role: "Restaurant Manager & Co-owner",
    where: "Pastell",
    date: "2023 — 2024",
    d: "Managed and co-owned a group of three restaurants — the business was sold in 2024.",
  },
  {
    role: "Founder",
    where: "Creatune (own studio)",
    date: "Sole proprietorship",
    d: "My frontend and design studio — client websites such as Wilfix, plus the Creatune identity itself.",
  },
  {
    role: "Production Manager",
    where: "PostNord",
    date: "2017 — 2021",
    d: "Scheduling and payroll for around 100 employees.",
  },
  {
    role: "DJ",
    where: "Worldwide",
    date: "2011 — now",
    d: "Thirteen-plus years reading rooms and building sets.",
  },
];

// To show a real post: import the picture above and set `image: yourImport`.
const posts = [
  {
    tag: "BRAND",
    t: "Logo kit",
    bg: "#F4F1EA",
    fg: "#161616",
    r: "-14deg",
    x: -150,
    image: null,
  },
  {
    tag: "TIKTOK",
    t: "Behind the build",
    bg: "#161616",
    fg: "#F4F1EA",
    r: "-5deg",
    x: -50,
    image: null,
  },
  {
    tag: "STORY",
    t: "Tonight only",
    bg: "#D9FF3F",
    fg: "#161616",
    r: "5deg",
    x: 50,
    image: null,
  },
  {
    tag: "INSTAGRAM",
    t: "Your table is waiting",
    bg: "#F4F1EA",
    fg: "#161616",
    r: "14deg",
    x: 150,
    image: null,
  },
];

const socials = [
  { label: "GitHub", href: "https://github.com/Sheriff702" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sheriff702/" },
  { label: "X", href: "https://twitter.com/svarta_shunon" },
  { label: "Facebook", href: "https://www.facebook.com/poetens" },
];

export {
  meta,
  portrait,
  heroPortrait,
  cv,
  email,
  nav,
  work,
  heroRows,
  heroWords,
  info,
  marquee,
  caps,
  jobs,
  posts,
  socials,
};
