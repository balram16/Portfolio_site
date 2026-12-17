'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import styled from 'styled-components';
import type { StorageMode, VisitorLog } from '@/lib/visitorStore';

const PageWrapper = styled.main`
  min-height: 100vh;
  background: #0a0a0f;
  color: #e4e4e7;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  padding: 2rem 1.5rem;
`;

const Container = styled.div`
  max-width: 1280px;
  margin: 0 auto;
`;

const LockWrapper = styled.div`
  min-height: calc(100vh - 4rem);
  display: flex;
  align-items: center;
  justify-content: center;
`;

const LockCard = styled.form`
  width: 100%;
  max-width: 380px;
  background: #111118;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  padding: 2rem;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
`;

const Title = styled.h1`
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.5rem;
  font-weight: 700;
  color: #ffffff;
  margin: 0 0 0.35rem 0;
`;

const Subtitle = styled.p`
  font-size: 0.875rem;
  color: #a1a1aa;
  margin: 0 0 1.25rem 0;
`;

const Input = styled.input`
  width: 100%;
  box-sizing: border-box;
  background: #09090d;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 10px;
  padding: 0.75rem 1rem;
  color: #ffffff;
  font-family: 'JetBrains Mono', monospace;
  font-size: 1rem;
  letter-spacing: 0.2em;
  outline: none;
  margin-bottom: 1rem;

  &:focus {
    border-color: #38bdf8;
  }
`;

const Button = styled.button<{ $variant?: 'primary' | 'ghost' | 'danger' }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  padding: 0.65rem 1.1rem;
  border-radius: 10px;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s ease;
  border: 1px solid
    ${({ $variant }) =>
      $variant === 'danger'
        ? 'rgba(239, 68, 68, 0.35)'
        : $variant === 'ghost'
        ? 'rgba(255, 255, 255, 0.12)'
        : 'transparent'};
  background: ${({ $variant }) =>
    $variant === 'danger'
      ? 'rgba(239, 68, 68, 0.12)'
      : $variant === 'ghost'
      ? 'rgba(255, 255, 255, 0.04)'
      : '#38bdf8'};
  color: ${({ $variant }) =>
    $variant === 'danger'
      ? '#fca5a5'
      : $variant === 'ghost'
      ? '#e4e4e7'
      : '#09090d'};

  &:hover:not(:disabled) {
    opacity: 0.9;
    transform: translateY(-1px);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const ErrorText = styled.p`
  color: #f87171;
  font-size: 0.85rem;
  margin: 0 0 1rem 0;
`;

const TopBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.5rem;
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.65rem;
`;

const Badge = styled.span<{ $tone?: 'green' | 'amber' | 'blue' }>`
  display: inline-flex;
  align-items: center;
  padding: 0.25rem 0.65rem;
  border-radius: 999px;
  font-size: 0.75rem;
  font-family: 'JetBrains Mono', monospace;
  background: ${({ $tone }) =>
    $tone === 'green'
      ? 'rgba(34, 197, 94, 0.14)'
      : $tone === 'amber'
      ? 'rgba(245, 158, 11, 0.14)'
      : 'rgba(56, 189, 248, 0.14)'};
  color: ${({ $tone }) =>
    $tone === 'green'
      ? '#86efac'
      : $tone === 'amber'
      ? '#fcd34d'
      : '#7dd3fc'};
  border: 1px solid
    ${({ $tone }) =>
      $tone === 'green'
        ? 'rgba(34, 197, 94, 0.3)'
        : $tone === 'amber'
        ? 'rgba(245, 158, 11, 0.3)'
        : 'rgba(56, 189, 248, 0.3)'};
`;

const WarningBanner = styled.div`
  background: rgba(245, 158, 11, 0.1);
  border: 1px solid rgba(245, 158, 11, 0.3);
  color: #fde68a;
  padding: 0.85rem 1rem;
  border-radius: 12px;
  font-size: 0.85rem;
  line-height: 1.5;
  margin-bottom: 1.5rem;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 1.5rem;
`;

const StatCard = styled.div`
  background: #111118;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 12px;
  padding: 1rem 1.25rem;
`;

const StatLabel = styled.div`
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #a1a1aa;
  margin-bottom: 0.35rem;
`;

const StatValue = styled.div`
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.4rem;
  font-weight: 700;
  color: #ffffff;
`;

const SearchInput = styled.input`
  width: 100%;
  max-width: 420px;
  box-sizing: border-box;
  background: #111118;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 10px;
  padding: 0.65rem 0.95rem;
  color: #ffffff;
  font-size: 0.875rem;
  outline: none;
  margin-bottom: 1rem;

  &:focus {
    border-color: #38bdf8;
  }
`;

const TableCard = styled.div`
  background: #111118;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 14px;
  overflow-x: auto;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 0.84rem;
  text-align: left;

  th {
    padding: 0.85rem 1rem;
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: #a1a1aa;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    white-space: nowrap;
  }

  td {
    padding: 0.85rem 1rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    vertical-align: top;
  }

  tr:last-child td {
    border-bottom: none;
  }

  tr:hover td {
    background: rgba(255, 255, 255, 0.02);
  }
`;

const Mono = styled.span`
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.8rem;
`;

const Muted = styled.div`
  color: #71717a;
  font-size: 0.76rem;
  margin-top: 0.2rem;
`;

function formatTime(iso: string): string {
  try {
    return new Date(iso).toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  } catch {
    return iso;
  }
}

export default function HmmDashboardPage() {
  const [status, setStatus] = useState<'checking' | 'locked' | 'unlocked'>('checking');
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [logs, setLogs] = useState<VisitorLog[]>([]);
  const [storageMode, setStorageMode] = useState<StorageMode>('local-file');
  const [search, setSearch] = useState('');
  const [loadingLogs, setLoadingLogs] = useState(false);

  const fetchLogs = useCallback(async () => {
    setLoadingLogs(true);
    try {
      const res = await fetch('/api/hmm', { cache: 'no-store' });
      if (res.status === 401) {
        setStatus('locked');
        return;
      }
      const data = await res.json();
      if (data.ok) {
        setLogs(Array.isArray(data.logs) ? data.logs : []);
        setStorageMode(data.storageMode || 'local-file');
        setStatus('unlocked');
      }
    } catch {
      setError('Failed to load visitor logs.');
    } finally {
      setLoadingLogs(false);
    }
  }, []);

  useEffect(() => {
    fetchLogs();
  }, [fetchLogs]);

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const res = await fetch('/api/hmm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin }),
      });

      if (!res.ok) {
        setError('Galat PIN hai, dobara try karo.');
        return;
      }

      setPin('');
      await fetchLogs();
    } catch {
      setError('Network error, try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/hmm', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'logout' }),
    });
    setLogs([]);
    setStatus('locked');
  };

  const handleClear = async () => {
    if (!window.confirm('Clear all visitor logs?')) return;
    await fetch('/api/hmm', { method: 'DELETE' });
    setLogs([]);
  };

  const filteredLogs = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return logs;
    return logs.filter((log) =>
      [
        log.ip,
        log.city,
        log.region,
        log.country,
        log.browser,
        log.os,
        log.device,
        log.timezone,
        log.path,
        log.referrer,
        log.isp || '',
      ]
        .join(' ')
        .toLowerCase()
        .includes(q)
    );
  }, [logs, search]);

  const stats = useMemo(() => {
    const uniqueIps = new Set(logs.map((l) => l.ip)).size;
    const countryCounts: Record<string, number> = {};
    for (const l of logs) {
      if (l.country && l.country !== 'Unknown') {
        countryCounts[l.country] = (countryCounts[l.country] || 0) + 1;
      }
    }
    const topCountry =
      Object.entries(countryCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || '—';
    const latest = logs[0] ? formatTime(logs[0].timestamp) : '—';
    return { total: logs.length, uniqueIps, topCountry, latest };
  }, [logs]);

  if (status === 'checking') {
    return (
      <PageWrapper>
        <LockWrapper>
          <Subtitle>Checking access...</Subtitle>
        </LockWrapper>
      </PageWrapper>
    );
  }

  if (status === 'locked') {
    return (
      <PageWrapper>
        <LockWrapper>
          <LockCard onSubmit={handleUnlock}>
            <Title>Private Access</Title>
            <Subtitle>Enter PIN to view visitor logs (/hmm)</Subtitle>
            <Input
              type="password"
              inputMode="numeric"
              placeholder="••••"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              autoFocus
            />
            {error && <ErrorText>{error}</ErrorText>}
            <Button type="submit" disabled={submitting || !pin} style={{ width: '100%' }}>
              {submitting ? 'Verifying...' : 'Unlock'}
            </Button>
          </LockCard>
        </LockWrapper>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper>
      <Container>
        <TopBar>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
              <Title style={{ margin: 0 }}>Visitor Telemetry</Title>
              <Badge
                $tone={
                  storageMode === 'upstash-kv'
                    ? 'green'
                    : storageMode === 'vercel-tmp'
                    ? 'amber'
                    : 'blue'
                }
              >
                {storageMode === 'upstash-kv'
                  ? 'Upstash / KV Connected'
                  : storageMode === 'vercel-tmp'
                  ? 'Vercel Temp Storage'
                  : 'Local JSON (.data)'}
              </Badge>
            </div>
            <Subtitle style={{ margin: '0.35rem 0 0 0' }}>
              Silent IP + Vercel geo + browser metadata (no permission popup)
            </Subtitle>
          </div>

          <Actions>
            <Link href="/" style={{ textDecoration: 'none' }}>
              <Button type="button" $variant="ghost">
                ← Portfolio
              </Button>
            </Link>
            <Button type="button" $variant="ghost" onClick={fetchLogs} disabled={loadingLogs}>
              {loadingLogs ? 'Refreshing...' : 'Refresh'}
            </Button>
            <Button type="button" $variant="danger" onClick={handleClear}>
              Clear
            </Button>
            <Button type="button" $variant="ghost" onClick={handleLogout}>
              Lock
            </Button>
          </Actions>
        </TopBar>

        {storageMode === 'vercel-tmp' && (
          <WarningBanner>
            <strong>Note:</strong> Vercel pe abhi Upstash Redis / Vercel KV connected nahi hai, isliye logs
            temporary <code>/tmp</code> mein save ho rahe hain (cold start/redeploy pe reset ho jayenge).
            Permanent storage ke liye Vercel Dashboard → Storage/Marketplace mein{' '}
            <strong>Upstash Redis</strong> add karke <code>UPSTASH_REDIS_REST_URL</code> aur{' '}
            <code>UPSTASH_REDIS_REST_TOKEN</code> connect kar do.
          </WarningBanner>
        )}

        <StatsGrid>
          <StatCard>
            <StatLabel>Total Visits</StatLabel>
            <StatValue>{stats.total}</StatValue>
          </StatCard>
          <StatCard>
            <StatLabel>Unique IPs</StatLabel>
            <StatValue>{stats.uniqueIps}</StatValue>
          </StatCard>
          <StatCard>
            <StatLabel>Top Country</StatLabel>
            <StatValue>{stats.topCountry}</StatValue>
          </StatCard>
          <StatCard>
            <StatLabel>Latest Visit</StatLabel>
            <StatValue style={{ fontSize: '1.05rem' }}>{stats.latest}</StatValue>
          </StatCard>
        </StatsGrid>

        <SearchInput
          type="text"
          placeholder="Search IP, city, country, browser, OS, referrer..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <TableCard>
          <Table>
            <thead>
              <tr>
                <th>Time</th>
                <th>IP Address</th>
                <th>Approx Location</th>
                <th>Browser / OS</th>
                <th>Client Info</th>
                <th>Page &amp; Referrer</th>
              </tr>
            </thead>
            <tbody>
              {filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', color: '#71717a', padding: '2rem' }}>
                    {logs.length === 0
                      ? 'Abhi koi visitor log nahi hai. Portfolio home page open karke test karo.'
                      : 'No matching visitor logs found.'}
                  </td>
                </tr>
              ) : (
                filteredLogs.map((log) => (
                  <tr key={log.id}>
                    <td style={{ whiteSpace: 'nowrap' }}>{formatTime(log.timestamp)}</td>
                    <td>
                      <Mono>{log.ip}</Mono>
                      {log.isp && <Muted>{log.isp}</Muted>}
                    </td>
                    <td>
                      <div>
                        {[log.city, log.region, log.country].filter(Boolean).join(', ')}
                      </div>
                      <Muted>
                        {log.latitude && log.longitude
                          ? `${log.latitude}, ${log.longitude} · `
                          : ''}
                        {log.geoSource}
                      </Muted>
                    </td>
                    <td>
                      <div>
                        {log.browser} · {log.os}
                      </div>
                      <Muted>{log.device}</Muted>
                    </td>
                    <td>
                      <div>{log.timezone}</div>
                      <Muted>
                        {log.screen} · {log.language}
                      </Muted>
                    </td>
                    <td>
                      <Mono>{log.path}</Mono>
                      <Muted style={{ maxWidth: '220px', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {log.referrer}
                      </Muted>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </Table>
        </TableCard>
      </Container>
    </PageWrapper>
  );
}
