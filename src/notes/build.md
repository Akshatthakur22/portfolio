<!--
  The Build page, written as a note.

  This file is the page. Headings, nesting, bold and links render exactly as
  written, so it can be edited in Obsidian and pasted back whole — no card
  schema to satisfy, no fields to keep in sync.
-->

<h2 id="products-and-systems">Products & Systems</h2>

I build software and backend architectures to solve real operational problems—focusing on performance, reliability, and understanding real-world constraints.

### <span class="note__heading-wrapper"><a href="https://mailmycertificate.tech/" data-preview="/images/previews/projects/mailmycertificate.jpg">MailMyCertificate</a><span class="note__heading-date">October 2025 – Present</span> <span style="font-size: 0.85em;">🟢 Live</span></span>

- Built a certificate automation platform that automates generation and distribution of certificates at scale.
- **Google Analytics 4 (July 1–November 24, 2026)**: ~3.6K active users, ~3.6K new users, 3m 15s average engagement per active user, and 95K events. Google organic brought ~1.7K active users; ChatGPT referrals brought 368.
- **Google Search Console (July 1–October 30, 2026)**: 1.53K clicks, 32.1K impressions, 4.8% CTR, average position 9.
- Dynamic template editor with coordinate-based field mapping for highly customizable certificate layouts.
- Bulk certificate generation and secure email delivery via Gmail OAuth; server-side PDF generation for reliability.
- Local-first architecture with IndexedDB for responsive, offline-capable client-side data management.
- **Stack**: Next.js, FastAPI, Google OAuth, IndexedDB, Python

### <span class="note__heading-wrapper"><a href="https://safexam.in/" data-preview="/images/previews/projects/safexam.jpg">SafeExam.in</a><span class="note__heading-date">February 2026 – Present</span> <span style="font-size: 0.85em;">🟢 Live</span></span>

- Developed a browser-based examination platform for institutional assessments.
- Real usage: ~50–60 students per regular test; 7–8 institutional assessments conducted; college-allocated budget ₹20,000
- Implemented browser activity monitoring (tab switching, focus loss) and asynchronous autosave for network resilience.
- **Learning from production**: A 150+ concurrent student deployment exposed database connection-pool limitations. This incident taught me that architecture decisions matter more than feature velocity, and that real usage patterns expose assumptions faster than any test can.
- **Stack**: Next.js, FastAPI, PostgreSQL

### <span class="note__heading-wrapper"><a href="https://github.com/Akshatthakur22">Rzult</a><span class="note__heading-date">January 2024 – February 2024</span> <span style="font-size: 0.85em;">⚪ Archived</span></span>

- Developed an automated result retrieval system to solve repetitive university portal workflows.
- OCR-based CAPTCHA recognition using OpenCV and ONNX Runtime; multithreaded concurrent processing.
- Current usage: Active with one faculty member; system designed for 300+ concurrent requests.
- Processing capacity: 300+ student results retrieved in ~45 seconds.
- **Why archived**: University portal changed; rather than chase UI changes, I documented the learning about concurrent architecture.
- **Stack**: Python, OpenCV, ONNX Runtime, Multithreading

### <span class="note__heading-wrapper"><a href="https://priyasarvutthan.org/" data-preview="/images/previews/projects/priyasarv.jpg">Priya Sarv Utthan Seva Sansthan</a><span class="note__heading-date">December 2025 – Present (Freelance Client)</span> <span style="font-size: 0.85em;">🟢 Live</span></span>

- Built full-stack production website for a real non-profit organization.
- Real usage: **382 active users** (GA4: Feb 1–Sep 21, 2026); 380 new users; 2m 07s average engagement; 7 months in production
- Full-stack implementation across frontend, backend, database, deployment, and ongoing maintenance.
- Razorpay payment integration for secure online donations; volunteer onboarding workflows; admin dashboard for non-technical staff.
- This project demonstrated the full scope of software delivery: discovery, design, implementation, deployment, and long-term maintenance.
- **Stack**: Next.js, Node.js/Express, PostgreSQL, Razorpay, Vercel

### <span class="note__heading-wrapper"><a href="https://easydocs.akshatt.in/">EasyDocs</a><span class="note__heading-date">2026 – Present</span> <span style="font-size: 0.85em;">🟢 Live</span></span>

- Local-first batch document generation using PDF, image (PNG/JPG), and Word (DOC/DOCX) templates; exports personalized PDFs individually, as a combined PDF, or in a ZIP.
- Imports CSV, XLS, XLSX, and XLSM spreadsheets; drag fields into position and set page, size, color, and alignment.
- Templates, recipient rows, mappings, and outputs stay in browser IndexedDB; DOC/DOCX conversion can alter layout. No direct Google Sheets integration or dedicated signature workflow is documented; PDF overlays currently support Latin text only.
- **Stack**: Next.js, TypeScript, IndexedDB, pdf-lib, LibreOffice WebAssembly

### <span class="note__heading-wrapper"><a href="https://macvoice.akshatt.in/">MacVoice</a><span class="note__heading-date">2026 – Present</span> <span style="font-size: 0.85em;">🟢 Available</span></span>

- Free, offline-first voice typing for macOS: press **Control + Option + Space**, speak in any app, and MacVoice types cleaned-up text at the cursor as you go.
- **Polished** mode removes fillers and repeated words, handles spoken formatting commands, and adapts typing for chat apps and Terminal. **Verbatim** mode types speech without cleanup.
- Uses Apple's on-device SpeechAnalyzer and Quartz keyboard events. Audio stays on the Mac, the clipboard is untouched, and there is no account or transcript history.
- Download available for Apple Silicon Macs running macOS 26+; microphone and Accessibility permissions are required.
- **Stack**: Swift, AppKit, Apple SpeechAnalyzer, Quartz
- **Portfolio case study**: [MacVoice implementation notes](/build/mac-voice)

<h2 id="explorations-and-technical-work">Explorations & Technical Work</h2>

### <span class="note__heading-wrapper"><a href="https://github.com/Akshatthakur22/FormSense_AI">FormSense AI</a><span class="note__heading-date">Ongoing</span> <span style="font-size: 0.85em;">🟡 In Progress</span></span>

- Chrome extension for AI-assisted form filling using classification and heuristic detection.
- Stack: FastAPI, ML classification (TF-IDF, logistic regression), ONNX
- Exploration in integrating on-device ML with browser automation.

### <span class="note__heading-wrapper"><a href="https://calcuzy.app/" data-preview="/images/previews/projects/calcuzy.jpg">Calcuzy.app</a><span class="note__heading-date">January 2026 – Present</span> <span style="font-size: 0.85em;">🟢 Live</span></span>

- Browser-based utility platform offering ~37 lightweight client-side tools (unit converters, dev tools, cryptography, text utilities).
- Zero-login approach; all computation happens client-side for privacy and speed.
- Rapid experiment in product distribution, SEO, and tool discoverability.
- **Stack**: Next.js, TypeScript, Tailwind CSS

### <span class="note__heading-wrapper"><a href="https://cassette-share.vercel.app/" data-preview="/images/previews/projects/cassette.jpg">Cassette</a><span class="note__heading-date">August 2026 – Present</span> <span style="font-size: 0.85em;">🟢 Live</span></span>

- Live audio and media sharing platform with real-time peer-to-peer streaming and community features.
- P2P architecture for low-latency broadcasting; persistent archive with on-demand playback.
- Creator analytics, monetization tools, and multi-platform support (web, iOS, Android).
- **Stack**: Node.js, TypeScript, React/React Native, WebRTC, AWS S3, PostgreSQL, Redis

### Other Experiments

**L8r** — Task scheduling tool
**IPO Tracker** — Stock market data exploration

<h2 id="community-and-leadership">Community & Leadership</h2>

### <span class="note__heading-wrapper"><a href="https://github.com/Akshatthakur22">GFG Student Chapter (CDGI)</a><span class="note__heading-date">September 2025 – Present</span></span>

- Technical Head leading workshops, hackathons, and coding events.
- Delivered hands-on sessions on system design, Git workflows, and cloud deployment.
- **Connection to work**: MailMyCertificate and SafeExam originated from operational problems identified through GFG events.

### <span class="note__heading-wrapper"><a href="https://github.com/Akshatthakur22">Google Student Ambassador</a><span class="note__heading-date">2026 (Official Appointment)</span></span>

- Selected to represent Google developer technologies and support student developer communities.

### <span class="note__heading-wrapper"><a href="https://github.com/Akshatthakur22">ICSEE 2024 Research Presenter</a><span class="note__heading-date">February 2024 (MANIT Bhopal)</span></span>

- Presented research paper on AI-assisted sustainable energy optimization systems.
- Topic: Predictive data-driven architectures for renewable energy grids.
- Publication: International Conference on Sustainable Energy Engineering

### <span class="note__heading-wrapper"><a href="https://github.com/Akshatthakur22">HackWave 36-Hour National Hackathon</a><span class="note__heading-date">April 2024</span> <span style="font-size: 0.85em;">🔵 Hackathon</span></span>

- Collaborated with team (Tech Titans) to design and develop working solutions under sprint constraints.
- Rapidly architected full-stack features and integrated APIs within 36-hour window.

<h2 id="skills-and-context">Technical Skills & Background</h2>

- **Languages**: Python, JavaScript, TypeScript
- **Frameworks & Libraries**: Next.js, FastAPI, Flask, OpenCV
- **Databases**: PostgreSQL, MySQL
- **Tools & Platforms**: Git, Vercel, Google Workspace Admin
- **Education**: B.Tech in Computer Science & Engineering (RGPV / CDGI Indore), CGPA: 7.68 / 10.0
- **Relevant Coursework**: Data Structures & Algorithms, Operating Systems, Database Management Systems, Computer Networks, Software Engineering
- **Professional Development**: Google Student Ambassador (2026), AWS Solutions Architecture Job Simulation (Jan 2026), IIT Bombay Spoken Tutorial Python & Git (Score: 90%), GDSC Generative AI Study Jams (2025)
