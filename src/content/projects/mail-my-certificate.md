---
title: "MailMyCertificate"
org: "gfg-cdgi"
descriptor: "Next.js, TypeScript, pdf-lib, Web Workers, Flask"
summary: "Free, open-source tool that makes certificates in bulk in your browser and emails them through your own Gmail. 4.5K active users since July 2026."
year: "2025"
order: 1
category: "system"
featured: true
href: "https://mailmycertificate.tech/"
links:
  - label: "Code on GitHub"
    href: "https://github.com/Akshatthakur22/MailMyCertificate"
---

## Why I built it

A college club needed certificates for more than 300 participants, so I wrote a Python script overnight. Other organisers had the same problem, so I rebuilt it as a product anyone can use.

It is free, open source under the MIT licence, and needs no account.

## What it does

- Upload a PNG or JPG certificate design.
- Add names from a CSV file or a public Google Sheet, up to 400 rows per batch.
- Drag each field to its place on the design.
- Make all the PDFs, then download them or email them through your own Gmail.
- Retry any emails that failed.

## How it works

- **PDFs are made in the browser** with pdf-lib, not on a server.
- **Up to 150 certificates** are made on the main thread, with regular pauses so the page stays responsive.
- **More than 150** are shared between 2 to 6 Web Workers, depending on the device.
- **Each finished PDF is saved** in the browser's own database, IndexedDB.
- **A small Flask API on Vercel** handles Google sign-in, Gmail sending and Google Sheets import.

Design files and certificates are made and kept in the browser. Data goes to the server only for things that need it, such as importing a Google Sheet, sending email, or turning on public certificate verification.

## Who uses it

**Google Analytics, 1 July to 20 December 2026**

- 4.5K active users, with 3m 08s average engagement
- 2.2K users came from Google search
- 2.7K users opened the certificate tool

**Google Analytics, 1 August to 20 December 2026**

- 413 users came from ChatGPT

**Google Search Console, 19 September to 18 December 2026**

- 2.05K clicks and 45.8K impressions
- 4.5% click-through rate, average position 7.6
