'use client';

import React, { useState } from 'react';
import styled from 'styled-components';
import { Power, Monitor, Tv, Loader2 } from 'lucide-react';
import axios from 'axios';
import { theme } from '@/theme';

const ActionsContainer = styled.section`
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const Title = styled.h2`
  font-size: 1.5rem;
  color: ${theme.colors.textPrimary};
  font-weight: 600;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
`;

const ActionCard = styled.button`
  background-color: ${theme.colors.surface};
  border: 1px solid ${theme.colors.border};
  border-radius: 12px;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.02);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 15px rgba(0, 123, 255, 0.1);
    border-color: ${theme.colors.primary};
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
    transform: none;
  }
`;

const IconWrapper = styled.div<{ $active?: boolean }>`
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background-color: ${props => props.$active ? theme.colors.highlight : theme.colors.background};
  color: ${props => props.$active ? theme.colors.primary : theme.colors.textSecondary};
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;

  ${ActionCard}:hover & {
    background-color: ${theme.colors.highlight};
    color: ${theme.colors.primary};
  }
`;

const CardTitle = styled.h3`
  font-size: 1.1rem;
  font-weight: 500;
  color: ${theme.colors.textPrimary};
`;

const CardDescription = styled.p`
  font-size: 0.9rem;
  color: ${theme.colors.textSecondary};
  text-align: center;
`;

const API_URL = '/api/wol';

export default function QuickActions() {
  const [loading, setLoading] = useState(false);

  const handlePCTVOn = async () => {
    setLoading(true);
    try {
      // 1. Wake up the desktop
      await axios.post(`${API_URL}/computers/wake/desktop`);
      
      // 2. Turn on LG TV
      await axios.post(`${API_URL}/webos/turn_on/lgtv`);
      
      // 3. Wait a moment for TV to boot, then set source to HDMI-4
      // We might need to send this multiple times or wait depending on the TV speed
      setTimeout(async () => {
        try {
          await axios.post(`${API_URL}/webos/source/lgtv`, {
            input_label: "HDMI_4" // the exact label might need tweaking based on TV
          });
        } catch (e) {
          console.error("Failed to set HDMI input", e);
        }
      }, 5000);
      
    } catch (error) {
      console.error("Action failed:", error);
      alert("Failed to execute action. Check console.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ActionsContainer id="actions">
      <Title>Quick Actions</Title>
      <Grid>
        <ActionCard onClick={handlePCTVOn} disabled={loading}>
          <IconWrapper $active={loading}>
            {loading ? <Loader2 className="animate-spin" /> : <Power />}
          </IconWrapper>
          <CardTitle>PC & TV On</CardTitle>
          <CardDescription>
            Wakes up the desktop, turns on the LG TV and sets input to HDMI 4.
          </CardDescription>
        </ActionCard>
        
        {/* Future actions can go here */}
      </Grid>
    </ActionsContainer>
  );
}
