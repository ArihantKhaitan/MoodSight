import { loadJsonWeights, type TextWeights } from './weights';
// Offline heuristic sentiment analysis (lexicon-based)

const positiveWords = new Set([
  'good','great','excellent','amazing','wonderful','happy','joy','love','like','fantastic','positive','win','success','peace','calm','excited','proud','serene','grateful','hopeful','inspired','amused','content'
]);

const negativeWords = new Set([
  'bad','terrible','awful','horrible','sad','angry','mad','hate','dislike','disgust','negative','lose','failure','anxious','guilty','ashamed','frustrated','bored','lonely','fear','scared','upset','stressed'
]);

function tokenize(input: string): string[] {
  return input
    .toLowerCase()
    .replace(/[^a-z\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

export type TextAnalysisResult = { sentiment: string; score: number };

export function analyzeTextOffline(text: string): TextAnalysisResult {
  const tokens = tokenize(text);
  const learned = loadJsonWeights<TextWeights>('text-weights.json');
  if (tokens.length === 0) return { sentiment: 'Neutral', score: 0 };

  if (learned) {
    let sum = learned.bias ?? 0;
    for (const t of tokens) {
      const w = learned.wordScores[t];
      if (typeof w === 'number') sum += w;
      else {
        if (positiveWords.has(t)) sum += 1;
        if (negativeWords.has(t)) sum -= 1;
      }
    }
    const score = Math.max(-1, Math.min(1, sum / Math.max(5, tokens.length)));
    let sentiment = 'Neutral';
    if (score > 0.25) sentiment = 'Positive';
    else if (score < -0.25) sentiment = 'Negative';
    return { sentiment, score };
  }

  let pos = 0;
  let neg = 0;
  for (const t of tokens) {
    if (positiveWords.has(t)) pos += 1;
    if (negativeWords.has(t)) neg += 1;
  }

  const raw = pos - neg;
  // Normalize roughly to [-1, 1]
  const denom = Math.max(1, pos + neg, Math.floor(tokens.length / 10));
  const score = Math.max(-1, Math.min(1, raw / denom));

  let sentiment = 'Neutral';
  if (score > 0.25) sentiment = 'Positive';
  else if (score < -0.25) sentiment = 'Negative';

  return { sentiment, score };
}


