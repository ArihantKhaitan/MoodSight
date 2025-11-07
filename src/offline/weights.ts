import fs from 'fs';
import path from 'path';

export type TextWeights = {
  wordScores: Record<string, number>;
  bias?: number;
};

export type LinearWeights = {
  weights: number[];
  bias: number;
};

export function loadJsonWeights<T>(filename: string): T | null {
  try {
    const weightsPath = path.join(process.cwd(), 'data', filename);
    if (!fs.existsSync(weightsPath)) return null;
    const raw = fs.readFileSync(weightsPath, 'utf-8');
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}


