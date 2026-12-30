<!--
  The Build page, written as a note.

  This file is the page. Headings, nesting, bold and links render exactly as
  written, so it can be edited in Obsidian and pasted back whole — no card
  schema to satisfy, no fields to keep in sync.
-->

<h2 id="products-and-systems">Products & Systems</h2>

Products I have built, and who uses them.

### <span class="note__heading-wrapper"><a href="https://mailmycertificate.tech/" data-preview="/images/previews/projects/mailmycertificate.jpg">MailMyCertificate</a><span class="note__heading-date">October 2025 – Present</span> <span class="note__status">Live</span></span>

- **4.8K active users since July 2026** (Google Analytics, 1 July to 30 December 2026). 2.2K came from Google search by 20 December.
- 33 stars on GitHub.
- 2.05K clicks and 45.8K impressions on Google (Search Console, 19 September to 18 December 2026).
- Makes certificates in bulk and emails them through the organiser's own Gmail. Free, open source, no account.
- PDFs are made in the browser. Batches over 150 are shared between 2 to 6 Web Workers.
- **Stack**: Next.js, TypeScript, pdf-lib, IndexedDB, Flask
- **More**: [project page](/build/mail-my-certificate) · [code](https://github.com/Akshatthakur22/MailMyCertificate)

### <span class="note__heading-wrapper"><a href="https://safexam.in/" data-preview="/images/previews/projects/safexam.jpg">SafeExam</a><span class="note__heading-date">February 2026 – Present</span> <span class="note__status">Live</span></span>

- College-funded online exam platform, used for real Java and Python tests taken by my junior batches.
- 15 exams conducted so far, taken by 404 students (530 submissions), with up to 55 in one exam.
- Detects tab switches and focus loss, logs them for the teacher, and saves answers automatically.
- I load-tested it with up to 150 virtual students. The database connection pool ran out at about 90 concurrent requests.
- **Stack**: Next.js, FastAPI, PostgreSQL
- **More**: [project page](/build/safe-exam)

### <span class="note__heading-wrapper"><a href="https://macvoice.akshatt.in/">MacVoice</a><span class="note__heading-date">September 2026 – Present</span> <span class="note__status">Available</span></span>

- Free, offline-first voice typing for macOS: press **Option + Space**, speak in any app, and MacVoice types cleaned-up text at the cursor as you go.
- **Polished** mode removes fillers and repeated words, handles spoken formatting commands, and adapts typing for chat apps and Terminal. **Verbatim** mode types speech without cleanup.
- Uses Apple's on-device SpeechAnalyzer and Quartz keyboard events. Audio stays on the Mac, the clipboard is untouched, and there is no account or transcript history.
- Install with Homebrew: `brew install --cask akshatthakur22/tap/mac-voice`. Needs an Apple Silicon Mac with macOS 26+; microphone and Accessibility permissions are required.
- **Stack**: Swift, AppKit, Apple SpeechAnalyzer, Quartz
- **More**: [MacVoice notes](/build/mac-voice)

### <span class="note__heading-wrapper"><a href="https://priyasarvutthan.org/" data-preview="/images/previews/projects/priyasarv.jpg">Priya Sarv Utthan Seva Sansthan</a><span class="note__heading-date">December 2025 – Present (Freelance Client)</span> <span class="note__status">Live</span></span>

- Website for an NGO, with Razorpay donations, volunteer forms and an admin dashboard.
- 382 active users (Google Analytics, 1 February to 21 September 2026).
- **Stack**: Next.js, PostgreSQL, Razorpay

### <span class="note__heading-wrapper"><a href="https://easydocs.akshatt.in/">EasyDocs</a><span class="note__heading-date">2026 – Present</span> <span class="note__status">Live</span></span>

- Local-first batch document generation using PDF, image (PNG/JPG), and Word (DOC/DOCX) templates; exports personalized PDFs individually, as a combined PDF, or in a ZIP.
- Imports CSV, XLS, XLSX, and XLSM spreadsheets; drag fields into position and set page, size, color, and alignment.
- Templates, recipient rows, mappings, and outputs stay in browser IndexedDB; DOC/DOCX conversion can alter layout. No direct Google Sheets integration or dedicated signature workflow is documented; PDF overlays currently support Latin text only.
- **Stack**: Next.js, TypeScript, IndexedDB, pdf-lib, LibreOffice WebAssembly

<h2 id="explorations-and-technical-work">Other Projects</h2>

### <span class="note__heading-wrapper"><a href="/build/rzult">Rzult</a><span class="note__heading-date">February 2026 – Present</span> <span class="note__status note__status--progress">In progress</span></span>

- A desktop app that lets college faculty collect, search and compare semester results for a whole batch.
- A Rust job queue manages a Python worker. Results are stored in SQLite and can be exported as CSV or PDF.
- Working prototype. The college has approved funding to take it further.
- The first version, a Python pipeline from 2024, is archived.
- **Stack**: Rust, Tauri, React, TypeScript, Python, SQLite, ONNX Runtime

### <span class="note__heading-wrapper"><a href="https://cassette-kohl.vercel.app/" data-preview="/images/previews/projects/cassette.jpg">Cassette</a><span class="note__heading-date">August 2026 – Present</span> <span class="note__status">Live</span></span>

- A digital mixtape app. Pick YouTube tracks, record your voice, add handwritten notes, and share the tape with a link.
- **Stack**: Next.js, React, Prisma, PostgreSQL, Tailwind CSS
- **More**: [project page](/build/cassette) · [code](https://github.com/Akshatthakur22/Cassette)

### <span class="note__heading-wrapper"><a href="https://calcuzy.app/" data-preview="/images/previews/projects/calcuzy.jpg">Calcuzy</a><span class="note__heading-date">January 2026 – Present</span> <span class="note__status">Live</span></span>

- About 37 small browser tools, with no login.
- **Stack**: Next.js, TypeScript, Tailwind CSS

<h2 id="community-and-leadership">Community & Leadership</h2>

### <span class="note__heading-wrapper">GFG Student Chapter (CDGI)<span class="note__heading-date">September 2025 – July 2026</span></span>

- Technical Head. I led the technical side of workshops, hackathons and coding events.
- I helped teach system design, Git and deployment.

### <span class="note__heading-wrapper">Google Student Ambassador<span class="note__heading-date">July 2026 – November 2026</span></span>

- I promoted Gemini and AI tools through campus events and workshops.

### <span class="note__heading-wrapper">ICSEE 2024 Speaker<span class="note__heading-date">February 2024 (MANIT Bhopal)</span></span>

- Presented a co-authored paper on AI and sustainable energy. [Read the paper](/writing/sustainable-energy-ai).

### <span class="note__heading-wrapper">HackWave 36-Hour National Hackathon<span class="note__heading-date">April 2024</span> <span style="font-size: 0.85em;">🔵 Hackathon</span></span>

- Took part with my team, Tech Titans 2.

<h2 id="skills-and-context">Technical Skills & Background</h2>

- **Languages**: TypeScript, JavaScript, Python, Rust, SQL
- **Frameworks & Libraries**: React, Next.js, Tauri, Tailwind CSS, FastAPI, Flask, OpenCV, ONNX Runtime
- **Databases**: PostgreSQL, MySQL, SQLite, IndexedDB
- **Tools & Platforms**: Git, Vercel, Google Workspace Admin
- **Education**: B.Tech in Computer Science & Engineering (RGPV / CDGI Indore), CGPA: 7.68 / 10.0 (up to 6th semester)
- **Relevant Coursework**: Data Structures & Algorithms, Operating Systems, Database Management Systems, Computer Networks, Software Engineering
- **Professional Development**: Google Student Ambassador (Jul to Nov 2026), AWS Solutions Architecture Job Simulation (Jan 2026), IIT Bombay Spoken Tutorial Python & Git (Score: 90%), GDSC Generative AI Study Jams (2025)
