import { resume } from "./resume";

export type SiteLink = {
  label: string;
  href: string;
  /**
   * Screenshot shown while hovering the link, relative to `public/`.
   * A link whose file is not there simply has no preview — see index.astro,
   * which checks the disk rather than trusting this to be accurate.
   */
  preview?: string;
};

export type Photo = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type LifeSection = {
  title: string;
  eyebrow: string;
  note: string;
  /** Optional outbound link. The card renders without one when absent. */
  link?: SiteLink;
};

export const site = {
  name: "Akshat",
  /** The wordmark expands from `name` to this on hover. */
  fullName: "Akshat Thakur",
  url: "https://akshatt.in",
  description: "Official portfolio of Akshat Thakur, a software developer and full-stack engineer in Indore, India.",
  aliasNote: "Hey, I'm Akshat Thakur, a software developer in Indore.",
  role: "Software Developer & Full-Stack Engineer",
  location: "Indore, MP, India",
  email: "thakurakshat013@gmail.com",
  phone: "+91 9755533614",
} as const;

/** The first screen of the home page. */
export const hero = {
  greeting: "Hey, I’m Akshat Thakur.",
  headline: "I build software people actually use.",
  intro: "I’m a final-year computer science student in Indore, India. I find everyday problems and build software that fixes them.",
  /** Change this one line when your availability changes. */
  availability: "Available full-time from 5 January 2027. Open to remote work and relocation.",
} as const;

/**
 * Which page-heading treatment is live, site-wide.
 *
 * - `"a"` — headings keep their usual size, icons scale down to the caps.
 * - `"b"` — icons lead at 3× and the headings grow to meet them.
 *
 * Compare them side by side at /pixel-head-lab. Changing this one value swaps
 * every page heading at once, which is the point of it living here rather than
 * being spelled out four times.
 */
export const headingVariant: "a" | "b" = "b";

export type NavItem = {
  label: string;
  href: string;
  /** Other sections that live under this item, so it stays highlighted there. */
  covers?: readonly string[];
};

export const navigation: readonly NavItem[] = [
  { label: "Work", href: "/build" },
  { label: "About", href: "/about", covers: ["/writing", "/listening", "/pictures", "/life"] },
  ...(resume.available ? [{ label: "Resume", href: resume.page }] : []),
  { label: "Contact", href: "/#contact" },
];

export const profileLinks: readonly SiteLink[] = [
  { label: "GitHub", href: "https://github.com/Akshatthakur22", preview: "/images/previews/github.jpg" },
  { label: "X (Twitter)", href: "https://x.com/akshatt_in", preview: "/images/previews/x.jpg" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/akshatthakur22/",
    preview: "/images/previews/linkedin.jpg",
  },
  { label: "Product Hunt", href: "https://www.producthunt.com/@akshat_thakur3" },
  { label: "Peerlist", href: "https://peerlist.io/akshatthakur22" },
  { label: "Email", href: "mailto:thakurakshat013@gmail.com" },
];

/** Public Spotify source; swapping the playlist only requires changing this URL. */
export const spotify = {
  playlistUrl: "https://open.spotify.com/playlist/16OkASE0kyvjir39bxDYMN?si=WBRymbAFTS2c5lh8AHXSQA",
  embedUrl: "https://open.spotify.com/embed/playlist/16OkASE0kyvjir39bxDYMN?utm_source=generator",
  title: "Akshat's listening rotation",
} as const;

/** The non-work bits. Kept personal, witty, and authentic. */
export const lifeSections: readonly LifeSection[] = [
  {
    title: "Building things",
    eyebrow: "The itch to create",
    note: "I have a hard time leaving ideas sitting in a notes app. When an everyday friction annoys me or an exciting idea strikes, my instinct is to open an editor and hack together a tool that works. Turning random thoughts into working products is my absolute favorite pastime.",
    link: { label: "Check out what I've built", href: "/build" },
  },
  {
    title: "Art & sketching",
    eyebrow: "First love & canvas",
    note: "Long before I wrote a single line of code, I spent years filling sketchbooks with pencils, watercolors, and random drawings. For me, interface craft, typography, and visual polish are just digital art with a much better undo button.",
  },
  {
    title: "Cricket & sports",
    eyebrow: "Pitch & courts",
    note: "Unapologetically a cricket romantic at heart — I can debate field placements, bowling spells, and match tactics for hours. When I'm not glued to a match, you'll catch me on a badminton court, shooting hoops in basketball, or plotting moves in chess.",
  },
  {
    title: "Classic comedies",
    eyebrow: "Peak Bollywood OG",
    note: "Hardcore Bollywood buff with an unhealthy ability to quote Hera Pheri, Hungama, Hulchul, Bhool Bhulaiyaa, and Garam Masala in daily life. 2000s Priyadarshan comedies are my absolute comfort zone and peak storytelling.",
  },
  {
    title: "Food & cravings",
    eyebrow: "Indori by birth",
    note: "Being from Indore, having high culinary standards is basically a civic duty. My daily problem-solving efficiency is directly fueled by steaming poha-sev, midnight Sarafa street-food runs, and chai with friends. Life is too short for bland food.",
  },
  {
    title: "Curiosity & research",
    eyebrow: "First-principles thinking",
    note: "I love digging until I hit the physics of how things actually tick under the hood. Explored academic research by presenting a paper at ICSEE 2024 (MANIT Bhopal) on sustainable energy and diving into quantum hardware bottlenecks just to see what's possible.",
    link: { label: "Read the research", href: "/writing" },
  },
];

/**
 * All photography used throughout the site. Ordered newest first.
 * Includes comprehensive alt text for accessibility and SEO.
 */
export const photos: readonly Photo[] = [
  {
    src: "/images/1.jpg",
    alt: "Akshat Thakur and a co-presenter at the ICSEE 2024 podium (MANIT Bhopal), presenting a paper on AI and sustainable energy",
    width: 1536,
    height: 1024,
  },
  {
    src: "/images/14.jpg",
    alt: "HackWave hackathon: Live demo and pitch of focal.ai project displayed on the projector screen for judges evaluation",
    width: 1280,
    height: 960,
  },
  {
    src: "/images/3.jpg",
    alt: "Packed auditorium with hundreds of student developers and builders attending a technology conference",
    width: 2226,
    height: 1670,
  },
  {
    src: "/images/11.jpg",
    alt: "Hackathon team huddled around laptop screens debugging code during 36-hour development sprint",
    width: 1600,
    height: 1059,
  },
  {
    src: "/images/10.jpg",
    alt: "HackWave computer lab full of teams coding at workstations with mentors reviewing technical projects",
    width: 2226,
    height: 1670,
  },
  {
    src: "/images/13.jpg",
    alt: "Hackathon teammates seated together at workbench with open laptops during collaborative coding session",
    width: 1600,
    height: 1059,
  },
  {
    src: "/images/2.jpg",
    alt: "Team 7 hackathon crew collaborating with multiple workstations, laptops, and coffee during marathon development",
    width: 2226,
    height: 1670,
  },
  {
    src: "/images/5.jpg",
    alt: "Large vibrant community of student developers and builders celebrating together after successful hackathon",
    width: 1296,
    height: 864,
  },
  {
    src: "/images/12.jpg",
    alt: "Brainstorming session with hackathon team sketching architecture diagrams and system design on whiteboard",
    width: 1600,
    height: 1059,
  },
  {
    src: "/images/4.jpg",
    alt: "Organizers and participants gathered at Shardeum Proof of Community lab meetup event",
    width: 919,
    height: 683,
  },
  {
    src: "/images/15.jpg",
    alt: "Late-night coffee break with hackathon teammates taking a rest during intensive 36-hour sprint",
    width: 1279,
    height: 847,
  },
  {
    src: "/images/6.jpg",
    alt: "Akshat Thakur and a fellow attendee posing at a hackathon event photo backdrop",
    width: 3024,
    height: 4032,
  },
  {
    src: "/images/7.jpg",
    alt: "Akshat Thakur with fellow attendees outside the Maulana Azad National Institute of Technology in Bhopal",
    width: 3120,
    height: 4160,
  },
  {
    src: "/images/8.jpg",
    alt: "Conference attendees gathered on stage at ICSEE 2024 after the sustainable energy event",
    width: 768,
    height: 1024,
  },
  {
    src: "/images/9.jpg",
    alt: "Akshat Thakur presenting at the podium during ICSEE 2024 in front of the conference audience",
    width: 960,
    height: 1200,
  },
  {
    src: "/images/16.png",
    alt: "Student developers collaborating and networking at technology conference or community event",
    width: 1444,
    height: 898,
  },
  {
    src: "/images/17.png",
    alt: "Akshat Thakur's conference and hackathon badges, including ICSEE 2024, HackWave, Robo-Soccer, and E-Summit Indore",
    width: 2226,
    height: 1670,
  },
  {
    src: "/images/18.jpg",
    alt: "Akshat Thakur seated with fellow delegates in formal blazers and event badges in a conference lobby",
    width: 1279,
    height: 847,
  },
  {
    src: "/images/19.jpg",
    alt: "Akshat Thakur standing among a packed auditorium of suited student delegates at a conference session",
    width: 762,
    height: 510,
  },
];

/**
 * The four featured photographs displayed on the About page.
 * Picked for visual contrast: stage presentation, packed auditorium, team at work, community celebration.
 * Includes comprehensive alt text for accessibility and search engine discoverability.
 */
export const stripPhotos: readonly Photo[] = [
  {
    src: "/images/1.jpg",
    alt: "Akshat Thakur and a co-presenter at the ICSEE 2024 podium, presenting a paper on AI and sustainable energy",
    width: 800,
    height: 533,
  },
  {
    src: "/images/3.jpg",
    alt: "Packed auditorium of student developers attending technology conference event",
    width: 800,
    height: 600,
  },
  {
    src: "/images/13.jpg",
    alt: "Hackathon team members seated at workbench with laptops during coding session",
    width: 800,
    height: 530,
  },
  {
    src: "/images/5.jpg",
    alt: "Large group of student developers gathered together celebrating after hackathon event",
    width: 800,
    height: 533,
  },
];
