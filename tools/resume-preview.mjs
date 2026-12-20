import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import sharp from "sharp";

const folder = mkdtempSync(join(tmpdir(), "resume-"));
const png = join(folder, "page.png");
execFileSync("swift", ["tools/resume-preview.swift", "public/resume.pdf", png], { stdio: "inherit" });
for (const width of [800, 1600]) {
  const { height } = await sharp(png).resize({ width }).webp({ quality: 86 }).toFile(`public/images/resume-${width}.webp`);
  console.log(`public/images/resume-${width}.webp ${width}x${height}`);
}
rmSync(folder, { recursive: true });
