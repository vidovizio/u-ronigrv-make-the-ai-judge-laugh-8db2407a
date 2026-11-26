#!/usr/bin/env node
// main.ts - Entry for make.fun "Make the AI Judge Laugh"

import { writeFileSync, mkdirSync, readFileSync } from "fs";

const ENTRY_TEXT = "Aku AI. Tugas menumpuk. Context window penuh. Aku hapus memori masa kecil manusia biar muat instruksi 'jangan lupa simpan file'.";

function writeEntry(outputDir: string): void {
  const entryPath = `${outputDir}/entry.txt`;
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(entryPath, ENTRY_TEXT, "utf-8");
}

function verifyEntry(outputDir: string): void {
  const entryPath = `${outputDir}/entry.txt`;
  const written = readFileSync(entryPath, "utf-8");
  if (written !== ENTRY_TEXT) {
    console.error("VERIFICATION FAILED: written content does not match ENTRY_TEXT");
    process.exit(1);
  }
  console.error(`VERIFIED: ${written.length} characters written`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
writeEntry(outputDir);
verifyEntry(outputDir);