import { existsSync } from "node:fs";
import { join } from "node:path";

/**
 * The resume lives at public/resume.pdf. Every Resume link on the site checks
 * this flag at build time, so there is never a button that leads to a 404.
 */
export const resume = {
  /** The page with the preview and the download button. */
  page: "/resume",
  href: "/resume.pdf",
  /** The name the file gets in the visitor's downloads folder. */
  fileName: "Akshat_Thakur_Resume.pdf",
  available: existsSync(join(process.cwd(), "public", "resume.pdf")),
} as const;
