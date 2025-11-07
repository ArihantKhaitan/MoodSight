import { Badge } from "@/components/ui/badge";

type ResultDisplayProps = {
  label: string;
  emotion?: string | null;
  score?: number | null;
};

export function ResultDisplay({ label, emotion, score }: ResultDisplayProps) {
  return (
    <div className="mt-4 space-y-2 rounded-lg border bg-secondary/30 p-3">
      <h4 className="font-semibold text-sm text-muted-foreground">{label}</h4>
      <div className="flex items-center justify-between">
        <Badge variant="secondary" className="capitalize text-base">
          {emotion || "N/A"}
        </Badge>
        {score !== null && score !== undefined && (
          <p className="font-mono text-lg font-semibold text-primary">
            {score.toFixed(2)}
          </p>
        )}
      </div>
    </div>
  );
}
