'use client';

import React from 'react';
import Navbar, { ShellContainer, MainContentWrapper } from '@/components/Navbar';
import QuickActions from '@/components/QuickActions';

export default function Home() {
  return (
    <ShellContainer>
      <Navbar />
      <MainContentWrapper>
        <QuickActions />
      </MainContentWrapper>
    </ShellContainer>
  );
}
