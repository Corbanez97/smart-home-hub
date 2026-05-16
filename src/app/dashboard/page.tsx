'use client';

import React, { useEffect, useState, useCallback } from 'react';
import styled from 'styled-components';
import axios from 'axios';
import { Activity, RefreshCw, Server, AlertCircle, Clock, ShieldCheck, Database, Wifi, Phone } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Sparkline from '@/components/Sparkline';
import { theme } from '@/theme';

const DashboardShell = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: ${theme.colors.background};
`;

const MainContent = styled.main`
  max-width: 1400px;
  width: 100%;
  margin: 0 auto;
  padding: 2rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
`;

const Header = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 1.5rem;
  background: ${theme.colors.surface};
  border: 1px solid ${theme.colors.border};
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.03);
`;

const TitleArea = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const Title = styled.h1`
  font-size: 2.2rem;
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
`;

const RefreshBadge = styled.button<{ $refreshing?: boolean }>`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem 1.2rem;
  background-color: ${theme.colors.highlight};
  color: ${theme.colors.primary};
  border: 1px solid rgba(0, 123, 255, 0.2);
  border-radius: 999px;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background-color: ${theme.colors.primary};
    color: #ffffff;
  }

  svg {
    transition: transform 0.5s ease;
    transform: ${props => props.$refreshing ? 'rotate(360deg)' : 'none'};
  }
`;

const SectionHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  margin-bottom: 1.5rem;

  .eyebrow {
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.15em;
    color: ${theme.colors.primary};
  }

  h2 {
    font-size: 1.75rem;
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
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1.25rem;
`;

const StatCard = styled.div<{ $tone: string }>`
  background: ${theme.colors.surface};
  border: 1px solid ${props => 
    props.$tone === 'good' ? '#28a745' : 
    props.$tone === 'warn' ? '#ffc107' : 
    props.$tone === 'bad' ? '#dc3545' : theme.colors.border};
  border-radius: 16px;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.02);
  transition: transform 0.2s;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(0, 123, 255, 0.08);
  }

  .label {
    font-size: 0.85rem;
    color: ${theme.colors.textSecondary};
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-bottom: 0.5rem;
  }

  .value {
    font-size: 2rem;
    font-weight: 800;
    letter-spacing: -0.04em;
    color: ${props => 
      props.$tone === 'good' ? '#28a745' : 
      props.$tone === 'warn' ? '#d39e00' : 
      props.$tone === 'bad' ? '#dc3545' : theme.colors.textPrimary};
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 1.5rem;
`;

const Card = styled.div`
  background: ${theme.colors.surface};
  border: 1px solid ${theme.colors.border};
  border-radius: 20px;
  padding: 1.75rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.03);
  transition: all 0.2s ease;

  &:hover {
    border-color: rgba(0, 123, 255, 0.3);
    box-shadow: 0 8px 30px rgba(0, 123, 255, 0.06);
  }
`;

const ServiceCardTop = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 1.25rem;

  .group {
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    color: ${theme.colors.textSecondary};
    letter-spacing: 0.1em;
  }

  .title {
    font-size: 1.3rem;
    font-weight: 700;
    color: ${theme.colors.textPrimary};
    margin-top: 0.2rem;

    a {
      color: ${theme.colors.primary};
      text-decoration: underline;
      &:hover {
        color: #0056b3;
      }
    }
  }
`;

const StatusPill = styled.span<{ $online: boolean }>`
  padding: 0.35rem 0.8rem;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  background-color: ${props => props.$online ? 'rgba(40, 167, 69, 0.12)' : 'rgba(220, 53, 69, 0.12)'};
  color: ${props => props.$online ? '#28a745' : '#dc3545'};
  border: 1px solid ${props => props.$online ? 'rgba(40, 167, 69, 0.3)' : 'rgba(220, 53, 69, 0.3)'};
`;

const AvailBadge = styled(StatusPill)<{ $pct: number }>`
  background-color: ${props => props.$pct > 99 ? 'rgba(40, 167, 69, 0.12)' : props.$pct > 90 ? 'rgba(255, 193, 7, 0.12)' : 'rgba(220, 53, 69, 0.12)'};
  color: ${props => props.$pct > 99 ? '#28a745' : props.$pct > 90 ? '#d39e00' : '#dc3545'};
  border-color: ${props => props.$pct > 99 ? 'rgba(40, 167, 69, 0.3)' : props.$pct > 90 ? 'rgba(255, 193, 7, 0.3)' : 'rgba(220, 53, 69, 0.3)'};
`;

const MetaGrid = styled.dl`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;

  .full-width {
    grid-column: 1 / -1;
  }

  dt {
    font-size: 0.75rem;
    text-transform: uppercase;
    color: ${theme.colors.textSecondary};
    font-weight: 600;
    margin-bottom: 0.2rem;
  }

  dd {
    font-size: 0.95rem;
    font-weight: 500;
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
  gap: 3rem;
`;

const BentoRow = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;

  th, td {
    padding: 0.8rem 0.5rem;
    border-bottom: 1px solid ${theme.colors.border};
    font-size: 0.9rem;
  }

  th {
    text-align: left;
    color: ${theme.colors.textSecondary};
    font-weight: 600;
    width: 45%;
  }

  td {
    color: ${theme.colors.textPrimary};
    font-weight: 500;
    word-break: break-all;
  }

  tr:last-child th, tr:last-child td {
    border-bottom: none;
  }
`;

const EventFeed = styled.div`
  display: flex;
  flex-direction: column;
  max-height: 400px;
  overflow-y: auto;
  padding-right: 0.5rem;

  &::-webkit-scrollbar {
    width: 6px;
  }
  &::-webkit-scrollbar-track {
    background: ${theme.colors.background};
  }
  &::-webkit-scrollbar-thumb {
    background: ${theme.colors.border};
    border-radius: 10px;
  }
  &::-webkit-scrollbar-thumb:hover {
    background: ${theme.colors.textSecondary};
  }
`;

const EventRow = styled.div`
  display: grid;
  grid-template-columns: 16px 1fr auto;
  gap: 1rem;
  align-items: baseline;
  padding: 0.8rem 0;
  border-bottom: 1px solid ${theme.colors.border};

  &:last-child {
    border-bottom: none;
  }

  .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background-color: ${theme.colors.primary};
    align-self: center;
  }

  .body {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    align-items: baseline;

    .service {
      font-weight: 700;
      color: ${theme.colors.textPrimary};
      font-size: 0.95rem;
    }

    .event {
      color: ${theme.colors.textSecondary};
      font-size: 0.85rem;
    }

    .detail {
      font-size: 0.85rem;
      color: ${theme.colors.textSecondary};
      opacity: 0.8;
      width: 100%;
    }
  }

  .time {
    font-size: 0.8rem;
    color: ${theme.colors.textSecondary};
    font-variant-numeric: tabular-nums;
  }
`;

const EmptyState = styled.div`
  padding: 3rem;
  text-align: center;
  color: ${theme.colors.textSecondary};
  font-style: italic;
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
    }, 15000); // 15s refresh matching android-termux-dashboard
    return () => clearInterval(interval);
  }, [fetchData]);

  // Prepare series data for sparklines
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
      <DashboardShell>
        <Navbar />
        <MainContent style={{ alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
          <RefreshCw className="animate-spin" size={48} color={theme.colors.primary} />
          <p style={{ color: theme.colors.textSecondary, marginTop: '1rem' }}>Connecting to Android Termux Dashboard...</p>
        </MainContent>
      </DashboardShell>
    );
  }

  const { headline_stats = [], services = [], history_summary = [], recent_events = [], sections = {}, timestamp = '' } = data || {};

  return (
    <DashboardShell>
      <Navbar />
      <MainContent>
        {error && (
          <div style={{ padding: '1rem', background: '#f8d7da', color: '#721c24', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <AlertCircle size={20} />
            <span>{error}</span>
          </div>
        )}

        <Header>
          <TitleArea>
            <Title>Android Termux Telemetry</Title>
            <Subtitle>
              <Clock size={16} /> Last refreshed at {timestamp || clientTime}
            </Subtitle>
          </TitleArea>
          <RefreshBadge onClick={fetchData} $refreshing={refreshing}>
            <RefreshCw size={16} />
            <span>Refresh Now</span>
          </RefreshBadge>
        </Header>

        {/* Headline Stats */}
        <StatsGrid>
          {headline_stats.map((stat: any) => {
            const seriesKey = stat.id === 'services' ? 'services' : stat.id === 'battery' ? 'battery' : stat.id === 'memory' ? 'memory' : stat.id === 'cpu' ? 'cpu' : null;
            return (
              <StatCard key={stat.id} $tone={stat.tone}>
                <span className="label">{stat.label}</span>
                <span className="value">{stat.value}</span>
                {seriesKey && sparklineSeries[seriesKey]?.length > 0 && (
                  <Sparkline 
                    data={sparklineSeries[seriesKey]} 
                    color={stat.tone === 'good' ? '#28a745' : stat.tone === 'warn' ? '#ffc107' : stat.tone === 'bad' ? '#dc3545' : theme.colors.primary} 
                  />
                )}
              </StatCard>
            );
          })}
        </StatsGrid>

        {/* Runtime Services */}
        <section id="services">
          <SectionHeader>
            <span className="eyebrow">Current State</span>
            <h2>Runtime Services</h2>
            <p>Live state of all managed PM2 processes and the SSH daemon.</p>
          </SectionHeader>
          <Grid>
            {services.map((service: any) => (
              <Card key={service.name}>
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
                  <StatusPill $online={service.is_online}>{service.status}</StatusPill>
                </ServiceCardTop>
                <MetaGrid>
                  <div>
                    <dt>Uptime</dt>
                    <dd>{service.uptime || 'N/A'}</dd>
                  </div>
                  <div>
                    <dt>PID</dt>
                    <dd>{service.pid || 'N/A'}</dd>
                  </div>
                  <div>
                    <dt>Restarts</dt>
                    <dd>{service.restarts !== null && service.restarts !== undefined ? service.restarts : 'N/A'}</dd>
                  </div>
                  <div className="full-width">
                    <dt>Details</dt>
                    <dd className="truncate" title={service.details}>{service.details || 'None'}</dd>
                  </div>
                </MetaGrid>
              </Card>
            ))}
          </Grid>
        </section>

        {/* Uptime History */}
        <section id="history">
          <SectionHeader>
            <span className="eyebrow">Observed Stability</span>
            <h2>Uptime History</h2>
            <p>Continuous sample-based history stored on disk for all tracked services.</p>
          </SectionHeader>
          <Grid>
            {history_summary.map((item: any) => (
              <Card key={item.name}>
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
                <MetaGrid>
                  <div>
                    <dt>Samples</dt>
                    <dd>{item.samples}</dd>
                  </div>
                  <div>
                    <dt>Restarts</dt>
                    <dd>{item.restart_events}</dd>
                  </div>
                  <div>
                    <dt>Latest Uptime</dt>
                    <dd>{item.latest_uptime || 'N/A'}</dd>
                  </div>
                  <div>
                    <dt>Last Restart</dt>
                    <dd className="truncate" title={item.last_restart_at}>{item.last_restart_at || 'Never'}</dd>
                  </div>
                </MetaGrid>
              </Card>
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
            <p>Activity logs observed across process monitoring cycles.</p>
          </SectionHeader>
          <Card style={{ padding: '1.5rem 2rem' }}>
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
          </Card>
        </section>

        {/* System Telemetry Bento */}
        <section id="device-telemetry">
          <SectionHeader>
            <span className="eyebrow">Device Telemetry</span>
            <h2>System & Connectivity View</h2>
            <p>Hardware, networking, storage, memory, and radio state segmented by category.</p>
          </SectionHeader>
          <BentoContainer>
            <BentoRow>
              <Card>
                <h3 style={{ marginBottom: '1rem', color: theme.colors.primary, fontSize: '1.25rem', fontWeight: 600 }}>Device</h3>
                <Table>
                  <tbody>
                    {(sections.device_rows || []).map((row: any, i: number) => (
                      <tr key={i}><th>{row.label}</th><td>{row.value}</td></tr>
                    ))}
                  </tbody>
                </Table>
              </Card>
              <Card>
                <h3 style={{ marginBottom: '1rem', color: theme.colors.primary, fontSize: '1.25rem', fontWeight: 600 }}>Battery</h3>
                <Table>
                  <tbody>
                    {(sections.battery_rows || []).map((row: any, i: number) => (
                      <tr key={i}><th>{row.label}</th><td>{row.value}</td></tr>
                    ))}
                  </tbody>
                </Table>
              </Card>
              <Card>
                <h3 style={{ marginBottom: '1rem', color: theme.colors.primary, fontSize: '1.25rem', fontWeight: 600 }}>Memory</h3>
                <Table>
                  <tbody>
                    {(sections.memory_rows || []).map((row: any, i: number) => (
                      <tr key={i}><th>{row.label}</th><td>{row.value}</td></tr>
                    ))}
                  </tbody>
                </Table>
              </Card>
            </BentoRow>

            <BentoRow>
              <Card>
                <h3 style={{ marginBottom: '1rem', color: theme.colors.primary, fontSize: '1.25rem', fontWeight: 600 }}>Storage</h3>
                <Table>
                  <tbody>
                    {(sections.storage_rows || []).map((row: any, i: number) => (
                      <tr key={i}><th>{row.label}</th><td>{row.value}</td></tr>
                    ))}
                  </tbody>
                </Table>
              </Card>
              <Card>
                <h3 style={{ marginBottom: '1rem', color: theme.colors.primary, fontSize: '1.25rem', fontWeight: 600 }}>Load Average</h3>
                <Table>
                  <tbody>
                    {(sections.load_rows || []).map((row: any, i: number) => (
                      <tr key={i}><th>{row.label}</th><td>{row.value}</td></tr>
                    ))}
                  </tbody>
                </Table>
              </Card>
              <Card>
                <h3 style={{ marginBottom: '1rem', color: theme.colors.primary, fontSize: '1.25rem', fontWeight: 600 }}>Wi-Fi & Radio</h3>
                <Table>
                  <tbody>
                    {(sections.network_rows || []).map((row: any, i: number) => (
                      <tr key={i}><th>{row.label}</th><td>{row.value}</td></tr>
                    ))}
                    {(sections.network_rows || []).length === 0 && (
                      <tr><td colSpan={2} style={{ textAlign: 'center', opacity: 0.6 }}>No Wi-Fi data</td></tr>
                    )}
                  </tbody>
                </Table>
              </Card>
            </BentoRow>

            <BentoRow>
              <Card style={{ gridColumn: '1 / -1' }}>
                <h3 style={{ marginBottom: '1rem', color: theme.colors.primary, fontSize: '1.25rem', fontWeight: 600 }}>Connectivity Checks</h3>
                <Table>
                  <thead>
                    <tr>
                      <th style={{ width: '40%' }}>Target</th>
                      <th style={{ width: '30%' }}>State</th>
                      <th style={{ width: '30%' }}>Latency</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(data?.device_status?.connectivity_checks || []).map((check: any, idx: number) => (
                      <tr key={idx}>
                        <td>{check.url.split('//')[1] || check.url}</td>
                        <td>
                          <StatusPill $online={check.ok}>{check.ok ? 'OK' : 'FAIL'}</StatusPill>
                        </td>
                        <td>{check.latency_ms}ms</td>
                      </tr>
                    ))}
                    {(data?.device_status?.connectivity_checks || []).length === 0 && (
                      <tr><td colSpan={3} style={{ textAlign: 'center', opacity: 0.6 }}>No connectivity check data</td></tr>
                    )}
                  </tbody>
                </Table>
              </Card>
            </BentoRow>
          </BentoContainer>
        </section>
      </MainContent>
    </DashboardShell>
  );
}
