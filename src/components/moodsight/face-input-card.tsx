"use client";

import { useState, useRef, useEffect, useTransition } from "react";
import { Video, Loader2, Camera, AlertCircle, CameraOff, Bot } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { analyzeFaceAction } from "@/app/actions";
import type { FaceAnalysisResult } from "@/lib/types";
import { ResultDisplay } from "./result-display";
import { emotionToScore } from "@/lib/emotion-mapping";
import { Skeleton } from "../ui/skeleton";

type Props = {
  onAnalysisComplete: (result: FaceAnalysisResult, score: number) => void;
};

export function FaceInputCard({ onAnalysisComplete }: Props) {
  const [result, setResult] = useState<FaceAnalysisResult | null>(null);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isCameraOn, setIsCameraOn] = useState(false);
  const [isCameraReady, setCameraReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function setupCamera() {
      if (isCameraOn) {
        if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
          try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: true });
            if (videoRef.current) {
              videoRef.current.srcObject = stream;
              videoRef.current.onloadedmetadata = () => {
                setCameraReady(true);
              };
            }
          } catch (err) {
            console.error("Error accessing camera:", err);
            setError("Camera access denied. Please allow camera permissions in your browser settings.");
            setCameraReady(false);
            setIsCameraOn(false);
          }
        } else {
          setError("Your browser does not support camera access.");
          setCameraReady(false);
          setIsCameraOn(false);
        }
      } else {
        // Turn off camera
        if (videoRef.current && videoRef.current.srcObject) {
          const stream = videoRef.current.srcObject as MediaStream;
          stream.getTracks().forEach((track) => track.stop());
          videoRef.current.srcObject = null;
        }
        setCameraReady(false);
      }
    }

    setupCamera();

    return () => {
      // Cleanup on unmount
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [isCameraOn]);

  const handleCaptureAndAnalyze = () => {
    if (!videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const context = canvas.getContext("2d");
    if (!context) return;
    
    context.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
    const photoDataUri = canvas.toDataURL("image/jpeg");

    startTransition(async () => {
      try {
        const analysisResult = await analyzeFaceAction(photoDataUri);
        setResult(analysisResult);
        const numericScore = emotionToScore(analysisResult.emotion);
        onAnalysisComplete(analysisResult, numericScore);
      } catch (error) {
        toast({
          title: "Analysis Failed",
          description: error instanceof Error ? error.message : "An unknown error occurred.",
          variant: "destructive",
        });
      }
    });
  };

  const toggleCamera = () => {
    setIsCameraOn(prev => !prev);
    setError(null);
    setResult(null); // Reset result when toggling camera
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Video className="h-5 w-5 text-primary" />
          Facial Expression
        </CardTitle>
        <CardDescription>
          Detect emotions from facial micro-expressions via webcam.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="relative aspect-video w-full overflow-hidden rounded-md border bg-muted">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className={`h-full w-full object-cover transition-opacity duration-300 transform scale-x-[-1] ${isCameraOn && isCameraReady ? 'opacity-100' : 'opacity-0'}`}
          />
          <div className={`absolute inset-0 flex items-center justify-center p-4 text-center ${isCameraOn ? 'hidden' : 'flex'}`}>
            {error ? (
              <div className="text-destructive">
                <AlertCircle className="mx-auto h-8 w-8 mb-2" />
                <p className="text-sm">{error}</p>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2 text-muted-foreground">
                <CameraOff className="h-10 w-10" />
                <p>Camera is off</p>
              </div>
            )}
          </div>
          {isCameraOn && !isCameraReady && !error && (
            <div className="absolute inset-0 flex items-center justify-center p-4">
              <div className="w-full text-center">
                <Skeleton className="h-full w-full aspect-video" />
                <p className="text-muted-foreground text-sm mt-2">Initializing camera...</p>
              </div>
            </div>
          )}
        </div>
        <canvas ref={canvasRef} className="hidden" />

        <div className="grid grid-cols-2 gap-2 mt-4">
          <Button onClick={toggleCamera} variant="outline">
            {isCameraOn ? <CameraOff className="mr-2 h-4 w-4" /> : <Camera className="mr-2 h-4 w-4" />}
            {isCameraOn ? "Turn Off" : "Turn On"}
          </Button>

          <Button onClick={handleCaptureAndAnalyze} disabled={isPending || !isCameraReady}>
            {isPending ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Bot className="mr-2 h-4 w-4" />
            )}
            Analyze
          </Button>
        </div>

        {result && (
          <ResultDisplay
            label="Facial Emotion"
            emotion={result.emotion}
            score={emotionToScore(result.emotion)}
          />
        )}
      </CardContent>
    </Card>
  );
}
