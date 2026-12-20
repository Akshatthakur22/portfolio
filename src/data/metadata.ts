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
  description: "Akshat Thakur builds software people use: MailMyCertificate (4.5K active users, July to December 2026), SafeExam and MacVoice. See the work, resume and contact details.",
};

