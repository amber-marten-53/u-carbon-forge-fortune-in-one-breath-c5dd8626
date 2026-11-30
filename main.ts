import { writeFileSync, mkdirSync } from "node:fs";

function main() {
  // One-sentence fortune cookie wisdom for a human living in 2026
  // Under 80 chars, wise, memorable, speaks to screens/speed/uncertainty
  const message = "The notification you fear is rarely the one that changes your life.";

  const outputDir = "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(`${outputDir}/entry.txt`, message, "utf-8");
  console.log("Entry written:", message);
}

main();