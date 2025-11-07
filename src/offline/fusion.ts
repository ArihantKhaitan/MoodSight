export function fuseScores(textEmotion: number, faceEmotion: number, voiceEmotion: number): number {
  const textWeight = 0.3;
  const faceWeight = 0.4;
  const voiceWeight = 0.3;
  const fused = textWeight * textEmotion + faceWeight * faceEmotion + voiceWeight * voiceEmotion;
  return Math.max(0, Math.min(1, fused));
}

export function moodFromScore(score: number): 'Positive' | 'Neutral' | 'Negative' {
  if (score > 0.66) return 'Positive';
  if (score > 0.33) return 'Neutral';
  return 'Negative';
}

export function recommendationsForMood(mood: string): string[] {
  if (mood === 'Positive') {
    return [
      'Take a moment to savor this feeling.',
      'Share your positive energy with a friend.',
      'Journal what contributed to this mood.'
    ];
  }
  if (mood === 'Neutral') {
    return [
      'Try a brief stretch or short walk.',
      'Do a 3-minute breathing exercise.',
      'Plan a small, enjoyable activity.'
    ];
  }
  return [
    'Drink some water and take 5 slow breaths.',
    'Step outside for fresh air if possible.',
    'Listen to a calming song you like.'
  ];
}


