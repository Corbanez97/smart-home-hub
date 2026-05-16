'use client';

import React from 'react';
import styled from 'styled-components';

const SvgContainer = styled.div`
  width: 100%;
  height: 40px;
  margin-top: 0.5rem;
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

  const width = 200;
  const height = 40;
  const padding = 4;

  const points = data
    .map((val, idx) => {
      if (val === null) return null;
      const x = (idx / (data.length - 1)) * (width - 2 * padding) + padding;
      // Invert Y because 0 is top in SVG
      const y = height - padding - ((val - min) / range) * (height - 2 * padding);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .filter(Boolean)
    .join(' ');

  return (
    <SvgContainer>
      <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
        <polyline
          fill="none"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={points}
        />
      </svg>
    </SvgContainer>
  );
}
