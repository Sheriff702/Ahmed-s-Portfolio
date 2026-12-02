import img from "./assets/images/ahmed-cutout.webp";
import heroImg from "./assets/images/ahmedny.jpg";
import img2 from "./assets/images/thewiggleapp.webp";
import img3 from "./assets/images/sheriffbeatz.png";
import img4 from "./assets/images/hypernetwork.webp";
import img9 from "./assets/images/issue-tracker.webp";
import img10 from "./assets/images/frimark.webp";
import img12 from "./assets/images/Moon.webp";
import savemealImg from "./assets/images/savemealapp.png";
import lantzImg from "./assets/images/lantz.png";
import wilfixImg from "./assets/images/wilfix.jpeg";
import wildImg from "./assets/images/wilfixmobil.png";
import pastellImg1 from "./assets/images/pastellweb.png";
import pondeoImg from "./assets/images/Pondeo.png";
import andyImg from "./assets/images/carousel.webp";
import hyperflapperImg from "./assets/images/hyperflapper.webp";
import fyloImg from "./assets/images/fylo.webp";
import guessingImg from "./assets/images/guessing.webp";
import tictactoeImg from "./assets/images/tictactoe.webp";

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
const intro = {
  hello: "Hi, I’m Ahmed",
  lead: "I design it, build it and make people care about it —",
  highlight: "from first sketch to launch day.",
  text: "Thirteen years as a DJ taught me to read a room. Now I read users — and lead the tech at SaveMeal, a platform that helps restaurants fill their tables.",
  tags: ["Founder & CTO, SaveMeal", "Creatune studio", "Ex-DJ", "Hyper Island"],
};
const heroPortrait = heroImg;
const cv = "/cv/CV.pdf";

const email = "ahmed.sharif@live.se";

const nav = [
  { label: "Work", href: "#work" },
  { label: "Design & SoMe", href: "#some" },
  { label: "Creatune", href: "#brand" },
  { label: "Say hi", href: "#hi", primary: true },
];

// `span` is the width: a row adds up to 6. Set `height` per image as needed.
const work = [
  {
    name: "SaveMeal",
    span: 2,
    fit: "contain",
    height: "100%",
    stack: "React Native",
    img: savemealImg,
    link: "https://savemeal.app",
  },
  {
    name: "Wiggle App",
    fit: "contain",
    height: "100%",
    span: 2,
    stack: "React Native",
    img: img2,
    link: "https://thewiggleapp.com/",
  },
  {
    name: "Wilfix",
    fit: "cover",
    height: "100%",
    span: 2,
    stack: "Vite · Tailwind",
    img: wildImg,
    link: "https://wilfix.se/",
  },
  {
    name: "Lantz Estate Partner/Nya Lokaler",
    fit: "cover",
    height: "clamp(380px, 27vw, 470px)",
    span: 3,
    stack: "NextJS · Tailwind · Strapi ·  Firebase",
    img: lantzImg,
    link: "https://lantzestatepartner.se/",
  },

  {
    name: "Pastell",
    fit: "cover",
    height: "clamp(380px, 27vw, 470px)",
    span: 3,
    stack: "Next.js · Tailwind",
    img: pastellImg1,
    link: "https://passwe.netlify.app/",
  },

  {
    name: "Andy Brandy",
    fit: "cover",
    height: "clamp(380px, 27vw, 470px)",
    span: 3,
    stack: "Next.js · Tailwind",
    img: andyImg,
    link: "https://master--andybrandy.netlify.app/",
  },
  {
    name: "Pondeo",
    fit: "cover",
    height: "clamp(380px, 27vw, 470px)",
    span: 3,
    stack: "React",
    img: pondeoImg,
    link: "https://group10pondeo.netlify.app/",
  },
  {
    name: "Frimark",
    fit: "cover",
    height: "clamp(380px, 27vw, 470px)",
    span: 2,
    stack: "React · PWA",
    img: img10,
    link: "https://zippy-parfait-feebde.netlify.app/",
    github: "https://github.com/Quantinx/childrensClothesStore",
  },
  {
    name: "Sheriff Beatz",
    fit: "cover",
    height: "clamp(380px, 27vw, 470px)",
    span: 4,
    stack: "Web",
    img: img3,
    link: "https://sheriffbeatz.netlify.app/",
    github: "https://github.com/Sheriff702/Dj-Jusuf",
  },
  {
    name: "Hypernetwork",
    fit: "cover",
    height: "clamp(380px, 27vw, 470px)",
    span: 4,
    stack: "React",
    img: img4,
    link: "https://hypernetworkfed25.github.io/hypernetwork",
    github: "https://github.com/hypernetworkfed25/hypernetwork",
  },
  {
    name: "Issue Tracker",
    span: 2,
    fit: "cover",
    height: "clamp(380px, 27vw, 470px)",
    stack: "Next.js · Node",
    img: img9,
    link: "https://issuetracker-team8.vercel.app/",
  },
  {
    name: "Artemareon",
    fit: "cover",
    height: "clamp(380px, 27vw, 470px)",
    span: 3,
    stack: "JavaScript",
    img: img12,
    link: "https://hyperispace.github.io/artemareon/",
  },
  {
    name: "Hyperflapper",
    fit: "cover",
    height: "clamp(380px, 27vw, 470px)",
    span: 3,
    stack: "Web game",
    img: hyperflapperImg,
    link: "https://simon-rosengren.github.io/Group-8-Project/",
    github: "https://github.com/simon-rosengren/Group-8-Project",
  },
  {
    name: "Fylo",
    fit: "cover",
    height: "clamp(380px, 27vw, 470px)",
    span: 2,
    stack: "HTML · CSS",
    img: fyloImg,
    focus: "left top",
    link: "https://main--fylooland.netlify.app/",
  },
  {
    name: "Guessing Game",
    fit: "cover",
    height: "clamp(380px, 27vw, 470px)",
    span: 2,
    stack: "JavaScript",
    img: guessingImg,
    link: "https://sheriff702.github.io/javascript/",
    github: "https://github.com/Sheriff702/javascript",
  },
  {
    name: "Tic Tac Toe",
    fit: "contain",
    height: "clamp(380px, 27vw, 470px)",
    span: 2,
    stack: "React",
    img: tictactoeImg,
    link: "https://main--tictagame.netlify.app/",
    github: "https://github.com/Sheriff702/tic-tac-toe",
  },
];

const heroRows = [
  ["Developer", "Designer"],
  ["Designer", "Developer"],
  ["SoMe", "Creator"],
  ["Founder", "Entrepreneur"],
];

// Still hero words. `prefix` is set small in front of the word,
// `indent` is how far from the left edge it rests.
const heroWords = [
  { word: "Designer", indent: "0.4em" },
  { word: "Creator", prefix: "SoMe", indent: "1.6em" },
  { word: "Developer", indent: "0.4em" },
  { word: "Founder", indent: "1.7em" },
];

const info = ["Stockholm, SE & London, UK", "Apps · Brands · Social"];

const introBar = {
  tagline:
    "I build apps, design brands and create the content that launches them.",
  place: "Stockholm, SE & London, UK",
  work: { label: "See work", href: "#work" },
  start: { label: "Start a project", href: "#hi" },
};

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
  intro,
  cv,
  email,
  nav,
  work,
  heroRows,
  heroWords,
  info,
  introBar,
  marquee,
  caps,
  jobs,
  posts,
  socials,
};
