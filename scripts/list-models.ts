/**
 * Temporary debugging script.
 * Lists every Gemini model available to the GEMINI_API_KEY in .env.
 *
 * Usage:
 *   npx tsx scripts/list-models.ts
 */

import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { GoogleGenAI } from "@google/genai";

function loadEnvFile(filePath: string): void {
  if (!existsSync(filePath)) {
    return;
  }

  const contents = readFileSync(filePath, "utf8");

  for (const line of contents.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    const separatorIndex = trimmed.indexOf("=");
    if (separatorIndex <= 0) continue;

    const key = trimmed.slice(0, separatorIndex).trim();
    let value = trimmed.slice(separatorIndex + 1).trim();

    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }

    if (!(key in process.env)) {
      process.env[key] = value;
    }
  }
}

loadEnvFile(resolve(process.cwd(), ".env"));
loadEnvFile(resolve(process.cwd(), ".env.local"));

async function main() {
  const apiKey = process.env.GEMINI_API_KEY?.trim();

  if (!apiKey) {
    console.error("GEMINI_API_KEY is missing. Add it to your .env file.");
    process.exit(1);
  }

  const ai = new GoogleGenAI({ apiKey });
  const pager = await ai.models.list({
    config: {
      pageSize: 100,
      queryBase: true,
    },
  });

  let count = 0;

  console.log("Gemini models available to this API key:\n");

  for await (const model of pager) {
    count += 1;

    const name = model.name ?? "(unnamed)";
    const displayName = model.displayName ?? "(no display name)";
    // SDK maps API field supportedGenerationMethods -> supportedActions
    const methods = model.supportedActions ?? [];

    console.log(`#${count}`);
    console.log(`  name: ${name}`);
    console.log(`  displayName: ${displayName}`);
    console.log(
      `  supportedGenerationMethods: ${
        methods.length > 0 ? methods.join(", ") : "(none reported)"
      }`
    );
    console.log("");
  }

  if (count === 0) {
    console.log("No models were returned for this API key.");
  } else {
    console.log(`Total models: ${count}`);
  }
}

main().catch((error: unknown) => {
  console.error("Failed to list Gemini models.");
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
