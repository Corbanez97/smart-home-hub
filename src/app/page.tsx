'use client';

import styled from 'styled-components';
import Navbar from '@/components/Navbar';
import QuickActions from '@/components/QuickActions';

const MainContainer = styled.main`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

const Content = styled.div`
  flex: 1;
  padding-top: 2rem;
`;

export default function Home() {
  return (
    <MainContainer>
      <Navbar />
      <Content>
        <QuickActions />
      </Content>
    </MainContainer>
  );
}
