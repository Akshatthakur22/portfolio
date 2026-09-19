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
  aliasNote: "Hey, I’m Akshat Thakur, a software developer building full-stack and backend systems.",
  role: "Software Developer & Full-Stack Engineer",
  location: "Indore, MP, India",
  email: "akshatthakur22@gmail.com",
  phone: "+91 9755533614",
} as const;

export const about = {
  greeting: "hey, nice to meet you!",
  bio: "I’m a Computer Science student and software developer from Indore, India. I enjoy building thoughtful digital products, learning by building, and turning ideas into things that actually work. Currently exploring full-stack development, AI, and product engineering.",
} as const;

/** The plain-text description. */
export const aboutPlain = `${about.greeting} ${about.bio}`;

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

const allNavigation: readonly SiteLink[] = [
  { label: "build", href: "/build" },
  { label: "writing", href: "/writing" },
  { label: "listening", href: "/listening" },
  { label: "pictures", href: "/pictures" },
];

export const navigation: readonly SiteLink[] = allNavigation;

export const profileLinks: readonly SiteLink[] = [
  { label: "GitHub", href: "https://github.com/Akshatthakur22", preview: "/images/previews/github.jpg" },
  { label: "X (Twitter)", href: "https://x.com/akshatt66612958", preview: "/images/previews/x.jpg" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/akshatthakur22/",
    preview: "/images/previews/linkedin.jpg",
  },
  { label: "Email", href: "mailto:akshatthakur22@gmail.com" },
];

/** Public Spotify source; swapping the playlist only requires changing this URL. */
export const spotify = {
  playlistUrl: "https://open.spotify.com/playlist/16OkASE0kyvjir39bxDYMN?si=WBRymbAFTS2c5lh8AHXSQA",
  embedUrl: "https://open.spotify.com/embed/playlist/16OkASE0kyvjir39bxDYMN?utm_source=generator",
  title: "Akshat’s listening rotation",
} as const;

/** The non-work bits. Kept personal, witty, and authentic. */
export const lifeSections: readonly LifeSection[] = [
  {
    title: "Building things",
    eyebrow: "The itch to create",
    note: "I have a hard time leaving ideas sitting in a notes app. When an everyday friction annoys me or an exciting idea strikes, my instinct is to open an editor and hack together a tool that works. Turning random thoughts into working products is my absolute favorite pastime.",
    link: { label: "Check out what I’ve built", href: "/build" },
  },
  {
    title: "Art & sketching",
    eyebrow: "First love & canvas",
    note: "Long before I wrote a single line of code, I spent years filling sketchbooks with pencils, watercolors, and random drawings. For me, interface craft, typography, and visual polish are just digital art with a much better undo button.",
  },
  {
    title: "Cricket & sports",
    eyebrow: "Pitch & courts",
    note: "Unapologetically a cricket romantic at heart — I can debate field placements, bowling spells, and match tactics for hours. When I’m not glued to a match, you’ll catch me on a badminton court, shooting hoops in basketball, or plotting moves in chess.",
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
    note: "I love digging until I hit the physics of how things actually tick under the hood. Explored academic research by presenting a paper at ICSEE 2024 (MANIT Bhopal) on sustainable energy and diving into quantum hardware bottlenecks just to see what’s possible.",
    link: { label: "Read the research", href: "/writing" },
  },
];

/**
 * Newest first. The grid alternates two wide tiles with three narrow ones on a
 * five-tile cycle, so the order here also decides which photographs get the
 * large slots — worth a look after adding any.
 */
export const photos: readonly Photo[] = [
  {
    src: "/images/1.jpg",
    alt: "Akshat presenting research from the podium at the ICSEE 2024 conference",
    width: 1536,
    height: 1024,
  },
  {
    src: "/images/14.jpg",
    alt: "Live demo and pitch of focal.ai on the projector screen for hackathon judges",
    width: 1280,
    height: 960,
  },
  {
    src: "/images/3.jpg",
    alt: "A packed auditorium of student builders and developers attending a tech conference",
    width: 2226,
    height: 1670,
  },
  {
    src: "/images/11.jpg",
    alt: "Hackathon team huddled around a screen debugging and reviewing code",
    width: 1600,
    height: 1059,
  },
  {
    src: "/images/10.jpg",
    alt: "HackWave computer lab with teams coding and mentors reviewing projects",
    width: 2226,
    height: 1670,
  },
  {
    src: "/images/13.jpg",
    alt: "Hackathon teammates seated at the workbench with laptops open",
    width: 1600,
    height: 1059,
  },
  {
    src: "/images/2.jpg",
    alt: "Team 7 hackathon crew collaborating with workstations and laptops",
    width: 2226,
    height: 1670,
  },
  {
    src: "/images/5.jpg",
    alt: "A vibrant community of student developers celebrating together after a hackathon",
    width: 1296,
    height: 864,
  },
  {
    src: "/images/12.jpg",
    alt: "Brainstorming and sketching architecture on paper during a hackathon sprint",
    width: 1600,
    height: 1059,
  },
  {
    src: "/images/4.jpg",
    alt: "Organizers and participants gathered at the Shardeum Proof of Community lab meetup",
    width: 919,
    height: 683,
  },
  {
    src: "/images/15.jpg",
    alt: "Late-night coffee break with hackathon teammates taking a breather",
    width: 1279,
    height: 847,
  },
  {
    src: "/images/6.jpg",
    alt: "Akshat outdoors under warm cafe patio lights during an evening meetup",
    width: 3024,
    height: 4032,
  },
  {
    src: "/images/7.jpg",
    alt: "Akshat beside lush greenery and an arched mirror in the courtyard",
    width: 3120,
    height: 4160,
  },
  {
    src: "/images/8.jpg",
    alt: "Akshat in the cafe lounge with holiday installations",
    width: 768,
    height: 1024,
  },
  {
    src: "/images/9.jpg",
    alt: "Studio black and white portrait headshot",
    width: 960,
    height: 1200,
  },
  {
    src: "/images/vibe-with-hermes.jpg",
    alt: "The room setup for Vibe With Hermes Agent workshop under the Never Stop Building wall art",
    width: 1800,
    height: 1202,
  },
];

/**
 * The four photographs on the home page.
 *
 * Declared outright rather than looked up in `photos`, picked for contrast:
 * a stage presentation, a packed hall of builders, a team hacking at a table,
 * and a large celebratory community group.
 */
export const stripPhotos: readonly Photo[] = [
  {
    src: "/images/1.jpg",
    alt: "Akshat presenting from the podium at ICSEE 2024",
    width: 1536,
    height: 1024,
  },
  {
    src: "/images/3.jpg",
    alt: "A packed auditorium of student builders attending a tech event",
    width: 2226,
    height: 1670,
  },
  {
    src: "/images/13.jpg",
    alt: "Hackathon teammates seated at the workbench with laptops open",
    width: 1600,
    height: 1059,
  },
  {
    src: "/images/5.jpg",
    alt: "A large group of student builders gathered after an event",
    width: 1296,
    height: 864,
  },
];

