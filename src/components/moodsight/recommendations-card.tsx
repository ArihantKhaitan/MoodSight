"use client";

import { useTransition } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { getRecommendationsAction } from "@/app/actions";
import { Loader2, Sparkles, Lightbulb } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type Props = {
  fusedScore: number;
  recommendations: string[] | null;
  setRecommendations: (recommendations: string[] | null) => void;
};

export function RecommendationsCard({ fusedScore, recommendations, setRecommendations }: Props) {
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleGetRecommendations = () => {
    startTransition(async () => {
      try {
        const result = await getRecommendationsAction(fusedScore);
        setRecommendations(result.recommendations);
      } catch (error) {
        toast({
          title: "Failed to get recommendations",
          description: error instanceof Error ? error.message : "An unknown error occurred.",
          variant: "destructive",
        });
      }
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Personalized Wellness Suggestions</CardTitle>
        <CardDescription>Based on your current mood, here are some suggestions that might help you feel better or savor the moment.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {!recommendations && (
          <Button onClick={handleGetRecommendations} disabled={isPending} className="w-full">
            {isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                Get Recommendations
              </>
            )}
          </Button>
        )}

        {recommendations && (
          <div className="space-y-3">
            {recommendations.map((rec, index) => (
              <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-accent/10 border border-accent/20">
                <Lightbulb className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                <p className="text-foreground">{rec}</p>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
