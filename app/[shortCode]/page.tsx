import { redirect } from 'next/navigation';
import { getRedis } from '@/lib/redis';

export default async function RedirectPage({
  params
}: {
  params: Promise<{ shortCode: string }>;
}) {
  const { shortCode } = await params;
  const redis = await getRedis();
  const url = await redis.get(`url:${shortCode}`);

  if (!url) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <h1 className="text-2xl">404 - URL을 찾을 수 없습니다</h1>
      </div>
    );
  }

  await redis.hIncrBy(`meta:${shortCode}`, 'clicks', 1);

  redirect(url);
}