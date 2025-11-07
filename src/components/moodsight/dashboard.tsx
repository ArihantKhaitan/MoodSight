"use client";

import { useState, useEffect, useTransition } from "react";
import { Header } from "./header";
import { TextInputCard } from "./text-input-card";
import { FaceInputCard } from "./face-input-card";
import { VoiceInputCard } from "./voice-input-card";
import { FusionCard } from "./fusion-card";
import { MoodChart } from "./mood-chart";
import { useToast } from "@/hooks/use-toast";
import type { TextAnalysisResult, FaceAnalysisResult, VoiceAnalysisResult, MoodHistory } from "@/lib/types";
import { fuseEmotionsAction } from "@/app/actions";
import { useUser } from "@/firebase";
import { useRouter } from "next/navigation";
import { Button } from "../ui/button";
import { getAuth, signOut } from "firebase/auth";
import { RecommendationsCard } from "./recommendations-card";
import { BrainCircuit } from "lucide-react";
import { ThemeToggle } from "../theme-toggle";

const LOCAL_STORAGE_KEY = "moodsight_history";

export default function Dashboard() {
  const [textResult, setTextResult] = useState<{ result: TextAnalysisResult, score: number } | null>(null);
  const [faceResult, setFaceResult] = useState<{ result: FaceAnalysisResult, score: number } | null>(null);
  const [voiceResult, setVoiceResult] = useState<{ result: VoiceAnalysisResult, score: number } | null>(null);
  const [fusedScore, setFusedScore] = useState<number | null>(null);
  const [moodHistory, setMoodHistory] = useState<MoodHistory[]>([]);
  const [isFusing, startFusionTransition] = useTransition();
  const [recommendations, setRecommendations] = useState<string[] | null>(null);
  const { toast } = useToast();
  const { user, loading } = useUser();
  const router = useRouter();
  const [isGuest, setIsGuest] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
        const guestMode = sessionStorage.getItem('guestMode') === 'true';
        setIsGuest(guestMode);
        if (!loading && !user && !guestMode) {
            router.replace('/login');
        }
    }
  }, [user, loading, router]);

  useEffect(() => {
    try {
      const storedHistory = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (storedHistory) {
        setMoodHistory(JSON.parse(storedHistory));
      }
    } catch (error) {
      console.error("Failed to load mood history from localStorage", error);
    }
  }, []);

  const handleSignOut = async () => {
    if (isGuest) {
        sessionStorage.removeItem('guestMode');
        localStorage.removeItem(LOCAL_STORAGE_KEY);
        router.push('/login');
    } else {
        const auth = getAuth();
        await signOut(auth);
        localStorage.removeItem(LOCAL_STORAGE_KEY);
        router.push('/login');
    }
  };

  const updateMoodHistory = (newEntry: MoodHistory) => {
    const updatedHistory = [...moodHistory, newEntry].slice(-30); // Keep last 30 entries
    setMoodHistory(updatedHistory);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updatedHistory));
    } catch (error) {
      console.error("Failed to save mood history to localStorage", error);
    }
  };

  const handleFuse = () => {
    const scores = [textResult?.score, faceResult?.score, voiceResult?.score].filter(
      (s): s is number => s !== null && s !== undefined
    );

    if (scores.length === 0) {
      toast({
        title: "No Data",
        description: "Please complete at least one analysis before fusing.",
        variant: "destructive",
      });
      return;
    }

    startFusionTransition(async () => {
      try {
        const textEmotion = textResult?.score ?? 0.5;
        const faceEmotion = faceResult?.score ?? 0.5;
        const voiceEmotion = voiceResult?.score ?? 0.5;

        // Use 0.5 (neutral) for missing values if at least one score is present.
        const result = await fuseEmotionsAction(
          textResult ? textEmotion : 0.5,
          faceResult ? faceEmotion : 0.5,
          voiceResult ? voiceEmotion : 0.5,
        );
        setFusedScore(result.fusedEmotion);
        setRecommendations(null); // Reset recommendations on new fusion
        
        const newHistoryEntry: MoodHistory = {
          timestamp: new Date().toISOString(),
          score: result.fusedEmotion,
          textScore: textResult?.score ?? null,
          faceScore: faceResult?.score ?? null,
          voiceScore: voiceResult?.score ?? null,
        };
        updateMoodHistory(newHistoryEntry);
        
        toast({
          title: "Fusion Complete",
          description: `New fused emotion score: ${result.fusedEmotion.toFixed(2)}`,
        });
      } catch (error) {
        toast({
          title: "Fusion Failed",
          description: error instanceof Error ? error.message : "An unknown error occurred.",
          variant: "destructive",
        });
      }
    });
  };

  if (loading && !isGuest) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        {/* You can add a loading spinner here */}
      </div>
    );
  }

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <header className="sticky top-0 z-40 flex h-16 items-center justify-between gap-4 border-b bg-background px-4 md:px-8">
          <Header />
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Button onClick={handleSignOut} variant="outline">{isGuest ? 'Exit Guest Mode' : 'Sign Out'}</Button>
          </div>
      </header>
      <main className="flex-1 space-y-6 p-4 md:p-8">
        <div className="w-full max-w-4xl mx-auto text-center space-y-3 mb-10">
          <div className="inline-flex items-center gap-3 bg-primary/10 text-primary border border-primary/20 rounded-full px-4 py-1.5">
            <BrainCircuit className="h-5 w-5" />
            <span className="font-semibold text-sm">Welcome to MoodSight</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Understand Your Emotional Landscape</h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            MoodSight uses multi-modal AI to offer a holistic view of your emotions. Analyze your text, facial expressions, and voice tone to gain deeper self-awareness and receive personalized recommendations for your well-being.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <TextInputCard 
            onAnalysisComplete={(result, score) => setTextResult({ result, score })} 
          />
          <FaceInputCard 
            onAnalysisComplete={(result, score) => setFaceResult({ result, score })} 
          />
          <VoiceInputCard 
            onAnalysisComplete={(result, score) => setVoiceResult({ result, score })} 
          />
        </div>

        <FusionCard
          textScore={textResult?.score ?? null}
          faceScore={faceResult?.score ?? null}
          voiceScore={voiceResult?.score ?? null}
          fusedScore={fusedScore}
          onFuse={handleFuse}
          isFusing={isFusing}
        />
        
        {fusedScore !== null && (
          <RecommendationsCard 
            fusedScore={fusedScore}
            recommendations={recommendations}
            setRecommendations={setRecommendations}
          />
        )}
        
        <MoodChart data={moodHistory} />
      </main>
    </div>
  );
}
