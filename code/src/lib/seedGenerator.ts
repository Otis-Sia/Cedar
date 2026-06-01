import * as crypto from "crypto";
import { CVData } from "./types";

export function generateSeed(
  userId: string,
  cvData: CVData,
  timestamp: number = Date.now()
): number {
  // Create content hash
  const contentHash = crypto
    .createHash("sha256")
    .update(
      JSON.stringify({
        name: cvData.name,
        skills: cvData.skills?.sort() || [],
        experience: (cvData.experience || []).map((e) => e.title + e.company),
        education: (cvData.education || []).map((e) => e.school + e.degree),
      })
    )
    .digest("hex");

  // Combine userId, contentHash, and timestamp
  const combined = `${userId}:${contentHash}:${timestamp}`;
  const seed = crypto.createHash("sha256").update(combined).digest("hex");

  // Convert hex to 32-bit integer
  return parseInt(seed.substring(0, 8), 16);
}

export function seededRandom(seed: number, index: number = 0): number {
  // Seeded PRNG using xorshift32
  let x = seed ^ (seed << 13);
  x = x ^ (x >> 17);
  x = x ^ (x << 5);
  x = ((x + index) >>> 0) % 2147483647;
  return x / 2147483647;
}

export function seededShuffle<T>(array: T[], seed: number): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(seededRandom(seed, i) * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function seededPick<T>(array: T[], seed: number, index: number = 0): T {
  const idx = Math.floor(seededRandom(seed, index) * array.length);
  return array[idx];
}
