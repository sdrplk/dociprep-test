import path from "path";
import { loadConfig } from "./config.ts";
import { generateHtmlFromPrompt } from "./aiHtmlGenerator.ts";
import { htmlToPdf } from "./htmlToPdf.ts";

async function main() {
  const config = loadConfig();

  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.error('Usage: bun index.ts --prompt "Your prompt here"');
    process.exit(1);
  }

  let prompt = "";
  const promptFlagIndex = args.indexOf("--prompt");
  if (promptFlagIndex !== -1) {
    prompt = args
      .slice(promptFlagIndex + 1)
      .join(" ")
      .trim();
  } else {
    prompt = args.join(" ").trim();
  }

  if (!prompt) {
    console.error("Error: empty prompt.");
    process.exit(1);
  }

  const html = await generateHtmlFromPrompt(prompt);

  const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
  const fileName = `report-${timestamp}.pdf`;
  const outputPath = path.join("public", "pdfs", fileName);

  await htmlToPdf(html, outputPath);

  const relativeUrl = `/pdfs/${fileName}`;
  const url = config.BASE_URL
    ? `${config.BASE_URL.replace(/\/$/, "")}${relativeUrl}`
    : relativeUrl;

  console.log(`PDF_URL=${url}`);
}

main().catch((err) => {
  console.error("Failed to generate PDF:", err);
  process.exit(1);
});
