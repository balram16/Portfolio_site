import { NextRequest, NextResponse } from 'next/server';
import { addVisitorLog, VisitorLog } from '@/lib/visitorStore';

export const dynamic = 'force-dynamic';

function extractClientIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }

  const realIp = req.headers.get('x-real-ip')?.trim();
  if (realIp) return realIp;

  const vercelIp = req.headers.get('x-vercel-forwarded-for')?.trim();
  if (vercelIp) return vercelIp.split(',')[0]?.trim() || 'unknown';

  return 'unknown';
}

function isPrivateOrLocalIp(ip: string): boolean {
  if (!ip || ip === 'unknown') return true;
  if (ip === '127.0.0.1' || ip === '::1' || ip === '::ffff:127.0.0.1') return true;
  if (ip.startsWith('10.') || ip.startsWith('192.168.')) return true;
  if (/^172\.(1[6-9]|2\d|3[0-1])\./.test(ip)) return true;
  return false;
}

function safeDecode(value: string | null): string {
  if (!value) return '';
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function parseUserAgent(ua: string): { browser: string; os: string; device: string } {
  const lower = ua.toLowerCase();

  let browser = 'Unknown';
  if (lower.includes('edg/')) browser = 'Edge';
  else if (lower.includes('opr/') || lower.includes('opera')) browser = 'Opera';
  else if (lower.includes('chrome/') && !lower.includes('edg/')) browser = 'Chrome';
  else if (lower.includes('safari/') && !lower.includes('chrome/')) browser = 'Safari';
  else if (lower.includes('firefox/')) browser = 'Firefox';
  else if (lower.includes('bot') || lower.includes('crawler') || lower.includes('spider')) browser = 'Bot';

  let os = 'Unknown';
  if (lower.includes('windows nt')) os = 'Windows';
  else if (lower.includes('android')) os = 'Android';
  else if (lower.includes('iphone') || lower.includes('ipad') || lower.includes('ipod')) os = 'iOS';
  else if (lower.includes('mac os x') || lower.includes('macintosh')) os = 'macOS';
  else if (lower.includes('linux')) os = 'Linux';

  let device = 'Desktop';
  if (lower.includes('ipad') || lower.includes('tablet')) device = 'Tablet';
  else if (lower.includes('mobile') || lower.includes('android') || lower.includes('iphone')) device = 'Mobile';
  else if (browser === 'Bot') device = 'Bot';

  return { browser, os, device };
}

async function lookupIpFallback(ip: string): Promise<{
  city: string;
  region: string;
  country: string;
  latitude?: string;
  longitude?: string;
  isp?: string;
} | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 2500);

  try {
    const res = await fetch(`https://ipwho.is/${encodeURIComponent(ip)}`, {
      signal: controller.signal,
      cache: 'no-store',
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (!data || data.success === false) return null;

    return {
      city: data.city || '',
      region: data.region || '',
      country: data.country || '',
      latitude: data.latitude !== undefined ? String(data.latitude) : undefined,
      longitude: data.longitude !== undefined ? String(data.longitude) : undefined,
      isp: data.connection?.isp || data.connection?.org || undefined,
    };
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function POST(req: NextRequest) {
  try {
    let body: Record<string, unknown> = {};
    try {
      body = (await req.json()) as Record<string, unknown>;
    } catch {
      body = {};
    }

    const reqPath = typeof body.path === 'string' ? body.path.slice(0, 200) : '/';
    if (reqPath.startsWith('/hmm')) {
      return NextResponse.json({ ok: true, skipped: true });
    }

    const ip = extractClientIp(req);
    const ua = req.headers.get('user-agent') || 'Unknown';
    const { browser, os, device } = parseUserAgent(ua);

    // 1. Try Vercel's built-in geo headers (zero latency, no popup, no external API)
    let city = safeDecode(req.headers.get('x-vercel-ip-city'));
    let region = safeDecode(req.headers.get('x-vercel-ip-country-region'));
    let country = safeDecode(req.headers.get('x-vercel-ip-country'));
    let latitude = req.headers.get('x-vercel-ip-latitude') || undefined;
    let longitude = req.headers.get('x-vercel-ip-longitude') || undefined;
    let isp: string | undefined;
    let geoSource: VisitorLog['geoSource'] = 'unknown';

    if (city || region || country) {
      geoSource = 'vercel-headers';
    } else if (isPrivateOrLocalIp(ip)) {
      city = 'Localhost';
      region = 'Dev';
      country = 'Local';
      geoSource = 'localhost';
    } else {
      // 2. Fallback to IP lookup if Vercel headers aren't present
      const fallback = await lookupIpFallback(ip);
      if (fallback) {
        city = fallback.city;
        region = fallback.region;
        country = fallback.country;
        latitude = fallback.latitude;
        longitude = fallback.longitude;
        isp = fallback.isp;
        geoSource = 'ip-lookup';
      }
    }

    const entry: VisitorLog = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      timestamp: new Date().toISOString(),
      ip,
      city: city || 'Unknown',
      region: region || '',
      country: country || 'Unknown',
      latitude,
      longitude,
      isp,
      browser,
      os,
      device,
      userAgent: ua.slice(0, 300),
      language: typeof body.language === 'string' ? body.language.slice(0, 40) : 'Unknown',
      timezone: typeof body.timezone === 'string' ? body.timezone.slice(0, 60) : 'Unknown',
      screen: typeof body.screen === 'string' ? body.screen.slice(0, 30) : 'Unknown',
      path: reqPath,
      referrer: typeof body.referrer === 'string' && body.referrer ? body.referrer.slice(0, 300) : 'Direct',
      geoSource,
    };

    await addVisitorLog(entry);

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Visitor track error:', error);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
