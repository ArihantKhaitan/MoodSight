'use server';

import { analyzeTextOffline } from '@/offline/text';
import { analyzeFaceOffline } from '@/offline/face';
import { analyzeVoiceOffline } from '@/offline/voice';
import { fuseScores, moodFromScore, recommendationsForMood } from '@/offline/fusion';

export async function analyzeTextAction(text: string) {
  if (!text) {
    throw new Error('Text input is empty.');
  }
  try {
    await new Promise((r) => setTimeout(r, 700));
    const result = analyzeTextOffline(text);
    return result;
  } catch (error) {
    console.error('Error in analyzeTextAction:', error);
    throw new Error('Failed to analyze text.');
  }
}

export async function analyzeFaceAction(photoDataUri: string) {
  if (!photoDataUri) {
    throw new Error('Photo data is missing.');
  }
  try {
    await new Promise((r) => setTimeout(r, 900));
    const result = await analyzeFaceOffline(photoDataUri);
    return result;
  } catch (error) {
    console.error('Error in analyzeFaceAction:', error);
    throw new Error('Failed to analyze facial expression.');
  }
}

export async function analyzeVoiceAction(audioDataUri: string) {
  if (!audioDataUri) {
    throw new Error('Audio data is missing.');
  }
  try {
    await new Promise((r) => setTimeout(r, 1100));
    const result = await analyzeVoiceOffline(audioDataUri);
    return result;
  } catch (error) {
    console.error('Error in analyzeVoiceAction:', error);
    throw new Error('Failed to analyze voice tone.');
  }
}

export async function fuseEmotionsAction(
  textEmotion: number,
  faceEmotion: number,
  voiceEmotion: number
) {
  try {
    await new Promise((r) => setTimeout(r, 500));
    const fusedEmotion = fuseScores(textEmotion, faceEmotion, voiceEmotion);
    return { fusedEmotion };
  } catch (error) {
    console.error('Error in fuseEmotionsAction:', error);
    throw new Error('Failed to fuse emotions.');
  }
}

export async function getRecommendationsAction(fusedScore: number) {
  try {
    await new Promise((r) => setTimeout(r, 600));
    const mood = moodFromScore(fusedScore);
    const recommendations = recommendationsForMood(mood);
    return { mood, recommendations };
  } catch (error) {
    console.error('Error in getRecommendationsAction:', error);
    throw new Error('Failed to generate recommendations.');
  }
}
