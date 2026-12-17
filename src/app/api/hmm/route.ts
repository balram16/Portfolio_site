import crypto from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import {
  clearVisitorLogs,
  getStorageMode,
  getVisitorLogs,
} from '@/lib/visitorStore';

export const dynamic = 'force-dynamic';

const COOKIE_NAME = 'hmm_auth';

function getConfiguredPin(): string {
  return (process.env.HMM_PIN || '1234').trim();
}

function getAuthToken(pin: string): string {
  const secret =
    process.env.HMM_SECRET ||
    process.env.UPSTASH_REDIS_REST_TOKEN ||
    process.env.KV_REST_API_TOKEN ||
    'portfolio-hmm-fallback-secret';
  return crypto.createHmac('sha256', secret).update(pin).digest('hex');
}

function isAuthenticated(req: NextRequest): boolean {
  const cookieVal = req.cookies.get(COOKIE_NAME)?.value;
  if (!cookieVal) return false;

  const expected = getAuthToken(getConfiguredPin());
  const a = Buffer.from(cookieVal);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;

  return crypto.timingSafeEqual(a, b);
}

export async function GET(req: NextRequest) {
  if (!isAuthenticated(req)) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const logs = await getVisitorLogs(250);
    return NextResponse.json({
      ok: true,
      storageMode: getStorageMode(),
      logs,
    });
  } catch (error) {
    console.error('Failed to read visitor logs:', error);
    return NextResponse.json(
      { ok: false, error: 'Failed to load logs' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  let body: { pin?: string; action?: string } = {};
  try {
    body = (await req.json()) as { pin?: string; action?: string };
  } catch {
    body = {};
  }

  if (body.action === 'logout') {
    const res = NextResponse.json({ ok: true });
    res.cookies.delete(COOKIE_NAME);
    return res;
  }

  const submittedPin = typeof body.pin === 'string' ? body.pin.trim() : '';
  const expectedPin = getConfiguredPin();

  const a = Buffer.from(getAuthToken(submittedPin));
  const b = Buffer.from(getAuthToken(expectedPin));
  const valid = submittedPin.length > 0 && a.length === b.length && crypto.timingSafeEqual(a, b);

  if (!valid) {
    return NextResponse.json({ ok: false, error: 'Invalid PIN' }, { status: 401 });
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE_NAME, getAuthToken(expectedPin), {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}

export async function DELETE(req: NextRequest) {
  if (!isAuthenticated(req)) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await clearVisitorLogs();
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Failed to clear visitor logs:', error);
    return NextResponse.json(
      { ok: false, error: 'Failed to clear logs' },
      { status: 500 }
    );
  }
}
