export const emotionToScore = (emotion: string): number => {
  if (!emotion) return 0.5;
  const lowerEmotion = emotion.toLowerCase();
  
  switch (lowerEmotion) {
    // Positive Emotions
    case 'positive':
    case 'happy':
    case 'joyful':
      return 1.0;
    case 'grateful':
    case 'inspired':
    case 'love':
      return 0.95;
    case 'amused':
    case 'proud':
      return 0.9;
    case 'hopeful':
      return 0.85;
    case 'awed':
    case 'serene':
    case 'content':
      return 0.8;
    case 'interested':
      return 0.75;
    case 'surprise': // Surprise can be neutral-positive
    case 'surprised':
      return 0.7;

    // Neutral Emotion
    case 'neutral':
      return 0.5;

    // Negative Emotions
    case 'bored':
      return 0.4;
    case 'anxious':
      return 0.3;
    case 'frustrated':
      return 0.25;
    case 'fear':
    case 'fearful':
      return 0.2;
    case 'sad':
    case 'sadness':
    case 'lonely':
      return 0.15;
    case 'angry':
    case 'anger':
    case 'contempt':
    case 'contemptuous':
      return 0.1;
    case 'negative':
    case 'disgust':
    case 'disgusted':
    case 'guilty':
    case 'ashamed':
      return 0.0;
      
    default:
      return 0.5; // Default to neutral if unknown
  }
};

export const normalizeSentimentScore = (score: number): number => {
  // from -1 to 1  -> 0 to 1
  return (score + 1) / 2;
};
