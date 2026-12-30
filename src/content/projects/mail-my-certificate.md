---
title: "MailMyCertificate"
org: "gfg-cdgi"
descriptor: "Next.js, TypeScript, pdf-lib, Web Workers, Flask"
summary: "Free, open-source tool that makes certificates in bulk in your browser and emails them through your own Gmail. 4.8K active users since July 2026 and 33 stars on GitHub."
year: "2025"
order: 1
category: "system"
featured: true
href: "https://mailmycertificate.tech/"
links:
  - label: "Code on GitHub"
    href: "https://github.com/Akshatthakur22/MailMyCertificate"
---

## The problem

A college club needed certificates for more than 300 participants. Typing each name by hand would have taken far too long, so I wrote a Python script overnight that filled them in.

Other organisers had the same problem, but a script only helps people who can run one. So I rebuilt it as a website anyone can use.

## What I built

You upload a certificate design, add a list of names, drag each field into place, and get a finished PDF for every person. You can download them all, or email them from your own Gmail.

<figure>
  <picture>
    <source srcset="/images/work/mailmycertificate.webp" type="image/webp" />
    <img src="/images/work/mailmycertificate.jpg" alt="The MailMyCertificate editor, with a name field being placed on a certificate design" width="1120" height="664" loading="lazy" decoding="async" />
  </picture>
  <figcaption>Placing the name field on a certificate.</figcaption>
</figure>

It is free, open source under the MIT licence, and needs no account. A batch can have up to 400 people.

## How it works

<ol class="flow">
  <li><strong>Design and names</strong> PNG or JPG, plus a CSV file or public Google Sheet</li>
  <li><strong>PDFs made in the browser</strong> with pdf-lib</li>
  <li><strong>Saved in the browser</strong> in IndexedDB</li>
  <li><strong>Download or email</strong> email goes through a small Flask API to Gmail</li>
</ol>

The PDFs are made on the user's own computer, not on my server. That keeps the server small, which helps keep the tool free.

Data goes to the server only for the steps that need it: importing a Google Sheet, sending email, or turning on public certificate verification.

## The hardest problem

Making hundreds of PDFs in a browser can freeze the page. A browser tab does most of its work on one main thread. While that thread is busy, buttons and progress bars stop responding.

I handle it in two ways:

- **Up to 150 certificates:** they are made on the main thread, with a short pause after every second one so the page can respond. This avoids the cost of starting extra workers for a small job.
- **More than 150:** the work is shared between 2 to 6 Web Workers, which run in the background. The number depends on the device, and stops at 6 to limit memory use. If the workers fail to start, the app goes back to the first method.

Each PDF is saved as soon as it is ready, so finished files do not all have to sit in the page's memory. If one certificate fails, it is marked as failed and the rest carry on. Failed emails can be retried too.

## Results

**Google Analytics, 1 July to 30 December 2026**

- 4.8K active users, with 3m 03s average engagement
- 2.8K users opened the certificate tool

**Google Analytics, 1 July to 20 December 2026**

- 2.2K users came from Google search

**Google Analytics, 1 August to 20 December 2026**

- 413 users came from ChatGPT

**GitHub, 30 December 2026**

- 33 stars on the repository

**Google Search Console, 19 September to 18 December 2026**

- 2.05K clicks and 45.8K impressions
- 4.5% click-through rate, average position 7.6

## What I'd do differently

I would test the large-batch path as carefully as the small one. They are separate pieces of code, and I missed two bugs because of that kind of gap:

- If you refresh during a batch, it starts again instead of offering to continue.
- In batches over 150, optional verification QR codes are left out without an error.

I have written a fix for both. Next time I would write one set of tests and run it against both paths from the start.
