/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react-hooks/set-state-in-effect */
'use client';

import React, { useEffect, useState, useCallback } from 'react';
import styled from 'styled-components';
import axios from 'axios';
import { Activity, RefreshCw, Server, AlertCircle, Clock, ShieldCheck, Database, Wifi, Phone, Cpu, Battery, HardDrive, Terminal } from 'lucide-react';
import Navbar, { ShellContainer, MainContentWrapper } from '@/components/Navbar';
import Sparkline from '@/components/Sparkline';
import { theme } from '@/theme';

const DashboardContainer = styled.div`
  padding: 3rem 2.5rem;
  display: flex;
  flex-direction: column;
  gap: 3.5rem;
  max-width: 1400px;
  width: 100%;
  margin: 0 auto;

  @media ${theme.breakpoints.mobile} {
    padding: 2rem 1.5rem;
    gap: 2.5rem;
  }
`;

const HeaderCard = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1.5rem;
  background: ${theme.colors.surface};
  backdrop-filter: ${theme.blur.glass};
  -webkit-backdrop-filter: ${theme.blur.glass};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.borderRadius.card};
  padding: 2.5rem;
  box-shadow: ${theme.shadows.lg};
  position: relative;
  overflow: hidden;
`;

const TitleArea = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  font-weight: 700;
  color: ${theme.colors.textPrimary};
  letter-spacing: -0.03em;
`;

const Subtitle = styled.p`
  color: ${theme.colors.textSecondary};
  font-size: 0.95rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 500;
`;

const RefreshBadge = styled.button<{ $refreshing?: boolean }>`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.85rem 1.5rem;
  background: ${theme.colors.surfaceSolid};
  color: ${theme.colors.primary};
  border: 1px solid rgba(0, 122, 255, 0.2);
  border-radius: ${theme.borderRadius.pill};
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);

  &:hover {
    transform: translateY(-1px);
    background: ${theme.colors.primary};
    color: #ffffff;
    box-shadow: 0 8px 25px rgba(0, 122, 255, 0.25);
  }

  svg {
    transition: transform 0.5s ease;
    transform: ${props => props.$refreshing ? 'rotate(360deg)' : 'none'};
  }
`;

const StatusPillRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: -1.5rem;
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

const SectionHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  margin-bottom: 1.5rem;

  .eyebrow {
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.15em;
    color: ${theme.colors.primary};
  }

  h2 {
    font-size: 1.85rem;
    font-weight: 700;
    color: ${theme.colors.textPrimary};
    letter-spacing: -0.02em;
  }

  p {
    font-size: 0.95rem;
    color: ${theme.colors.textSecondary};
  }
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1.5rem;
`;

const StatCard = styled.div<{ $tone: string }>`
  background: ${theme.colors.surface};
  backdrop-filter: ${theme.blur.glass};
  -webkit-backdrop-filter: ${theme.blur.glass};
  border: 1px solid ${props => 
    props.$tone === 'good' ? 'rgba(52, 199, 89, 0.4)' : 
    props.$tone === 'warn' ? 'rgba(255, 149, 0, 0.4)' : 
    props.$tone === 'bad' ? 'rgba(255, 59, 48, 0.4)' : theme.colors.border};
  border-radius: ${theme.borderRadius.card};
  padding: 1.75rem;
  display: flex;
  flex-direction: column;
  box-shadow: ${theme.shadows.md};
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);

  &:hover {
    transform: translateY(-3px);
    box-shadow: ${theme.shadows.hover};
  }

  .label {
    font-size: 0.85rem;
    color: ${theme.colors.textSecondary};
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    margin-bottom: 0.5rem;
  }

  .value {
    font-size: 2.25rem;
    font-weight: 800;
    letter-spacing: -0.04em;
    color: ${props => 
      props.$tone === 'good' ? theme.colors.success : 
      props.$tone === 'warn' ? theme.colors.warning : 
      props.$tone === 'bad' ? theme.colors.danger : theme.colors.textPrimary};
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 1.5rem;
`;

const ServiceCard = styled.div`
  background: ${theme.colors.surface};
  backdrop-filter: ${theme.blur.glass};
  -webkit-backdrop-filter: ${theme.blur.glass};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.borderRadius.card};
  padding: 2rem;
  box-shadow: ${theme.shadows.md};
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  display: flex;
  flex-direction: column;
  gap: 1.5rem;

  &:hover {
    border-color: rgba(0, 122, 255, 0.3);
    box-shadow: ${theme.shadows.hover};
    transform: translateY(-2px);
  }
`;

const ServiceCardTop = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;

  .group {
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    color: ${theme.colors.textSecondary};
    letter-spacing: 0.15em;
  }

  .title {
    font-size: 1.4rem;
    font-weight: 700;
    color: ${theme.colors.textPrimary};
    margin-top: 0.2rem;
    letter-spacing: -0.01em;

    a {
      color: ${theme.colors.primary};
      text-decoration: underline;
      &:hover {
        color: #0056b3;
      }
    }
  }
`;

const StatusPillBadge = styled.span<{ $online: boolean }>`
  padding: 0.45rem 1rem;
  border-radius: ${theme.borderRadius.pill};
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  background: ${props => props.$online ? theme.colors.successLight : theme.colors.dangerLight};
  color: ${props => props.$online ? theme.colors.success : theme.colors.danger};
  border: 1px solid ${props => props.$online ? 'rgba(52, 199, 89, 0.3)' : 'rgba(255, 59, 48, 0.3)'};
`;

const AvailBadge = styled(StatusPillBadge)<{ $pct: number }>`
  background: ${props => props.$pct > 99 ? theme.colors.successLight : props.$pct > 90 ? theme.colors.warningLight : theme.colors.dangerLight};
  color: ${props => props.$pct > 99 ? theme.colors.success : props.$pct > 90 ? theme.colors.warning : theme.colors.danger};
  border-color: ${props => props.$pct > 99 ? 'rgba(52, 199, 89, 0.3)' : props.$pct > 90 ? 'rgba(255, 149, 0, 0.3)' : 'rgba(255, 59, 48, 0.3)'};
`;

const MetaBento = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.75rem;

  .full-width {
    grid-column: 1 / -1;
  }
`;

const MetaBox = styled.div`
  background: rgba(255, 255, 255, 0.45);
  border: 1px solid rgba(255, 255, 255, 0.6);
  border-radius: 16px;
  padding: 0.75rem 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  dt {
    font-size: 0.75rem;
    text-transform: uppercase;
    color: ${theme.colors.textSecondary};
    font-weight: 600;
    letter-spacing: 0.05em;
  }

  dd {
    font-size: 0.95rem;
    font-weight: 600;
    color: ${theme.colors.textPrimary};
  }

  .truncate {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;

const BentoContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
`;

const BentoRow = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
`;

const BentoCard = styled.div`
  background: ${theme.colors.surface};
  backdrop-filter: ${theme.blur.glass};
  -webkit-backdrop-filter: ${theme.blur.glass};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.borderRadius.card};
  padding: 2rem;
  box-shadow: ${theme.shadows.md};
  display: flex;
  flex-direction: column;
  gap: 1.25rem;

  h3 {
    color: ${theme.colors.primary};
    font-size: 1.35rem;
    font-weight: 700;
    letter-spacing: -0.01em;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
`;

const TelemetryList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const TelemetryRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.85rem 1.25rem;
  background: rgba(255, 255, 255, 0.45);
  border: 1px solid rgba(255, 255, 255, 0.6);
  border-radius: 16px;
  font-size: 0.95rem;
  transition: background 0.2s;

  &:hover {
    background: rgba(255, 255, 255, 0.75);
  }

  .label {
    color: ${theme.colors.textSecondary};
    font-weight: 600;
  }

  .value {
    color: ${theme.colors.textPrimary};
    font-weight: 700;
    word-break: break-all;
    max-width: 60%;
    text-align: right;
  }
`;

const EventFeed = styled.div`
  display: flex;
  flex-direction: column;
  max-height: 400px;
  overflow-y: auto;
  padding-right: 0.5rem;
`;

const EventRow = styled.div`
  display: grid;
  grid-template-columns: 16px 1fr auto;
  gap: 1.25rem;
  align-items: center;
  padding: 1rem 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.5);

  &:last-child {
    border-bottom: none;
  }

  .dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: ${theme.colors.primary};
    box-shadow: 0 0 10px ${theme.colors.primary};
  }

  .body {
    display: flex;
    flex-wrap: wrap;
    gap: 0.65rem;
    align-items: baseline;

    .service {
      font-weight: 700;
      color: ${theme.colors.textPrimary};
      font-size: 1rem;
    }

    .event {
      color: ${theme.colors.textSecondary};
      font-size: 0.9rem;
      font-weight: 600;
    }

    .detail {
      font-size: 0.9rem;
      color: ${theme.colors.textSecondary};
      width: 100%;
    }
  }

  .time {
    font-size: 0.85rem;
    color: ${theme.colors.textSecondary};
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }
`;

const EmptyState = styled.div`
  padding: 3rem;
  text-align: center;
  color: ${theme.colors.textSecondary};
  font-style: italic;
  background: rgba(255, 255, 255, 0.3);
  border-radius: 20px;
  border: 1px dashed rgba(255, 255, 255, 0.6);
`;

const DASHBOARD_API_URL = '/api/termux';

export default function DashboardPage() {
  const [data, setData] = useState<any>(null);
  const [logData, setLogData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [clientTime, setClientTime] = useState<string>('');

  useEffect(() => {
    setClientTime(new Date().toLocaleTimeString());
  }, []);

  const fetchData = useCallback(async () => {
    setRefreshing(true);
    setError(null);
    try {
      const [statusRes, logRes] = await Promise.all([
        axios.get(`${DASHBOARD_API_URL}/api/status`),
        axios.get(`${DASHBOARD_API_URL}/api/uptime-log`),
      ]);
      setData(statusRes.data);
      setLogData(logRes.data);
      setClientTime(new Date().toLocaleTimeString());
    } catch (err: any) {
      console.error('Error fetching dashboard telemetry:', err);
      setError('Failed to load dashboard data. Check network or always-on host connectivity.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
    const interval = setInterval(() => {
      fetchData();
    }, 15000);
    return () => clearInterval(interval);
  }, [fetchData]);

  const sparklineSeries = React.useMemo(() => {
    if (!logData?.entries || !Array.isArray(logData.entries)) return { services: [], battery: [], memory: [], cpu: [] };
    const entries = logData.entries;
    return {
      services: entries.map((e: any) => e.services ? e.services.filter((s: any) => s.is_online).length : null),
      battery: entries.map((e: any) => e.battery && e.battery.percentage !== undefined ? e.battery.percentage : null),
      memory: entries.map((e: any) => e.memory && e.memory.used_pct !== undefined ? e.memory.used_pct : null),
      cpu: entries.map((e: any) => e.loadavg && e.loadavg["1m"] !== undefined ? e.loadavg["1m"] : null),
    };
  }, [logData]);

  if (loading && !data) {
    return (
      <ShellContainer>
        <Navbar />
        <MainContentWrapper style={{ alignItems: 'center', justifyContent: 'center', minHeight: '80vh' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem', background: 'rgba(255, 255, 255, 0.65)', padding: '3rem', borderRadius: '28px', backdropFilter: 'blur(28px)', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
            <RefreshCw className="animate-spin" size={48} color={theme.colors.primary} />
            <p style={{ color: theme.colors.textSecondary, fontWeight: 600, fontSize: '1.1rem' }}>Connecting to Android Host Telemetry...</p>
          </div>
        </MainContentWrapper>
      </ShellContainer>
    );
  }

  const { headline_stats = [], services = [], history_summary = [], recent_events = [], sections = {}, timestamp = '' } = data || {};

  return (
    <ShellContainer>
      <Navbar />
      <MainContentWrapper>
        <DashboardContainer>
          {error && (
            <div style={{ padding: '1.25rem 1.75rem', background: 'rgba(255, 59, 48, 0.15)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255, 59, 48, 0.4)', color: '#d70015', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '1rem', fontWeight: 600 }}>
              <AlertCircle size={22} />
              <span>{error}</span>
            </div>
          )}

          <HeaderCard>
            <TitleArea>
              <Title>Android Termux Telemetry</Title>
              <Subtitle>
                <Clock size={18} /> Last refreshed at {timestamp || clientTime}
              </Subtitle>
            </TitleArea>
            <RefreshBadge onClick={fetchData} $refreshing={refreshing}>
              <RefreshCw size={18} />
              <span>Refresh Telemetry</span>
            </RefreshBadge>
          </HeaderCard>

          <StatusPillRow>
            <StatusPill $tone="good">
              <div className="icon-circle"><Server size={14} /></div>
              <span>Daemon: Connected</span>
            </StatusPill>
            <StatusPill $tone="blue">
              <div className="icon-circle"><Cpu size={14} /></div>
              <span>Host: Android 14 Core</span>
            </StatusPill>
            <StatusPill $tone="good">
              <div className="icon-circle"><ShieldCheck size={14} /></div>
              <span>Firewall: Active Secure</span>
            </StatusPill>
          </StatusPillRow>

          {/* Headline Stats */}
          <StatsGrid>
            {headline_stats.map((stat: any) => {
              const seriesKey = stat.id === 'services' ? 'services' : stat.id === 'battery' ? 'battery' : stat.id === 'memory' ? 'memory' : stat.id === 'cpu' ? 'cpu' : null;
              return (
                <StatCard key={stat.id} $tone={stat.tone}>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span className="label">{stat.label}</span>
                    <span className="value">{stat.value}</span>
                  </div>
                  {seriesKey && sparklineSeries[seriesKey]?.length > 0 && (
                    <Sparkline 
                      data={sparklineSeries[seriesKey]} 
                      color={stat.tone === 'good' ? theme.colors.success : stat.tone === 'warn' ? theme.colors.warning : stat.tone === 'bad' ? theme.colors.danger : theme.colors.primary} 
                    />
                  )}
                </StatCard>
              );
            })}
          </StatsGrid>

          {/* Runtime Services */}
          <section id="services">
            <SectionHeader>
              <span className="eyebrow">Current Process State</span>
              <h2>Runtime Services</h2>
              <p>Live status of all monitored PM2 processes and the Termux SSH daemon.</p>
            </SectionHeader>
            <Grid>
              {services.map((service: any) => (
                <ServiceCard key={service.name}>
                  <ServiceCardTop>
                    <div>
                      <span className="group">{service.group}</span>
                      <h3 className="title">
                        {service.port && service.is_online ? (
                          <a href={`http://${window.location.hostname}:${service.port}`} target="_blank" rel="noreferrer">
                            {service.name}
                          </a>
                        ) : (
                          service.name
                        )}
                      </h3>
                    </div>
                    <StatusPillBadge $online={service.is_online}>{service.status}</StatusPillBadge>
                  </ServiceCardTop>
                  <MetaBento>
                    <MetaBox>
                      <dt>Uptime</dt>
                      <dd>{service.uptime || 'N/A'}</dd>
                    </MetaBox>
                    <MetaBox>
                      <dt>PID</dt>
                      <dd>{service.pid || 'N/A'}</dd>
                    </MetaBox>
                    <MetaBox>
                      <dt>Restarts</dt>
                      <dd>{service.restarts !== null && service.restarts !== undefined ? service.restarts : 'N/A'}</dd>
                    </MetaBox>
                    <MetaBox className="full-width">
                      <dt>Details</dt>
                      <dd className="truncate" title={service.details}>{service.details || 'None'}</dd>
                    </MetaBox>
                  </MetaBento>
                </ServiceCard>
              ))}
            </Grid>
          </section>

          {/* Uptime History */}
          <section id="history">
            <SectionHeader>
              <span className="eyebrow">Observed Stability</span>
              <h2>Uptime History</h2>
              <p>Continuous sample-based stability logs recorded on disk for all tracked daemons.</p>
            </SectionHeader>
            <Grid>
              {history_summary.map((item: any) => (
                <ServiceCard key={item.name}>
                  <ServiceCardTop>
                    <div>
                      <span className="group">{item.group}</span>
                      <h3 className="title">
                        {item.port ? (
                          <a href={`http://${window.location.hostname}:${item.port}`} target="_blank" rel="noreferrer">
                            {item.name}
                          </a>
                        ) : (
                          item.name
                        )}
                      </h3>
                    </div>
                    <AvailBadge $pct={item.online_pct} $online={item.online_pct > 90}>
                      {item.online_pct}%
                    </AvailBadge>
                  </ServiceCardTop>
                  <MetaBento>
                    <MetaBox>
                      <dt>Samples</dt>
                      <dd>{item.samples}</dd>
                    </MetaBox>
                    <MetaBox>
                      <dt>Restarts</dt>
                      <dd>{item.restart_events}</dd>
                    </MetaBox>
                    <MetaBox>
                      <dt>Latest Uptime</dt>
                      <dd>{item.latest_uptime || 'N/A'}</dd>
                    </MetaBox>
                    <MetaBox className="full-width">
                      <dt>Last Restart</dt>
                      <dd className="truncate" title={item.last_restart_at}>{item.last_restart_at || 'Never'}</dd>
                    </MetaBox>
                  </MetaBento>
                </ServiceCard>
              ))}
              {history_summary.length === 0 && (
                <EmptyState>No uptime history samples recorded yet.</EmptyState>
              )}
            </Grid>
          </section>

          {/* Recent Events Feed */}
          <section id="events">
            <SectionHeader>
              <span className="eyebrow">Audit Log</span>
              <h2>Recent Service Events</h2>
              <p>Activity timeline observed across process monitoring cycles.</p>
            </SectionHeader>
            <BentoCard style={{ padding: '2rem 2.5rem' }}>
              <EventFeed>
                {recent_events.map((ev: any, idx: number) => (
                  <EventRow key={idx}>
                    <div className="dot" />
                    <div className="body">
                      <span className="service">{ev.service}</span>
                      <span className="event">· {ev.event}</span>
                      <span className="detail">{ev.detail}</span>
                    </div>
                    <span className="time">{ev.timestamp ? (ev.timestamp.includes('T') ? ev.timestamp.split('T')[1].slice(0, 8) : ev.timestamp) : ''}</span>
                  </EventRow>
                ))}
                {recent_events.length === 0 && (
                  <EmptyState>No recent service events observed.</EmptyState>
                )}
              </EventFeed>
            </BentoCard>
          </section>

          {/* System Telemetry Bento */}
          <section id="device-telemetry">
            <SectionHeader>
              <span className="eyebrow">Hardware Telemetry</span>
              <h2>System & Connectivity Matrix</h2>
              <p>Hardware, radio, memory, and interface status segmented by category.</p>
            </SectionHeader>
            <BentoContainer>
              <BentoRow>
                <BentoCard>
                  <h3><Phone size={22} /> Device Hardware</h3>
                  <TelemetryList>
                    {(sections.device_rows || []).map((row: any, i: number) => (
                      <TelemetryRow key={i}>
                        <span className="label">{row.label}</span>
                        <span className="value">{row.value}</span>
                      </TelemetryRow>
                    ))}
                  </TelemetryList>
                </BentoCard>

                <BentoCard>
                  <h3><Battery size={22} /> Battery Subsystem</h3>
                  <TelemetryList>
                    {(sections.battery_rows || []).map((row: any, i: number) => (
                      <TelemetryRow key={i}>
                        <span className="label">{row.label}</span>
                        <span className="value">{row.value}</span>
                      </TelemetryRow>
                    ))}
                  </TelemetryList>
                </BentoCard>

                <BentoCard>
                  <h3><Database size={22} /> Memory Allocation</h3>
                  <TelemetryList>
                    {(sections.memory_rows || []).map((row: any, i: number) => (
                      <TelemetryRow key={i}>
                        <span className="label">{row.label}</span>
                        <span className="value">{row.value}</span>
                      </TelemetryRow>
                    ))}
                  </TelemetryList>
                </BentoCard>
              </BentoRow>

              <BentoRow>
                <BentoCard>
                  <h3><HardDrive size={22} /> Storage Volumes</h3>
                  <TelemetryList>
                    {(sections.storage_rows || []).map((row: any, i: number) => (
                      <TelemetryRow key={i}>
                        <span className="label">{row.label}</span>
                        <span className="value">{row.value}</span>
                      </TelemetryRow>
                    ))}
                  </TelemetryList>
                </BentoCard>

                <BentoCard>
                  <h3><Cpu size={22} /> Load Averages</h3>
                  <TelemetryList>
                    {(sections.load_rows || []).map((row: any, i: number) => (
                      <TelemetryRow key={i}>
                        <span className="label">{row.label}</span>
                        <span className="value">{row.value}</span>
                      </TelemetryRow>
                    ))}
                  </TelemetryList>
                </BentoCard>

                <BentoCard>
                  <h3><Wifi size={22} /> Wi-Fi & Radios</h3>
                  <TelemetryList>
                    {(sections.network_rows || []).map((row: any, i: number) => (
                      <TelemetryRow key={i}>
                        <span className="label">{row.label}</span>
                        <span className="value">{row.value}</span>
                      </TelemetryRow>
                    ))}
                    {(sections.network_rows || []).length === 0 && (
                      <div style={{ textAlign: 'center', opacity: 0.6, padding: '1rem' }}>No Wi-Fi data</div>
                    )}
                  </TelemetryList>
                </BentoCard>
              </BentoRow>

              <BentoRow>
                <BentoCard style={{ gridColumn: '1 / -1' }}>
                  <h3><Terminal size={22} /> Connectivity Gateways</h3>
                  <TelemetryList>
                    {(data?.device_status?.connectivity_checks || []).map((check: any, idx: number) => (
                      <TelemetryRow key={idx}>
                        <span className="label" style={{ maxWidth: '40%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {check.url.split('//')[1] || check.url}
                        </span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                          <span style={{ fontSize: '0.85rem', fontWeight: 600, color: theme.colors.textSecondary }}>{check.latency_ms}ms</span>
                          <StatusPillBadge $online={check.ok}>{check.ok ? 'OK' : 'FAIL'}</StatusPillBadge>
                        </div>
                      </TelemetryRow>
                    ))}
                    {(data?.device_status?.connectivity_checks || []).length === 0 && (
                      <div style={{ textAlign: 'center', opacity: 0.6, padding: '1.5rem' }}>No connectivity check data</div>
                    )}
                  </TelemetryList>
                </BentoCard>
              </BentoRow>
            </BentoContainer>
          </section>
        </DashboardContainer>
      </MainContentWrapper>
    </ShellContainer>
  );
}
