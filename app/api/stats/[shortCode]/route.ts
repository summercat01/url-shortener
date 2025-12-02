import { NextRequest, NextResponse } from 'next/server';
import { getRedis } from '@/lib/redis';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ shortCode: string }> }
) {
  try {
    const { shortCode } = await params;
    const redis = await getRedis();
    const url = await redis.get(`url:${shortCode}`);

    if (!url) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }

    const meta = await redis.hGetAll(`meta:${shortCode}`);
    const clicks = parseInt(meta.clicks ?? '0', 10);

    return NextResponse.json({
      shortCode,
      originalUrl: url,
      clicks: Number.isNaN(clicks) ? 0 : clicks,
      createdAt: meta.createdAt
    });
  } catch (error) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}