# MoodSight 🌟

**Neuro-linguistic Mood Tracing using Real-time Multi-modal Data Fusion**

MoodSight is an intelligent mood tracking application that analyzes emotions through multiple input modalities - text, facial expressions, and voice tone. Using advanced machine learning techniques, it provides real-time emotion analysis and visualizes mood trends over time to help users better understand their emotional patterns.

## 📋 Description

MoodSight combines three powerful analysis methods to provide comprehensive mood tracking:

- **Text Analysis**: Analyzes written input using sentiment analysis to detect emotional patterns
- **Facial Expression Analysis**: Processes webcam feed to classify facial expressions into basic emotions
- **Voice Tone Analysis**: Analyzes audio input to detect emotional cues from voice tone

The application fuses these multi-modal predictions into a unified emotion score and provides interactive visualizations for tracking mood trends over time.

## ✨ Features

- **Multi-Modal Input**: Collect real-time data from text, webcam, and microphone
- **Real-Time Analysis**: Instant emotion detection and mood scoring
- **Emotion Fusion**: Combines predictions from all modalities into a unified score
- **Temporal Mood Tracking**: Interactive visualizations for mood trends across days/weeks
- **Modern UI**: Clean, minimalist interface with smooth animations
- **Offline Support**: Optional local weights for improved heuristics without online inference

## 🚀 Quick Start

### Prerequisites

- **Node.js** (version 20 or higher)
- **npm** or **yarn** package manager
- **Git** (for cloning the repository)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/ArihantKhaitan/MoodSight.git
   cd MoodSight
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

### Running the Project

#### Development Mode

1. **Start the development server**
   ```powershell
   npm run dev
   ```

2. **Wait for the server to start**
   You should see:
   ```
   ▲ Next.js 15.3.3
   - Local:        http://localhost:3003
   ✓ Ready in X seconds
   ```

3. **Open your browser**
   Navigate to: **http://localhost:3003**

#### Production Mode

1. **Build the project**
   ```powershell
   npm run build
   ```

2. **Start the production server**
   ```powershell
   npm start
   ```

3. **Open your browser**
   Navigate to: **http://localhost:3003**

## 📁 Project Structure

```
MoodSight/
├── src/
│   ├── app/              # Next.js app router pages
│   ├── components/       # React components
│   │   ├── moodsight/    # MoodSight-specific components
│   │   └── ui/           # Reusable UI components
│   ├── firebase/         # Firebase configuration
│   ├── offline/          # Offline analysis modules
│   ├── lib/              # Utility functions
│   └── hooks/            # Custom React hooks
├── docs/                 # Documentation
├── public/               # Static assets
└── package.json          # Dependencies and scripts
```

## 🛠️ Available Scripts

- `npm run dev` - Start development server on port 3003
- `npm run build` - Build the project for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking
- `npm run clean` - Clean the .next build directory
- `npm run genkit:dev` - Start Genkit development server
- `npm run genkit:watch` - Start Genkit with watch mode

## 🔧 Troubleshooting

### Connection Refused Error

- **Check if server is running**: Look for "Ready" message in the terminal
- **Try different URL**: Use `http://localhost:3003` instead of `127.0.0.1:3003`
- **Check port availability**: Run `netstat -ano | findstr :3003` to see if port is in use
- **Kill existing process**: Use `.\KILL_PORT.ps1` script or manually kill the process

### Server Won't Start

1. Clean the build: `npm run clean`
2. Reinstall dependencies: `npm install`
3. Check for errors in terminal output
4. Verify Node.js version: `node --version` (should be 20+)

### Build Errors

1. Ensure all dependencies are installed: `npm install`
2. Check TypeScript errors: `npm run typecheck`
3. Clean and rebuild: `npm run clean && npm run build`

### Port Already in Use

If port 3003 is already in use, you can:
- Kill the process using the port (see KILL_PORT.ps1 script)
- Or modify the port in `package.json` scripts

## 🎨 Design Guidelines

- **Primary Color**: HSL(210, 70%, 50%) - Vibrant blue (#3399FF)
- **Background**: HSL(210, 20%, 95%) - Light blue (#F0F8FF)
- **Accent Color**: HSL(180, 60%, 40%) - Teal (#33BDBD)
- **Font**: 'Inter' (sans-serif) for body and headlines
- **Code Font**: 'Source Code Pro' (monospace)

## 📊 Offline Training & Weights

The app supports optional local weights for improved heuristics without requiring online inference.

### Setting Up Weights

1. Create a `data/` directory in the project root
2. Add weight files:
   - `text-weights.json` - Text sentiment weights
   - `face-weights.json` - Facial expression weights
   - `voice-weights.json` - Voice tone weights

### Example Weight Files

**text-weights.json:**
```json
{
  "wordScores": { "great": 1.2, "bad": -1.3, "love": 1.0, "hate": -1.2 },
  "bias": 0.0
}
```

**face-weights.json / voice-weights.json:**
```json
{
  "weights": [0.5, 1.0, 0.0, 0.0],
  "bias": 0.0
}
```

If weight files are missing, the app falls back to built-in heuristics.

## 🧪 Suggested Datasets

For training custom weights:

- **Text Sentiment**: IMDb, SST-2, Sentiment140
- **Face Emotion**: FER2013, RAF-DB, AffectNet
- **Voice Emotion**: RAVDESS, CREMA-D, SAVEE

## 🛡️ Environment Variables

The app uses Firebase for authentication and data storage. Create a `.env.local` file with:

```env
NEXT_PUBLIC_FIREBASE_CONFIG={"apiKey":"...","authDomain":"...","projectId":"...","storageBucket":"...","messagingSenderId":"...","appId":"..."}
```

If not provided, the app uses demo configuration for local development.

## 📝 License

This project is private and proprietary.

## 👤 Author

**Arihant Khaitan**

- GitHub: [@ArihantKhaitan](https://github.com/ArihantKhaitan)

## 🙏 Acknowledgments

Built with:
- [Next.js](https://nextjs.org/) - React framework
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [Radix UI](https://www.radix-ui.com/) - UI components
- [Firebase](https://firebase.google.com/) - Backend services

---

**Note**: Keep the terminal window open while the development server is running. Closing it will stop the server.
