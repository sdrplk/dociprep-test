import { generateText, createGateway } from "ai";
import { loadConfig } from "./config.ts";
import fs from "fs";
import path from "path";

const config = loadConfig();

const gateway = createGateway({
  apiKey: config.AI_GATEWAY_API_KEY,
});

const model = gateway.languageModel(config.AI_GATEWAY_MODEL);

const designStylesPath = path.join("prompts", "DESIGN_STYLES.md");
const designStylesPrompt = fs.existsSync(designStylesPath)
  ? fs.readFileSync(designStylesPath, "utf8")
  : "";

export async function generateHtmlFromPrompt(prompt: string): Promise<string> {
  const baseSystem =
    "You are an HTML/PDF document generator. Return a complete, valid HTML5 document suitable for printing to PDF. Use inline CSS. Do NOT return Markdown or explanations, only HTML.";

  const system = designStylesPrompt
    ? `${designStylesPrompt}\n\n${baseSystem}`
    : baseSystem;

  const { text } = await generateText({
    model,
    system,
    prompt,
  });

  return text.trim();
}

