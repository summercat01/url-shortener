'use client';

import { useState } from 'react';

export default function Home() {
  const [url, setUrl] = useState('');
  const [result, setResult] = useState<any>(null);
  const [stats, setStats] = useState<any>(null);

  const handleShorten = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const res = await fetch('/api/shorten', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url })
    });

    const data = await res.json();
    setResult(data);
    setUrl('');
  };

  const getStats = async () => {
    if (!result) return;
    
    const res = await fetch(`/api/stats/${result.shortCode}`);
    const data = await res.json();
    setStats(data);
  };

  return (
    <main className="min-h-screen p-8 max-w-2xl mx-auto">
      <h1 className="text-4xl font-bold mb-8">🔗 URL Shortener</h1>

      <form onSubmit={handleShorten} className="space-y-4 mb-8">
        <input
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://example.com/very-long-url"
          required
          className="w-full px-4 py-2 border rounded-lg"
        />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
        >
          단축하기
        </button>
      </form>

      {result && (
        <div className="p-6 bg-green-50 border rounded-lg mb-4">
          <h3 className="font-bold mb-4 text-gray-900">✅ 생성 완료!</h3>
          <div className="mb-3">
            <p className="font-semibold text-gray-800 mb-1">짧은 URL:</p>
            <a 
              href={result.shortUrl} 
              className="text-blue-600 hover:text-blue-800 break-all block"
              target="_blank"
              rel="noopener noreferrer"
            >
              {result.shortUrl}
            </a>
          </div>
          <div className="mb-4">
            <p className="font-semibold text-gray-800 mb-1">원본 URL:</p>
            <p className="text-gray-700 break-all break-words overflow-hidden">
              {result.originalUrl}
            </p>
          </div>
          <button
            onClick={getStats}
            className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
          >
            통계 보기
          </button>
        </div>
      )}

      {stats && (
        <div className="p-6 bg-indigo-50 border rounded-lg">
          <h3 className="font-bold mb-3 text-gray-900">📊 통계</h3>
          <p className="text-gray-800 mb-2">클릭 수: <span className="font-semibold">{stats.clicks}</span></p>
          <p className="text-gray-800">생성 시간: <span className="font-semibold">{new Date(stats.createdAt).toLocaleString('ko-KR')}</span></p>
        </div>
      )}
    </main>
  );
}