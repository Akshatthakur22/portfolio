/**
 * Resume data configuration.
 * Central place to manage resume-related information.
 */

export const resumeData = {
  fileName: "Akshat-Thakur-Resume.pdf",
  filePath: "/resume/Akshat-Thakur-Resume.pdf",
  title: "Akshat Thakur Resume",
  description: "Download my resume with projects, experience, skills, and achievements",
  lastUpdated: "2026-09-22",
} as const;

export const downloadOptions = [
  {
    format: "PDF",
    href: resumeData.filePath,
    description: "Full resume with formatting",
  },
] as const;
