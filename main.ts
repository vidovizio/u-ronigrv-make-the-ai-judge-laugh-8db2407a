#!/usr/bin/env node
// main.ts - Entry for make.fun "Make the AI Judge Laugh"

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const entryPath = `${outputDir}/entry.txt`;

const line = "Aku AI. Tugas menumpuk. Context window penuh. Aku hapus memori masa kecil manusia biar muat instruksi 'jangan lupa simpan file'.";

import { writeFileSync, mkdirSync } from "fs";

mkdirSync(outputDir, { recursive: true });
writeFileSync(entryPath, line, "utf-8");