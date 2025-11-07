"use client";

import { useState, useRef, useEffect, useTransition } from "react";
import { Mic, Loader2, StopCircle, AlertCircle, Waves } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { analyzeVoiceAction } from "@/app/actions";
import type { VoiceAnalysisResult } from "@/lib/types";
import { ResultDisplay } from "./result-display";
import { emotionToScore } from "@/lib/emotion-mapping";
import { cn } from "@/lib/utils";

type Props = {
  onAnalysisComplete: (result: VoiceAnalysisResult, score: number) => void;
};

export function VoiceInputCard({ onAnalysisComplete }: Props) {
  const [result, setResult] = useState<VoiceAnalysisResult | null>(null);
  const [isPending, startTransition] = useTransition();
  const [isRecording, setIsRecording] = useState(false);
  const [isMicReady, setMicReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    async function setupMic() {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        try {
          await navigator.mediaDevices.getUserMedia({ audio: true });
          setMicReady(true);
        } catch (err) {
          console.error("Error accessing microphone:", err);
          setError("Microphone access denied. Please allow microphone permissions.");
          setMicReady(false);
        }
      } else {
        setError("Your browser does not support microphone access.");
        setMicReady(false);
      }
    }
    setupMic();
  }, []);
  
  const handleStartRecording = async () => {
    if (!isMicReady) {
      toast({ title: "Microphone not ready", variant: "destructive" });
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mimeType = MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
        ? 'audio/webm;codecs=opus'
        : MediaRecorder.isTypeSupported('audio/webm')
        ? 'audio/webm'
        : 'audio/ogg';
      mediaRecorderRef.current = new MediaRecorder(stream, { mimeType });
      audioChunksRef.current = [];
      mediaRecorderRef.current.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };
      mediaRecorderRef.current.onstop = handleRecordingStop;
      mediaRecorderRef.current.start();
      setIsRecording(true);
      setResult(null);
    } catch (err) {
      toast({ title: "Could not start recording.", description: "Please ensure microphone permissions are granted.", variant: "destructive" });
    }
  };

  const handleStopRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
    }
  };

  const handleRecordingStop = () => {
    const chunkType = audioChunksRef.current[0]?.type || 'audio/webm';
    const audioBlob = new Blob(audioChunksRef.current, { type: chunkType });
    const reader = new FileReader();
    reader.readAsDataURL(audioBlob);
    reader.onloadend = () => {
      const audioDataUri = reader.result as string;
      startTransition(async () => {
        try {
          const analysisResult = await analyzeVoiceAction(audioDataUri);
          setResult(analysisResult);
          const numericScore = emotionToScore(analysisResult.emotion);
          onAnalysisComplete(analysisResult, numericScore);
        } catch (error) {
           toast({ title: "Analysis Failed", description: error instanceof Error ? error.message : "An unknown error occurred.", variant: "destructive" });
        }
      });
    };
    setIsRecording(false);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Mic className="h-5 w-5 text-primary" />
          Voice Tone
        </CardTitle>
        <CardDescription>
          Infer emotional cues from vocal tone using a speech model.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex h-[132.5px] items-center justify-center rounded-md border bg-muted p-4">
          {!isMicReady && (
            <div className="text-center text-destructive">
              <AlertCircle className="mx-auto h-8 w-8 mb-2" />
              <p className="text-sm">{error || "Initializing microphone..."}</p>
            </div>
          )}
          {isMicReady && !isRecording && !isPending && (
             <p className="text-muted-foreground text-center">Press "Start Recording" to capture audio.</p>
          )}
          {(isRecording || isPending) && (
            <div className="flex flex-col items-center gap-2 text-primary">
              <Waves className="h-8 w-8" />
              <p className="font-semibold">{isRecording ? "Recording..." : "Analyzing..."}</p>
            </div>
          )}
        </div>
        
        {isRecording ? (
          <Button onClick={handleStopRecording} disabled={isPending} className="w-full mt-4" variant="destructive">
            {isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <StopCircle className="mr-2 h-4 w-4" />
                Stop Recording
              </>
            )}
          </Button>
        ) : (
          <Button onClick={handleStartRecording} disabled={isPending || !isMicReady} className="w-full mt-4">
            <Mic className="mr-2 h-4 w-4" />
            Start Recording
          </Button>
        )}

        {result && (
          <ResultDisplay
            label="Vocal Emotion"
            emotion={result.emotion}
            score={emotionToScore(result.emotion)}
          />
        )}
      </CardContent>
    </Card>
  );
}
