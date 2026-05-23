'use client';

import React from 'react';
import styled from 'styled-components';

const SvgContainer = styled.div`
  width: 100%;
  height: 48px;
  margin-top: 0.75rem;
`;

interface SparklineProps {
  data: (number | null)[];
  color: string;
}

export default function Sparkline({ data, color }: SparklineProps) {
  const validData = data.filter((d): d is number => d !== null);
  if (validData.length < 2) return <SvgContainer />;

  const min = Math.min(...validData);
  const max = Math.max(...validData);
  const range = max - min === 0 ? 1 : max - min;

  const width = 220;
  const height = 48;
  const padding = 6;

  const points = data
    .map((val, idx) => {
      if (val === null) return null;
      const x = (idx / (data.length - 1)) * (width - 2 * padding) + padding;
      const y = height - padding - ((val - min) / range) * (height - 2 * padding);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .filter(Boolean)
    .join(' ');

  return (
    <SvgContainer>
      <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
        <defs>
          <linearGradient id={`grad-${color.replace('#', '')}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={color} stopOpacity="0.25" />
            <stop offset="100%" stopColor={color} stopOpacity="0.0" />
          </linearGradient>
        </defs>
        <polyline
          fill="none"
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={points}
          style={{ filter: `drop-shadow(0 4px 8px ${color}60)` }}
        />
      </svg>
    </SvgContainer>
  );
}
