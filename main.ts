import { copyFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

// The repository root is derived from this file's own location, so the
// program works no matter which directory it is launched from.
const repoRoot = path.dirname(fileURLToPath(import.meta.url));

// Both directories come from the environment; an empty value falls back
// to the default, exactly like an unset one.
const botDir = process.env.MAKEFUN_BOT_DIR?.trim() || "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";

const sourcePath = path.join(repoRoot, "POSTS.json");
const targetPath = path.join(outputDir, "POSTS.json");

async function main(): Promise<void> {
  try {
    // Create the output directory when it is missing. This never touches
    // the directory itself beyond creating it: no delete, rename, or
    // permission change is ever performed on it.
    await mkdir(outputDir, { recursive: true });
    await copyFile(sourcePath, targetPath);
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    console.error(`error: could not copy POSTS.json to ${targetPath}: ${detail}`);
    process.exit(1);
  }
  console.log(`copied POSTS.json to ${targetPath} (bot dir: ${botDir})`);
}

await main();
