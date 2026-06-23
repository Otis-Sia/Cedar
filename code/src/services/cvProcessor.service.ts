import { extractTextFromFile } from "@/lib/fileParser";
import { parseCVText } from "./cvParser.service";

export async function processCV(file: File) {
  const rawText = await extractTextFromFile(file);

  const parsedData = parseCVText(rawText);

  return {
    rawText,
    parsedData,
  };
}