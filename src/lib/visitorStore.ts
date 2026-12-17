import { promises as fs } from 'fs';
import path from 'path';

export interface VisitorLog {
  id: string;
  timestamp: string;
  ip: string;
  city: string;
  region: string;
  country: string;
  latitude?: string;
  longitude?: string;
  isp?: string;
  browser: string;
  os: string;
  device: string;
  userAgent: string;
  language: string;
  timezone: string;
  screen: string;
  path: string;
  referrer: string;
  geoSource: 'vercel-headers' | 'ip-lookup' | 'localhost' | 'unknown';
}

export type StorageMode = 'upstash-kv' | 'local-file' | 'vercel-tmp';

const REDIS_KEY = 'portfolio:visitors';
const MAX_LOGS = 500;

function getRedisConfig(): { url: string; token: string } | null {
  const url =
    process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || '';
  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || '';

  if (url && token) {
    return { url: url.replace(/\/+$/, ''), token };
  }
  return null;
}

export function getStorageMode(): StorageMode {
  if (getRedisConfig()) return 'upstash-kv';
  if (process.env.VERCEL) return 'vercel-tmp';
  return 'local-file';
}

function getLocalFilePath(): string {
  if (process.env.VERCEL) {
    return path.join('/tmp', 'portfolio-visitors.json');
  }
  return path.join(process.cwd(), '.data', 'visitors.json');
}

async function runRedisPipeline(commands: Array<Array<string | number>>) {
  const config = getRedisConfig();
  if (!config) {
    throw new Error('Redis is not configured');
  }

  const res = await fetch(`${config.url}/pipeline`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${config.token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(commands),
    cache: 'no-store',
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Redis pipeline failed (${res.status}): ${text}`);
  }

  return res.json() as Promise<Array<{ result?: unknown; error?: string }>>;
}

async function readLocalLogs(): Promise<VisitorLog[]> {
  const filePath = getLocalFilePath();
  try {
    const raw = await fs.readFile(filePath, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeLocalLogs(logs: VisitorLog[]): Promise<void> {
  const filePath = getLocalFilePath();
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, JSON.stringify(logs, null, 2), 'utf8');
}

export async function addVisitorLog(entry: VisitorLog): Promise<void> {
  const redis = getRedisConfig();
  if (redis) {
    await runRedisPipeline([
      ['LPUSH', REDIS_KEY, JSON.stringify(entry)],
      ['LTRIM', REDIS_KEY, 0, MAX_LOGS - 1],
    ]);
    return;
  }

  const existing = await readLocalLogs();
  const updated = [entry, ...existing].slice(0, MAX_LOGS);
  await writeLocalLogs(updated);
}

export async function getVisitorLogs(limit = 200): Promise<VisitorLog[]> {
  const redis = getRedisConfig();
  if (redis) {
    const results = await runRedisPipeline([['LRANGE', REDIS_KEY, 0, limit - 1]]);
    const rawList = results[0]?.result;
    if (!Array.isArray(rawList)) return [];

    const logs: VisitorLog[] = [];
    for (const item of rawList) {
      if (typeof item === 'string') {
        try {
          logs.push(JSON.parse(item) as VisitorLog);
        } catch {
          // Skip malformed entries
        }
      }
    }
    return logs;
  }

  const existing = await readLocalLogs();
  return existing.slice(0, limit);
}

export async function clearVisitorLogs(): Promise<void> {
  const redis = getRedisConfig();
  if (redis) {
    await runRedisPipeline([['DEL', REDIS_KEY]]);
    return;
  }

  await writeLocalLogs([]);
}
