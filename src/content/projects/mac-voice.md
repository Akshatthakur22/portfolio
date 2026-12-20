---
title: "MacVoice"
org: "own"
descriptor: "Swift, AppKit, SpeechAnalyzer, Quartz"
summary: "Private, offline voice typing for macOS that cleans up speech and types directly into the app at your cursor."
year: "2026"
order: 2
category: "personal"
featured: true
href: "https://macvoice.akshatt.in/"
links:
  - label: "Code on GitHub"
    href: "https://github.com/Akshatthakur22/MacVoice"
---

## Overview

MacVoice is a free, native menu-bar voice-typing app for macOS. Press **Option + Space** in any text field, speak naturally, and press the shortcut again to stop. Cleaned-up text appears at the cursor as you talk, without copy-and-paste.

## Install

```sh
brew install --cask akshatthakur22/tap/mac-voice
```

It needs an Apple Silicon Mac running macOS 26 or later.

## Two modes

- **Polished:** The default mode removes fillers and repeated words, fixes common apostrophe errors, and handles spoken punctuation and commands such as “new line,” “bullet point,” and “scratch that.”
- **Verbatim:** Types the recognized words as spoken, without the cleanup rules.
- **App-aware typing:** Preserves lowercase commands in Terminal, keeps chat line breaks from sending a message, and types through keyboard events so the clipboard stays untouched.

Speech recognition uses Apple's on-device SpeechAnalyzer. Audio stays in memory while dictating; MacVoice has no account, upload, or transcript history. macOS may download its speech assets the first time a language is used. The app is free, works offline, and requires no account.

## Implementation and availability

The AppKit app coordinates audio capture, speech recognition, phrase cleanup, and Quartz keyboard events. It targets Apple Silicon Macs running macOS 26 or later. Microphone permission enables dictation; Accessibility permission enables typing into other apps. Password fields using macOS Secure Input are deliberately excluded.
