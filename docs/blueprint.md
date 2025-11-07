## Offline training & weights export

This app supports optional local weights loaded from `data/*.json` to improve heuristics without requiring any online inference.

Place files in `data/` (create dir if missing):

- `text-weights.json`:
```
{
  "wordScores": { "great": 1.2, "bad": -1.3, "love": 1.0, "hate": -1.2 },
  "bias": 0.0
}
```

- `face-weights.json` and `voice-weights.json` (simple linear weights on engineered features):
```
{ "weights": [0.5, 1.0, 0.0, 0.0], "bias": 0.0 }
```

These are optional; if missing, the app falls back to built-in heuristics.

### Suggested datasets (download manually)
- Text sentiment: `IMDb`, `SST-2`, `Sentiment140` (CSV/TXT). Build word frequency scores by class.
- Face emotion (glasses-friendly): `FER2013`, `RAF-DB`, `AffectNet` subsets. Train a lightweight linear/logistic classifier on simple features you extract offline.
- Voice emotion: `RAVDESS`, `CREMA-D`, `SAVEE`. Extract features offline (length proxies, zero-crossing approximations) and fit a linear model.

### Minimal training outline (pseudo):
1. Parse dataset → tokens/features
2. Compute per-feature class means
3. Fit simple linear model (e.g., least squares/logistic) → weights, bias
4. Save JSON into `data/*-weights.json`

At runtime, the app auto-loads these JSON files to refine predictions.

# **App Name**: MoodSight

## Core Features:

- Multi-Modal Input: Collect real-time data streams from text input, webcam (for facial expressions), and microphone (for voice tone).
- Text Analysis with BERT: Analyze text input using a fine-tuned BERT model to detect emotional sentiment.
- Facial Expression Analysis with DeepFace: Analyze webcam feed using DeepFace (CNN) to classify facial expressions into basic emotions.
- Voice Tone Analysis with Wav2Vec2: Analyze audio input using Wav2Vec2 to detect emotional cues from voice tone.
- Emotion Fusion: Fuse emotion predictions from text, face, and voice using a weighted average approach managed by a small neural network tool, displaying a single, unified emotion score.
- Temporal Mood Tracking: Visualize emotional drift over time with interactive line plots for mood trends across days/weeks.
- Streamlit Interface: Provide a lightweight, interactive dashboard using Streamlit for real-time demonstration and user interaction.

## Style Guidelines:

- Primary color: HSL(210, 70%, 50%) - A vibrant blue (#3399FF) to evoke a sense of calmness and clarity, reflecting the app's focus on mental well-being.
- Background color: HSL(210, 20%, 95%) - A very light blue (#F0F8FF) provides a serene backdrop.
- Accent color: HSL(180, 60%, 40%) - A teal (#33BDBD) provides contrast for key interactive elements.
- Body and headline font: 'Inter' (sans-serif) for a clean, modern, and easily readable interface.
- Code font: 'Source Code Pro' (monospace) for any displayed code snippets, ensuring readability.
- Use minimalist icons to represent different emotions and data visualizations, ensuring clarity and ease of understanding.
- Implement subtle animations and transitions for a smooth user experience, enhancing engagement without being distracting.