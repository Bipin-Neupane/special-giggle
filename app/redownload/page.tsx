'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function ReDownload() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [downloadLinks, setDownloadLinks] = useState<{ pdf: string; epub?: string; mobi?: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/redownload', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      if (!response.ok) {
        const data = await response.json();
        setError(data.error || 'Failed to process request');
        setLoading(false);
        return;
      }

      const data = await response.json();
      setDownloadLinks(data);
    } catch (err) {
      setError('An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Card className="max-w-md mx-auto">
        <CardHeader>
          <CardTitle className="text-2xl">Re-download Your Ebook</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Processing...' : 'Get Download Links'}
            </Button>
          </form>
          {error && <p className="text-red-500 mt-4 text-center">{error}</p>}
          {downloadLinks && (
            <div className="mt-6 space-y-2">
              <h3 className="font-semibold">Download Links:</h3>
              <ul className="space-y-1">
                <li>
                  <a href={downloadLinks.pdf} className="text-blue-600 hover:underline">
                    PDF Download
                  </a>
                </li>
                {downloadLinks.epub && (
                  <li>
                    <a href={downloadLinks.epub} className="text-blue-600 hover:underline">
                      EPUB Download
                    </a>
                  </li>
                )}
                {downloadLinks.mobi && (
                  <li>
                    <a href={downloadLinks.mobi} className="text-blue-600 hover:underline">
                      MOBI Download
                    </a>
                  </li>
                )}
              </ul>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}