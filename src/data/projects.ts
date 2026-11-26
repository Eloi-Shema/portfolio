import type { IconType } from "react-icons";
import {
  SiNextdotjs,
  SiPostgresql,
  SiMongodb,
  SiPrisma,
  SiTypescript,
  SiTailwindcss,
  SiCloudflare,
  SiCloudinary,
  SiGithub,
  SiGmail,
  SiLemonsqueezy,
  SiBetterauth,
  SiUpstash,
  SiReact,
  SiSentry,
  SiSupabase,
  SiVercel,
  SiVitest,
  SiShadcnui,
} from "react-icons/si";
import { LuKeyRound, LuMail, LuLanguages, LuDatabase } from "react-icons/lu";

export interface Shot {
  src: string;
  alt: string;
  /** If set, clicking the shot opens this video instead of the image. */
  video?: string;
  label?: string;
}

export interface Project {
  id: number;
  slug: string;
  name: string;
  tagline: string;
  stack: string[];
  /** One or two short sentences for the project card. */
  summary: string;
  desc: string;
  impact?: string[];
  url: string;
  screenshot: string;
  /** Optional screen recording; plays in the card while hovered. */
  video?: string;
  shots: Shot[];
  comingSoon?: boolean;
}

export interface ContactLink {
  label: string;
  href: string;
  tech: string;
  display: string;
}

/* Monochrome: icons inherit the text color, so they glow like the rest of the screen. */
export const ICON_MAP: Record<string, IconType> = {
  "next.js": SiNextdotjs,
  react: SiReact,
  postgresql: SiPostgresql,
  mongodb: SiMongodb,
  prisma: SiPrisma,
  typescript: SiTypescript,
  tailwind: SiTailwindcss,
  cloudflare: SiCloudflare,
  cloudinary: SiCloudinary,
  upstash: SiUpstash,
  lemonsqueezy: SiLemonsqueezy,
  sentry: SiSentry,
  betterauth: SiBetterauth,
  nextauth: LuKeyRound,
  mailersend: LuMail,
  supabase: SiSupabase,
  vercel: SiVercel,
  vitest: SiVitest,
  shadcnui: SiShadcnui,
  nextintl: LuLanguages,
  dexie: LuDatabase,
  github: SiGithub,
  email: SiGmail,
};

export function resolveIcon(tech: string): IconType | null {
  const key = tech
    .toLowerCase()
    .split(" ")[0]
    .replace(/[^a-z.]/g, "");
  return ICON_MAP[key] ?? null;
}

export const PROJECTS: Project[] = [
  {
    id: 1,
    slug: "trapeloi",
    name: "Trapeloi",
    tagline: "Beat Store",
    stack: [
      "Next.js 15",
      "React 19",
      "Typescript",
      "Tailwind CSS",
      "PostgreSQL",
      "Prisma",
      "LemonSqueezy",
      "Cloudflare R2",
      "Upstash Redis",
      "Sentry",
      "BetterAuth",
    ],
    summary:
      "A beat store for upcoming artists: royalty-free and exclusive beats at fair prices. One payment, lifetime access.",
    desc: "A full-stack beat store designed for upcoming artists. It has two themed, user-friendly interfaces, encrypted authentication, rate-limited APIs, presigned file URLs, and secure payment processing through LemonSqueezy.",
    impact: [
      "Trapeloi only provides high quality, royalty-free and exclusive-licensed beats at reasonable prices.",
      "No limited licenses and no subscriptions: one payment, lifetime access.",
      "Total creative freedom without the legal stress of leases.",
    ],
    url: "https://trapeloi.com",
    screenshot: "/trapeloi.png",
    video: "/trapeloi.mp4",
    shots: [
      { src: "/trapeloi.png", alt: "Trapeloi home page" },
      {
        src: "/trapeloi.png",
        alt: "Trapeloi demo video",
        video: "/trapeloi.mp4",
        label: "Play demo video",
      },
    ],
  },
  {
    id: 2,
    slug: "cungimari",
    name: "Cungimari",
    tagline: "Bar & Guesthouse Register",
    stack: [
      "Next.js 16",
      "React",
      "Typescript",
      "Tailwind CSS",
      "shadcn/ui",
      "PostgreSQL",
      "Prisma 7",
      "BetterAuth",
      "next-intl",
      "Dexie",
      "Supabase",
      "Vercel",
      "Vitest",
      "Playwright",
    ],
    summary:
      "A phone-first app that replaces the paper registers of bars and guesthouses. It installs like an app and keeps working with no signal.",
    desc: "Cungimari is a progressive web app that takes over the paper registers of bars and guesthouses. Owners get a dashboard of the money collected today, this week and this month (cash versus MoMo), a searchable register of every guest and drink sale with Excel and PDF export, a bank-style financial statement showing money in, money out and profit or loss, a debts list, and full stock control with deliveries and a daily count checked against the books.\nStaff get a simpler view for checking guests in and out, recording sales and payments, and receiving stock. They never see totals, reports or stock quantities. Everything keeps working offline: check-ins, sales and payments wait on the phone and are sent when the signal returns. The app speaks English, Kinyarwanda and French.\nNothing is ever deleted. The owner cancels a record with a reason and their password, so every record keeps its place and the audit trail stays honest. It is currently being deployed for a pilot with a four-room guesthouse.",
    impact: [
      "Owners see what was really collected and who still owes money, without trusting a notebook.",
      "Staff can work with no signal and nothing is lost: records sync as soon as the phone is back online.",
      "Staff never see totals or stock quantities, and the daily stock count is blind, so shortages show up in the books.",
      "No record is deleted. A cancelled sale or stay stays visible with its reason, so the books can always be checked.",
    ],
    url: "https://cungimari.eloishema.dev",
    screenshot: "/cungimari.png",
    shots: [{ src: "/cungimari.png", alt: "Cungimari owner dashboard" }],
  },
  {
    id: 3,
    slug: "dukundekawa",
    name: "Dukundekawa",
    tagline: "Musasa Coffee Cooperative",
    stack: [
      "Next.js 16",
      "Typescript",
      "MongoDB",
      "Cloudinary",
      "MailerSend",
      "NextAuth",
    ],
    summary:
      "The website of a Rwandan specialty coffee cooperative, with a CMS the team manages on its own.",
    desc: "Dukundekawa is the web presence of a Rwandan specialty coffee cooperative. It has a full CMS with a rich-text blog editor, comment moderation and SEO-optimized static page generation. Authentication is built on NextAuth.js with concurrent session limiting, role-based access control and a full password reset flow. Rate limiting and input sanitization are enforced on every API endpoint.",
    impact: [
      "Puts Rwanda's specialty coffee on the map with a professional, globally accessible platform.",
      "The cooperative manages its own blogs, products and comments with no developer needed.",
      "SEO helps the site rank in search engines and run smoothly on low-end mobile devices.",
      "Secure admin controls make sure only the right people can publish or moderate content.",
    ],
    url: "https://dukundekawa.rw",
    screenshot: "/dukundekawa.jpg",
    shots: [{ src: "/dukundekawa.jpg", alt: "Dukundekawa home page" }],
  },
  {
    id: 4,
    slug: "zone7",
    name: "Zone7.rw",
    tagline: "Real Estate Website",
    stack: ["Next.js", "Typescript", "MongoDB", "Cloudinary", "NextAuth"],
    summary:
      "A real estate platform for the Rwandan market. Browse, filter and inquire about properties to buy or rent.",
    desc: "Zone7 is a real estate platform built for the Rwandan property market. It has authentication, role-based access control (User, Broker, Admin) and cloud image management through Cloudinary.\nProperty listings, user interests and inquiries are handled by a structured REST API backed by MongoDB.",
    impact: [
      "Rwandans can browse, filter and inquire about properties to buy or rent, all in one place.",
      "Brokers and admins get a dashboard to manage listings, users and inquiries without technical skills.",
      "Email notifications keep buyers and agents in the loop without manual follow-ups.",
    ],
    url: "https://zone7.rw",
    screenshot: "/zone7.jpg",
    shots: [{ src: "/zone7.jpg", alt: "Zone7.rw home page" }],
  },
  {
    id: 5,
    slug: "wedding",
    name: "Wedding",
    tagline: "Guest Photo Sharing",
    stack: ["Next.js", "Typescript", "Cloudflare R2", "Vercel"],
    summary:
      "Guests scan a QR code, upload photos and videos from their phones and watch a live gallery. No app to install.",
    desc: "Wedding Photos is a mobile-first web app for collecting every guest's photos and videos in one place. Guests scan a QR code placed on the tables, open the page in their phone's browser and upload straight away. The gallery updates on its own while people are browsing, so photos appear as the day goes on.\nImages get automatic thumbnails so the gallery loads fast, and every original can be downloaded in full quality. It accepts common photo and video formats, up to 300MB per file, and everything is stored in Cloudflare R2. Changing the couple's names and the background photo is a one-line edit, so the same app can be reused for any wedding.",
    impact: [
      "The couple ends up with the photos and videos from every guest's point of view in a single gallery.",
      "Guests need nothing but their phone's camera: scan, choose files, upload.",
      "Originals are kept and can be downloaded at full quality, not only compressed copies.",
    ],
    url: "https://wedding.eloishema.dev",
    screenshot: "/wedding.png",
    shots: [{ src: "/wedding.png", alt: "Wedding Photos gallery" }],
  },
  {
    id: 6,
    slug: "next-project",
    name: "Next Project",
    tagline: "Work in Progress",
    stack: [],
    summary: "Something new is in the works.",
    desc: "Something new is in the works.",
    url: "#",
    screenshot: "/soon.jpg",
    shots: [],
    comingSoon: true,
  },
];

export const CONTACT_LINKS: ContactLink[] = [
  {
    label: "Email",
    href: "mailto:build@eloishema.dev",
    tech: "email",
    display: "build@eloishema.dev",
  },
  {
    label: "GitHub",
    href: "https://github.com/Eloi-Shema",
    tech: "github",
    display: "github.com/Eloi-Shema",
  },
];
