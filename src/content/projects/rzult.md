---
title: "Rzult"
org: "gfg-cdgi"
descriptor: "Rust, Tauri, React, TypeScript, Python, SQLite, ONNX Runtime"
summary: "In progress. A desktop app that lets college faculty collect, search and compare semester results for a whole batch."
year: "2026"
order: 3
category: "system"
featured: false
---

**In progress.** I have been building the desktop app since February 2026. There is a working prototype, and the college has approved funding to take it further.

## The problem

University results have to be looked up one student at a time. Collecting a full batch by hand takes hours.

## The first version

In January and February 2024 I wrote a Python pipeline that collected more than 300 results in seconds. It used an image-recognition step with OpenCV and ONNX Runtime. That version is archived.

## The desktop app

- Faculty can collect, search and compare results for a whole batch.
- A job queue written in Rust manages a Python worker that stays running between jobs.
- Each import into SQLite either finishes completely or changes nothing.
- Results can be exported as CSV or PDF.
