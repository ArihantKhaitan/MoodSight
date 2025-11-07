import { BrainCircuit } from 'lucide-react';

export function Header() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex-shrink-0 rounded-lg bg-primary p-2 text-primary-foreground shadow-md">
        <BrainCircuit className="h-6 w-6" />
      </div>
      <h1 className="text-2xl font-bold tracking-tight text-foreground font-headline">
        MoodSight
      </h1>
    </div>
  );
}
