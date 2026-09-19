#!/usr/bin/env node

/**
 * Convert images to modern, optimized formats
 * PNGs → JPEG (better compression) + WebP
 */

import sharp from "sharp";
import { readdirSync, statSync, unlinkSync } from "fs";
import { join, extname, basename } from "path";

const imageDir = "public/images";
let converted = 0;
let saved = 0;

const getFiles = (source) =>
  readdirSync(source)
    .map((name) => join(source, name))
    .filter((source) => !statSync(source).isDirectory());

const getDirectories = (source) =>
  readdirSync(source)
    .map((name) => join(source, name))
    .filter((source) => statSync(source).isDirectory());

async function convertImage(filePath) {
  const ext = extname(filePath).toLowerCase();
  if (ext !== ".png") return;

  const originalSize = statSync(filePath).size;
  const fileName = basename(filePath);
  const jpgPath = filePath.replace(/\.png$/i, ".jpg");
  const webpPath = filePath.replace(/\.png$/i, ".webp");

  try {
    // Convert PNG to JPEG
    await sharp(filePath)
      .flatten({ background: { r: 255, g: 255, b: 255 } })
      .jpeg({ quality: 85, progressive: true })
      .toFile(jpgPath);

    // Generate WebP
    await sharp(filePath).webp({ quality: 85 }).toFile(webpPath);

    // Delete original PNG
    unlinkSync(filePath);

    const jpgSize = statSync(jpgPath).size;
    const webpSize = statSync(webpPath).size;
    const spaceSaved = originalSize - Math.min(jpgSize, webpSize);

    console.log(`✓ ${fileName} → JPEG + WebP`);
    console.log(
      `  PNG: ${(originalSize / 1024).toFixed(1)}KB → JPEG: ${(jpgSize / 1024).toFixed(1)}KB, WebP: ${(webpSize / 1024).toFixed(1)}KB`
    );

    saved += spaceSaved;
    converted++;
  } catch (error) {
    console.error(`✗ Error converting ${fileName}:`, error.message);
  }
}

async function processDirectory(dir) {
  const files = getFiles(dir);
  for (const file of files) {
    await convertImage(file);
  }

  const subdirs = getDirectories(dir);
  for (const subdir of subdirs) {
    await processDirectory(subdir);
  }
}

async function main() {
  console.log("🎨 Converting PNGs to JPEG + WebP\n");
  await processDirectory(imageDir);
  console.log("\n✅ Conversion Complete!");
  console.log(`📊 Files converted: ${converted}`);
  console.log(`💾 Space saved: ${(saved / (1024 * 1024)).toFixed(2)}MB\n`);
}

main();
