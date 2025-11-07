export type TextAnalysisResult = {
  sentiment: string;
  score: number;
};

export type FaceAnalysisResult = {
  emotion: string;
};

export type VoiceAnalysisResult = {
  emotion: string;
  confidence: number;
};

export type AnalysisResult = {
  text: TextAnalysisResult | null;
  face: FaceAnalysisResult | null;
  voice: VoiceAnalysisResult | null;
};

export type FusedResult = {
  fusedEmotion: number | null;
};

export type MoodHistory = {
  timestamp: string;
  score: number;
  textScore: number | null;
  faceScore: number | null;
  voiceScore: number | null;
};
