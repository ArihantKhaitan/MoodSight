"use client";

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import type { MoodHistory } from "@/lib/types";
import { useMemo } from "react";
import { format, parseISO } from "date-fns";

type Props = {
  data: MoodHistory[];
};

export function MoodChart({ data }: Props) {
  const chartData = useMemo(() => {
    return data.map(item => ({
      ...item,
      name: format(parseISO(item.timestamp), "MMM d, HH:mm"),
    })).slice(-30); // Show last 30 entries
  }, [data]);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="rounded-lg border bg-background p-2 shadow-sm">
          <p className="font-bold">{`${label}`}</p>
          {payload.map((p: any) => (
            <p key={p.dataKey} style={{ color: p.color }}>
              {`${p.name}: ${p.value.toFixed(2)}`}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Temporal Mood Tracking</CardTitle>
        <CardDescription>
          Your emotional journey over time. Scores are from 0 (Negative) to 1 (Positive).
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-80 w-full">
          {data.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} domain={[0, 1]} />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="score"
                  name="Fused"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  dot={{ r: 4, fill: "hsl(var(--primary))" }}
                  activeDot={{ r: 6 }}
                />
                <Line type="monotone" dataKey="textScore" name="Text" stroke="hsl(var(--chart-2))" strokeDasharray="5 5" />
                <Line type="monotone" dataKey="faceScore" name="Face" stroke="hsl(var(--chart-3))" strokeDasharray="5 5" />
                <Line type="monotone" dataKey="voiceScore" name="Voice" stroke="hsl(var(--chart-4))" strokeDasharray="5 5" />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex h-full items-center justify-center">
              <p className="text-muted-foreground">
                No data yet. Perform a fusion to start tracking your mood.
              </p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
