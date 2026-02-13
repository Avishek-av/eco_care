import { execSync } from "child_process";
import { existsSync, mkdirSync } from "fs";
import path from "path";

const backendDir = path.resolve("backend");
const outputDir = path.resolve("public");
const outputFile = path.join(outputDir, "eco-care-backend.zip");

if (!existsSync(outputDir)) {
  mkdirSync(outputDir, { recursive: true });
}

// Create zip of entire backend folder
execSync(
  `cd "${path.dirname(backendDir)}" && zip -r "${outputFile}" backend/ -x "backend/node_modules/*"`,
  { stdio: "inherit" }
);

console.log(`ZIP created at: ${outputFile}`);
