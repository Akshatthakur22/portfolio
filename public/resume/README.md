# Resume Files

This directory contains your resume in downloadable formats.

## Files

- `Akshat-Thakur-Resume.pdf` - Your main resume (PDF format)

## Instructions

To add or update your resume:

1. Place your PDF file in this directory as `Akshat-Thakur-Resume.pdf`
2. The resume will be automatically linked from your portfolio
3. The component will be available throughout your site

## About the Component

The `ResumeDownload` component provides a styled download link for your resume.

### Usage

**Inline (in a list):**
```astro
<ResumeDownload showInline={true} />
```

**As a section:**
```astro
<ResumeDownload 
  title="Get my Resume"
  description="Download my latest resume"
/>
```
