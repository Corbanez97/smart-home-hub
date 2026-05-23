'use client';

import React, { useState, useEffect, useCallback } from 'react';
import styled from 'styled-components';
import { Power, Tv, Loader2, Shield, Wifi, Zap, Lock } from 'lucide-react';
import axios from 'axios';
import { theme } from '@/theme';

const ActionsContainer = styled.section`
  padding: 3rem 2.5rem;
  display: flex;
  flex-direction: column;
  gap: 3.5rem;
  max-width: 1300px;
  width: 100%;
  margin: 0 auto;

  @media ${theme.breakpoints.mobile} {
    padding: 2rem 1.5rem;
    gap: 2.5rem;
  }
`;

const HomeHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  font-weight: 700;
  color: ${theme.colors.textPrimary};
  letter-spacing: -0.03em;
`;

const StatusPillRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
`;

const StatusPill = styled.div<{ $tone?: string }>`
  background: ${theme.colors.surface};
  backdrop-filter: ${theme.blur.glass};
  -webkit-backdrop-filter: ${theme.blur.glass};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.borderRadius.pill};
  padding: 0.65rem 1.25rem;
  display: flex;
  align-items: center;
  gap: 0.65rem;
  font-size: 0.85rem;
  font-weight: 600;
  color: ${theme.colors.textPrimary};
  box-shadow: ${theme.shadows.sm};
  transition: all 0.2s ease;

  &:hover {
    transform: translateY(-1px);
    background: ${theme.colors.surfaceHover};
  }

  .icon-circle {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: ${props =>
    props.$tone === 'good' ? theme.colors.successLight :
      props.$tone === 'warn' ? theme.colors.warningLight :
        props.$tone === 'blue' ? theme.colors.primaryLight : 'rgba(0,0,0,0.05)'};
    color: ${props =>
    props.$tone === 'good' ? theme.colors.success :
      props.$tone === 'warn' ? theme.colors.warning :
        props.$tone === 'blue' ? theme.colors.primary : theme.colors.textSecondary};
  }
`;

const SectionContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
`;

const SectionTitle = styled.h2`
  font-size: 1.35rem;
  font-weight: 700;
  color: ${theme.colors.textPrimary};
  letter-spacing: -0.02em;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const AccessoriesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 1.5rem;
`;

const AccessoryCard = styled.button<{ $active?: boolean }>`
  background: ${props => props.$active ? 'rgba(255, 255, 255, 0.95)' : theme.colors.surface};
  backdrop-filter: ${theme.blur.glass};
  -webkit-backdrop-filter: ${theme.blur.glass};
  border: 1px solid ${props => props.$active ? theme.colors.primary : theme.colors.border};
  border-radius: ${theme.borderRadius.card};
  padding: 2rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 200px;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: ${props => props.$active ? '0 15px 35px rgba(0, 122, 255, 0.25), inset 0 1px 0 #ffffff' : theme.shadows.md};
  text-align: left;
  position: relative;
  overflow: hidden;

  &:hover {
    transform: translateY(-3px);
    box-shadow: ${theme.shadows.hover};
    border-color: rgba(0, 122, 255, 0.3);
  }

  &:active {
    transform: scale(0.98);
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
    transform: none;
  }
`;

const CardTop = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
`;

const IconBadge = styled.div<{ $tone?: string }>`
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: ${props =>
    props.$tone === 'primary' ? theme.colors.primaryLight :
      props.$tone === 'warning' ? theme.colors.warningLight : 'rgba(0,0,0,0.05)'};
  color: ${props =>
    props.$tone === 'primary' ? theme.colors.primary :
      props.$tone === 'warning' ? theme.colors.warning : theme.colors.textSecondary};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  transition: all 0.3s ease;

  ${AccessoryCard}:hover & {
    transform: scale(1.1);
  }
`;

const StatusIndicator = styled.span<{ $active?: boolean }>`
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  padding: 0.4rem 0.85rem;
  border-radius: 999px;
  background: ${props => props.$active ? theme.colors.primaryLight : 'rgba(0,0,0,0.06)'};
  color: ${props => props.$active ? theme.colors.primary : theme.colors.textSecondary};
`;

const CardText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;

  h3 {
    font-size: 1.35rem;
    font-weight: 700;
    color: ${theme.colors.textPrimary};
    letter-spacing: -0.01em;
  }

  p {
    font-size: 0.95rem;
    color: ${theme.colors.textSecondary};
    line-height: 1.4;
  }
`;

const API_URL = '/api/wol';

export default function QuickActions() {
  const [loading, setLoading] = useState(false);
  const [tvLoading, setTvLoading] = useState(false);
  const [tvStatus, setTvStatus] = useState<boolean>(false);
  const [pcStatus, setPcStatus] = useState<boolean>(false);
  const [tvCurrentSource, setTvCurrentSource] = useState<{ id?: string; appId?: string; label?: string } | null>(null);

  const fetchStatuses = useCallback(async () => {
    try {
      const [pcRes, tvRes] = await Promise.all([
        axios.get(`${API_URL}/computers/status/desktop`),
        axios.get(`${API_URL}/webos/status/lgtv`)
      ]);
      setPcStatus(!!pcRes.data.online);
      setTvStatus(!!tvRes.data.online);
      setTvCurrentSource(tvRes.data.current_source || null);
    } catch (err) {
      console.error("Failed to fetch device statuses", err);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchStatuses();
    const interval = setInterval(fetchStatuses, 5000);

    const handleFocus = () => {
      fetchStatuses();
    };
    window.addEventListener('focus', handleFocus);

    return () => {
      clearInterval(interval);
      window.removeEventListener('focus', handleFocus);
    };
  }, [fetchStatuses]);

  const isTvOnHdmi4PC = !!(
    tvStatus &&
    tvCurrentSource &&
    (tvCurrentSource.id?.toLowerCase().includes('hdmi4') || tvCurrentSource.appId?.toLowerCase().includes('hdmi4')) &&
    tvCurrentSource.label?.toLowerCase() === 'pc'
  );

  const isPCTVActive = pcStatus && isTvOnHdmi4PC;

  const handlePCTVToggle = async () => {
    setLoading(true);
    try {
      if (isPCTVActive) {
        await Promise.all([
          axios.post(`${API_URL}/computers/hibernate/desktop`),
          axios.post(`${API_URL}/webos/turn_off/lgtv`)
        ]);
        setPcStatus(false);
        setTvStatus(false);
        setTvCurrentSource(null);
      } else {
        const wakePC = !pcStatus ? axios.post(`${API_URL}/computers/wake/desktop`) : Promise.resolve();
        const turnOnTV = !tvStatus ? axios.post(`${API_URL}/webos/turn_on/lgtv`) : Promise.resolve();
        
        await Promise.all([wakePC, turnOnTV]);

        const delay = tvStatus ? 500 : 5000;
        setTimeout(async () => {
          try {
            await axios.post(`${API_URL}/webos/source/lgtv`, {
              input_label: "HDMI_4"
            });
            fetchStatuses();
          } catch (err) {
            console.error("Failed to set HDMI input", err);
          }
        }, delay);
      }
      setTimeout(fetchStatuses, 1500);
    } catch (error) {
      console.error("PC & TV Toggle action failed:", error);
      alert("Failed to execute action. Check console.");
    } finally {
      setLoading(false);
    }
  };

  const toggleTvPower = async () => {
    setTvLoading(true);
    try {
      if (!tvStatus) {
        await axios.post(`${API_URL}/webos/turn_on/lgtv`);
      } else {
        await axios.post(`${API_URL}/webos/turn_off/lgtv`);
      }
      setTimeout(fetchStatuses, 1500);
    } catch (err) {
      console.error("TV toggle failed", err);
    } finally {
      setTvLoading(false);
    }
  };

  return (
    <ActionsContainer id="actions">
      <HomeHeader>
        <Title>My Home</Title>
      </HomeHeader>

      {/* Accessories & Quick Actions */}
      <SectionContainer>
        <SectionTitle>Controls & Displays</SectionTitle>
        <AccessoriesGrid>
          <AccessoryCard $active={loading || isPCTVActive} onClick={handlePCTVToggle} disabled={loading}>
            <CardTop>
              <IconBadge $tone="primary">
                {loading ? <Loader2 className="animate-spin" size={28} /> : <Power size={28} />}
              </IconBadge>
              <StatusIndicator $active={loading || isPCTVActive}>
                {loading ? (isPCTVActive ? 'Stopping...' : 'Starting...') : isPCTVActive ? 'Active' : 'Standby'}
              </StatusIndicator>
            </CardTop>
            <CardText>
              <h3>PC & TV Power</h3>
              <p>Toggles PC and TV. Wakes workstation and sets TV to HDMI 4, or hibernates PC and powers off TV.</p>
            </CardText>
          </AccessoryCard>

          <AccessoryCard onClick={toggleTvPower} disabled={tvLoading} $active={tvStatus}>
            <CardTop>
              <IconBadge $tone="warning">
                {tvLoading ? <Loader2 className="animate-spin" size={28} /> : <Tv size={28} />}
              </IconBadge>
              <StatusIndicator $active={tvStatus}>
                {tvLoading ? 'Sending...' : tvStatus ? 'Online' : 'Off'}
              </StatusIndicator>
            </CardTop>
            <CardText>
              <h3>LG OLED Display</h3>
              <p>Direct WebOS power management and input matrix control.</p>
            </CardText>
          </AccessoryCard>
        </AccessoriesGrid>
      </SectionContainer>
    </ActionsContainer>
  );
}

