'use client';

import React, { useState, useEffect } from 'react';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { Skeleton } from '../ui/skeleton';

const initialChartData = [
  { party: 'PDC', votes: 0, fill: 'var(--color-pdc)' },
  { party: 'NFP', votes: 0, fill: 'var(--color-nfp)' },
  { party: 'ADP', votes: 0, fill: 'var(--color-adp)' },
  { party: 'LPP', votes: 0, fill: 'var(--color-lpp)' },
  { party: 'UDP', votes: 0, fill: 'var(--color-udp)' },
];

const chartConfig = {
  votes: {
    label: 'Votes',
  },
  pdc: {
    label: 'PDC',
    color: 'hsl(var(--chart-1))',
  },
  nfp: {
    label: 'NFP',
    color: 'hsl(var(--chart-2))',
  },
  adp: {
    label: 'ADP',
    color: 'hsl(var(--chart-3))',
  },
  lpp: {
    label: 'LPP',
    color: 'hsl(var(--chart-4))',
  },
  udp: {
    label: 'UDP',
    color: 'hsl(var(--chart-5))',
  },
};

export function ElectionCharts() {
  const [chartData, setChartData] = useState(initialChartData);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Set initial random data on client mount to avoid hydration errors
    const timer = setTimeout(() => {
      setChartData((currentData) =>
        currentData.map((item) => ({
          ...item,
          votes: Math.floor(Math.random() * 5000) + 1000,
        }))
      );
      setIsLoading(false);
    }, 500);

    // Simulate real-time updates
    const interval = setInterval(() => {
      setChartData((currentData) =>
        currentData.map((item) => ({
          ...item,
          votes: item.votes + Math.floor(Math.random() * 100),
        }))
      );
    }, 3000);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, []);

  if (isLoading) {
    return (
      <div className="flex h-[250px] w-full items-center justify-center">
        <Skeleton className="h-full w-full" />
      </div>
    );
  }

  return (
    <ChartContainer
      config={chartConfig}
      className="min-h-[250px] w-full"
    >
      <BarChart data={chartData} accessibilityLayer>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="party"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
          stroke="hsl(var(--foreground))"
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
