import { NextRequest, NextResponse } from 'next/server';
import { nanoid } from 'nanoid';
import { getRedis } from '@/lib/redis';

export async function POST(request: NextRequest) {
  try {
    const { url } = await request.json();

    if (!url) {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 });
    }

    const redis = await getRedis();
    const shortCode = nanoid(6);

    // Redis에 URL 저장
    await redis.set(`url:${shortCode}`, url);

    // 메타데이터 저장 (생성시간, 클릭수)
    await redis.hSet(`meta:${shortCode}`, {
      createdAt: new Date().toISOString(),
      clicks: '0'
    });

    return NextResponse.json({
      shortCode,
      shortUrl: `http://localhost:3000/${shortCode}`,
      originalUrl: url
    });
  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}