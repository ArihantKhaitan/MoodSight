"use client";

import { useState, useTransition } from "react";
import { MessageSquare, Loader2, Bot } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { analyzeTextAction } from "@/app/actions";
import type { TextAnalysisResult } from "@/lib/types";
import { ResultDisplay } from "./result-display";
import { normalizeSentimentScore } from "@/lib/emotion-mapping";

type Props = {
  onAnalysisComplete: (result: TextAnalysisResult, score: number) => void;
};

export function TextInputCard({ onAnalysisComplete }: Props) {
  const [text, setText] = useState("");
  const [result, setResult] = useState<TextAnalysisResult | null>(null);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleAnalyze = () => {
    if (!text) {
      toast({
        title: "Input required",
        description: "Please enter some text to analyze.",
        variant: "destructive",
      });
      return;
    }

    startTransition(async () => {
      try {
        const analysisResult = await analyzeTextAction(text);
        setResult(analysisResult);
        const numericScore = normalizeSentimentScore(analysisResult.score);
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

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MessageSquare className="h-5 w-5 text-primary" />
          Text Analysis
        </CardTitle>
        <CardDescription>
          Analyze sentiment from written text using a BERT model.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Textarea
          placeholder="Type something here... e.g., 'I had a wonderful day!'"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={4}
        />
        <Button onClick={handleAnalyze} disabled={isPending} className="w-full mt-4">
          {isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Analyzing...
            </>
          ) : (
            "Analyze Text"
          )}
        </Button>

        {result && (
          <ResultDisplay
            label="Text Emotion"
            emotion={result.sentiment}
            score={normalizeSentimentScore(result.score)}
          />
        )}
      </CardContent>
    </Card>
  );
}
