// Offline pseudo voice emotion classifier without browser/WebAudio APIs, server-safe.

import { loadJsonWeights, type LinearWeights } from './weights';

export type VoiceAnalysisResult = { emotion: string; confidence: number };

function extractBase64(dataUri: string): string {
  const idx = dataUri.indexOf(',');
  return idx >= 0 ? dataUri.slice(idx + 1) : dataUri;
}

export async function analyzeVoiceOffline(audioDataUri: string): Promise<VoiceAnalysisResult> {
  const b64 = extractBase64(audioDataUri);
  const length = b64.length;
  let digits = 0, letters = 0, plus = 0, slash = 0;
  for (let i = 0; i < b64.length; i++) {
    const c = b64.charCodeAt(i);
    if (c >= 48 && c <= 57) digits++;
    else if ((c >= 65 && c <= 90) || (c >= 97 && c <= 122)) letters++;
    else if (c === 43) plus++;
    else if (c === 47) slash++;
  }
  const activity = (digits + letters) / Math.max(1, plus + slash + 1);

  const learned = loadJsonWeights<LinearWeights>('voice-weights.json');
  if (learned) {
    const x = [length / 1e6, activity / 100, plus / 1e3, slash / 1e3];
    const dot = x.reduce((s, v, i) => s + v * (learned.weights[i] ?? 0), learned.bias);
    const pAngry = 1 / (1 + Math.exp(-dot));
    if (pAngry > 0.7) return { emotion: 'Angry', confidence: pAngry };
    if (pAngry < 0.3 && activity < 20) return { emotion: 'Sad', confidence: 1 - pAngry };
    if (activity > 70) return { emotion: 'Surprised', confidence: 0.6 };
    return { emotion: 'Neutral', confidence: 0.6 };
  }

  if (activity > 80) return { emotion: 'Angry', confidence: 0.75 };
  if (length % 11 === 0) return { emotion: 'Surprised', confidence: 0.65 };
  if (activity < 20) return { emotion: 'Sad', confidence: 0.7 };
  return { emotion: 'Neutral', confidence: 0.6 };
}


