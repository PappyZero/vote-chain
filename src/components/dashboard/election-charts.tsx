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
  { party: 'PDC', votes: 0, fill: 'var(--color-pdc)' },
  { party: 'NFP', votes: 0, fill: 'var(--color-nfp)' },
  { party: 'ADP', votes: 0, fill: 'var(--color-adp)' },
  { party: 'LPP', votes: 0, fill: 'var(--color-lpp)' },
  { party: 'UDP', votes: 0, fill: 'var(--color-udp)' },
];

const universityChartData = [
  { party: 'InnovateU', votes: 0, fill: 'var(--color-innovateu)' },
  { party: 'StudentFirst', votes: 0, fill: 'var(--color-studentfirst)' },
  {
    party: 'Progressive Alliance',
    votes: 0,
    fill: 'var(--color-progressive)',
  },
  { party: 'United Scholars', votes: 0, fill: 'var(--color-scholars)' },
];

const chartConfig = {
  votes: {
    label: 'Votes',
  },
  // National
  pdc: { label: 'PDC', color: 'hsl(var(--chart-1))' },
  nfp: { label: 'NFP', color: 'hsl(var(--chart-2))' },
  adp: { label: 'ADP', color: 'hsl(var(--chart-3))' },
  lpp: { label: 'LPP', color: 'hsl(var(--chart-4))' },
  udp: { label: 'UDP', color: 'hsl(var(--chart-5))' },
  // University
  innovateu: { label: 'InnovateU', color: 'hsl(var(--chart-1))' },
  studentfirst: { label: 'StudentFirst', color: 'hsl(var(--chart-2))' },
  progressive: {
    label: 'Progressive Alliance',
    color: 'hsl(var(--chart-3))',
  },
  scholars: { label: 'United Scholars', color: 'hsl(var(--chart-4))' },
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
    setChartData(
      electionType === 'university' ? universityChartData : nationalChartData
    );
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
