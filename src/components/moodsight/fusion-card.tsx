"use client";

import { useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Loader2, Zap } from "lucide-react";
import { MoodGauge } from "./mood-gauge";

type Props = {
  textScore: number | null;
  faceScore: number | null;
  voiceScore: number | null;
  fusedScore: number | null;
  onFuse: () => void;
  isFusing: boolean;
};

const ScoreDisplay = ({ label, value }: { label: string, value: number | null }) => (
  <div className="flex flex-col items-center justify-center p-4 rounded-lg bg-secondary/30">
    <div className="text-sm text-muted-foreground">{label}</div>
    <div className="text-2xl font-bold font-mono text-primary">
      {value !== null ? value.toFixed(2) : "--"}
    </div>
  </div>
);

export function FusionCard({ textScore, faceScore, voiceScore, fusedScore, onFuse, isFusing }: Props) {
  const canFuse = textScore !== null || faceScore !== null || voiceScore !== null;

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle>Multi-Modal Fusion</CardTitle>
        <CardDescription>
          Combine insights from any available source for a holistic emotion score.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-4">
              <ScoreDisplay label="Text" value={textScore} />
              <ScoreDisplay label="Face" value={faceScore} />
              <ScoreDisplay label="Voice" value={voiceScore} />
            </div>
            <Button onClick={onFuse} disabled={!canFuse || isFusing} className="w-full">
              {isFusing ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Fusing...
                </>
              ) : (
                <>
                  <Zap className="mr-2 h-4 w-4" /> Fuse Emotions
                </>
              )}
            </Button>
          </div>

          <div className="flex items-center justify-center p-4">
             <MoodGauge value={fusedScore} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
