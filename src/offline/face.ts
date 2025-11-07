// Offline pseudo face emotion classifier without browser APIs, server-safe.

import { loadJsonWeights, type LinearWeights } from './weights';

export type FaceAnalysisResult = { emotion: string };

function extractBase64(dataUri: string): string {
  const idx = dataUri.indexOf(',');
  return idx >= 0 ? dataUri.slice(idx + 1) : dataUri;
}

export async function analyzeFaceOffline(photoDataUri: string): Promise<FaceAnalysisResult> {
  // Use simple heuristics based on payload size and simple character histogram.
  const b64 = extractBase64(photoDataUri);
  const length = b64.length;

  // Count occurrences of characters as a proxy for entropy/contrast
  let a = 0, z = 0, num = 0, plus = 0, slash = 0;
  for (let i = 0; i < b64.length; i++) {
    const c = b64.charCodeAt(i);
    if (c >= 65 && c <= 90) a++; // A-Z
    else if (c >= 97 && c <= 122) z++; // a-z
    else if (c >= 48 && c <= 57) num++;
    else if (c === 43) plus++; // +
    else if (c === 47) slash++; // /
  }
  const entropyProxy = (a + z + num) / Math.max(1, plus + slash + 1);

  // If learned linear weights are present, compute a simple logistic score on features [length, entropyProxy, plus, slash]
  const learned = loadJsonWeights<LinearWeights>('face-weights.json');
  if (learned) {
    const x = [length / 1e5, entropyProxy / 100, plus / 1e3, slash / 1e3];
    const dot = x.reduce((s, v, i) => s + v * (learned.weights[i] ?? 0), learned.bias);
    const probHappy = 1 / (1 + Math.exp(-dot));
    if (probHappy > 0.7) return { emotion: 'Happy' };
    if (probHappy < 0.3) return { emotion: 'Sad' };
    if (entropyProxy > 60) return { emotion: 'Surprised' };
    return { emotion: 'Neutral' };
  }

  if (entropyProxy > 60) return { emotion: 'Surprised' };
  if (length % 5 === 0) return { emotion: 'Happy' };
  if (length % 7 === 0) return { emotion: 'Sad' };
  return { emotion: 'Neutral' };
}


