/** Homepage search and sharing metadata. Other routes keep their unique copy beside the page. */

import { site } from './site';

export interface PageMetadata {
  title: string;
  description: string;
}

/**
 * Homepage metadata
 */
export const homeMetadata: PageMetadata = {
  title: `${site.fullName} | Software Developer in Indore`,
  description: "Akshat Thakur is a software developer in Indore, India. Explore his full-stack projects, including MailMyCertificate, SafeExam, EasyDocs, and MacVoice, experience, and technical research.",
};

