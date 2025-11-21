
'use client';

import React, { useState, useEffect } from 'react';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { Skeleton } from '../ui/skeleton';
import type { LoginType } from '@/lib/mock-data';

const nationalChartData = [
  { party: 'APC', votes: 0, fill: 'var(--color-apc)' },
  { party: 'PDP', votes: 0, fill: 'var(--color-pdp)' },
  { party: 'LP', votes: 0, fill: 'var(--color-lp)' },
  { party: 'NNPP', votes: 0, fill: 'var(--color-nnpp)' },
];

const universityChartData = [
  { party: 'Comp. Sci', votes: 0, fill: 'var(--color-compsci)' },
  { party: 'Law', votes: 0, fill: 'var(--color-law)' },
  {
    party: 'Medicine',
    votes: 0,
    fill: 'var(--color-medicine)',
  },
  { party: 'Economics', votes: 0, fill: 'var(--color-economics)' },
];

const chartConfig = {
  votes: {
    label: 'Votes',
  },
  // National
  apc: { label: 'APC', color: 'hsl(var(--chart-1))' },
  pdp: { label: 'PDP', color: 'hsl(var(--chart-2))' },
  lp: { label: 'LP', color: 'hsl(var(--chart-3))' },
  nnpp: { label: 'NNPP', color: 'hsl(var(--chart-4))' },
  // University
  compsci: { label: 'Computer Science', color: 'hsl(var(--chart-1))' },
  law: { label: 'Law', color: 'hsl(var(--chart-2))' },
  medicine: {
    label: 'Medicine',
    color: 'hsl(var(--chart-3))',
  },
  economics: { label: 'Economics', color: 'hsl(var(--chart-4))' },
};

interface ElectionChartsProps {
  electionType: LoginType;
}

export function ElectionCharts({ electionType }: ElectionChartsProps) {
  const initialData =
    electionType === 'university' ? universityChartData : nationalChartData;

  const [chartData, setChartData] = useState(initialData);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Set initial random data on client mount to avoid hydration errors
    const timer = setTimeout(() => {
      setChartData((currentData) =>
        currentData.map((item) => ({
          ...item,
          votes: Math.floor(Math.random() * 2000) + 500,
        }))
      );
      setIsLoading(false);
    }, 500);

    // Simulate real-time updates
    const interval = setInterval(() => {
      setChartData((currentData) =>
        currentData.map((item) => ({
          ...item,
          votes: item.votes + Math.floor(Math.random() * 50),
        }))
      );
    }, 3000);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, []);

  // This effect updates the chart data when the electionType prop changes.
  useEffect(() => {
    setIsLoading(true);
    const newInitialData = electionType === 'university' ? universityChartData : nationalChartData;
    setChartData(newInitialData.map(d => ({...d, votes: 0})));
     const timer = setTimeout(() => {
      setChartData((currentData) =>
        currentData.map((item) => ({
          ...item,
          votes: Math.floor(Math.random() * 2000) + 500,
        }))
      );
      setIsLoading(false);
    }, 500);

     return () => {
      clearTimeout(timer);
    };

  }, [electionType]);

  if (isLoading) {
    return (
      <div className="flex h-[250px] w-full items-center justify-center">
        <Skeleton className="h-full w-full" />
      </div>
    );
  }

  return (
    <ChartContainer config={chartConfig} className="min-h-[250px] w-full">
      <BarChart data={chartData} accessibilityLayer>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="party"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
          stroke="hsl(var(--foreground))"
          interval={0}
          angle={-45}
          textAnchor="end"
          height={60}
          tick={{ fontSize: 12 }}
        />
        <YAxis stroke="hsl(var(--foreground))" />
        <ChartTooltip
          cursor={{ fill: 'hsl(var(--muted))' }}
          content={<ChartTooltipContent indicator="dot" />}
        />
        <Bar dataKey="votes" radius={4} />
      </BarChart>
    </ChartContainer>
  );
}
