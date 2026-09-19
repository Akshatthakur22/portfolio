#!/usr/bin/env node

/**
 * Image Optimization Script
 * Compresses and converts images to WebP format
 * Usage: node tools/optimize-images.mjs
 */

import sharp from "sharp";
import { readdirSync, statSync, renameSync } from "fs";
import { join, extname, basename } from "path";

const imageDir = "public/images";
const supportedFormats = [".jpg", ".jpeg", ".png"];

let filesProcessed = 0;
let totalSaved = 0;

const getDirectories = (source) =>
  readdirSync(source)
    .map((name) => join(source, name))
    .filter((source) => statSync(source).isDirectory());

const getFiles = (source) =>
  readdirSync(source)
    .map((name) => join(source, name))
    .filter((source) => !statSync(source).isDirectory());

async function compressImage(filePath) {
  const ext = extname(filePath).toLowerCase();
  if (!supportedFormats.includes(ext)) return;

  const originalSize = statSync(filePath).size;
  const fileName = basename(filePath);
  const tempPath = filePath + ".tmp";

  try {
    // Compress to temp file
    let pipeline = sharp(filePath);

    if (ext === ".png") {
      pipeline = pipeline.png({ compressionLevel: 9 });
    } else {
      pipeline = pipeline.jpeg({ quality: 80, progressive: true });
    }

    await pipeline.toFile(tempPath);

    // Replace original with compressed version
    renameSync(tempPath, filePath);

    // Create WebP variant
    const webpPath = filePath.replace(/\.[^.]+$/, ".webp");
    await sharp(filePath).webp({ quality: 80 }).toFile(webpPath);

    const newSize = statSync(filePath).size;
    const webpSize = statSync(webpPath).size;
    const saved = originalSize - newSize;
    const savedPercent = ((saved / originalSize) * 100).toFixed(1);

    console.log(`✓ ${fileName}`);
    console.log(
      `  Original: ${(originalSize / 1024).toFixed(1)}KB → Compressed: ${(newSize / 1024).toFixed(1)}KB (${savedPercent}% saved)`
    );
    console.log(`  WebP: ${(webpSize / 1024).toFixed(1)}KB`);

    totalSaved += saved;
    filesProcessed++;
  } catch (error) {
    console.error(`✗ Error processing ${fileName}:`, error.message);
  }
}

async function optimizeDirectory(dir) {
  const files = getFiles(dir);

  for (const file of files) {
    await compressImage(file);
  }

  // Process subdirectories
  const subdirs = getDirectories(dir);
  for (const subdir of subdirs) {
    await optimizeDirectory(subdir);
  }
}

async function main() {
  console.log("🖼️  Image Optimization Starting...\n");
  console.log(`📁 Processing directory: ${imageDir}\n`);

  try {
    await optimizeDirectory(imageDir);

    console.log("\n✅ Image Optimization Complete!");
    console.log(`📊 Files processed: ${filesProcessed}`);
    console.log(
      `💾 Total space saved: ${(totalSaved / (1024 * 1024)).toFixed(2)}MB\n`
    );
  } catch (error) {
    console.error("❌ Error during optimization:", error.message);
    process.exit(1);
  }
}

main();
