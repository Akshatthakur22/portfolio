---
title: "SafeExam"
org: "gfg-cdgi"
descriptor: "Next.js, FastAPI, PostgreSQL"
summary: "College-funded online exam platform, used for 15 real exams taken by 404 students. It autosaves answers and logs suspicious activity such as tab switches."
year: "2026"
order: 2
category: "system"
featured: true
href: "https://safexam.in/"
links:
  - label: "Project overview on GitHub"
    href: "https://github.com/Akshatthakur22/Safexam"
---

## Why I built it

My college ran its multiple-choice tests on Google Forms. SafeExam replaced that for real Java and Python tests taken by my junior batches. The college funded it.

## What it does

- Detects when a student switches tabs or leaves the exam window.
- Logs these events so a teacher can review them.
- Saves answers automatically during the test.
- Lets a student recover their session if it is interrupted.

SafeExam detects and logs suspicious activity. The teacher decides what it means.

## Real use

- 15 exams conducted in 2026, the latest in late December
- 404 students, 530 submissions in all
- Up to 55 students in one exam

## Finding the limit

I load-tested it with up to 150 virtual students. The database connection pool ran out at about 90 concurrent requests.

This has not been fixed yet. The largest real exam so far had 55 students, so the college has not needed more. I would fix it before running a larger exam.

## Built with

Next.js on the front end, FastAPI on the back end, and PostgreSQL for data. The GitHub repository has an overview and screenshots. The application code is private.
