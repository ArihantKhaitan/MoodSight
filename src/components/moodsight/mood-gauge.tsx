"use client";

import { useEffect, useState } from "react";

const getEmotionLabel = (value: number) => {
  if (value > 80) return "Very Positive";
  if (value > 60) return "Positive";
  if (value > 40) return "Neutral";
  if (value > 20) return "Negative";
  return "Very Negative";
};

export function MoodGauge({ value }: { value: number | null }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (value !== null) {
      // Animate the gauge
      let start = 0;
      const end = value * 100;
      if (start === end) return;

      const duration = 1000;
      const range = end - start;
      let current = start;
      const increment = end > start ? 1 : -1;
      const stepTime = Math.abs(Math.floor(duration / range));
      
      const timer = setInterval(() => {
        current += increment;
        setDisplayValue(current);
        if (current === end) {
          clearInterval(timer);
        }
      }, stepTime);

      return () => clearInterval(timer);
    }
  }, [value]);
  
  if (value === null) {
    return (
      <div className="flex flex-col items-center justify-center text-center">
        <div className="text-5xl font-bold font-mono text-muted-foreground">--</div>
        <div className="mt-2 text-lg font-medium text-muted-foreground">Awaiting Fusion</div>
      </div>
    );
  }

  const moodValue = value * 100;
  const color = `hsl(${moodValue * 1.2}, 70%, 50%)`; // Hue from red (0) to green (120)

  return (
    <div className="flex flex-col items-center justify-center text-center">
      <div className="relative h-32 w-32">
        <svg className="h-full w-full" viewBox="0 0 36 36">
          <path
            className="text-muted/20"
            stroke="currentColor"
            strokeWidth="3"
            fill="none"
            d="M18 2.0845
               a 15.9155 15.9155 0 0 1 0 31.831
               a 15.9155 15.9155 0 0 1 0 -31.831"
          />
          <path
            stroke="url(#gradient)"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
            strokeDasharray={`${displayValue}, 100`}
            d="M18 2.0845
               a 15.9155 15.9155 0 0 1 0 31.831
               a 15.9155 15.9155 0 0 1 0 -31.831"
            style={{ transition: 'stroke-dasharray 1s ease-out' }}
          />
           <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="hsl(0, 70%, 50%)" />
              <stop offset="50%" stopColor="hsl(60, 70%, 50%)" />
              <stop offset="100%" stopColor="hsl(120, 70%, 50%)" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-bold font-mono" style={{ color }}>
              {moodValue.toFixed(0)}
            </span>
        </div>
      </div>
       <div className="mt-4 text-lg font-medium" style={{ color }}>
        {getEmotionLabel(moodValue)}
      </div>
    </div>
  );
}
