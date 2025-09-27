'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface Ebook {
  id: string;
  title: string;
  description: string;
  price: number;
  cover_image_url: string;
  sample_file_url: string;
  pdf_file_url: string;
  epub_file_url: string;
  mobi_file_url: string;
}

export default function EbookDetail() {
  const params = useParams();
  const [ebook, setEbook] = useState<Ebook | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const handleSampleDownload = async () => {
    if (!params.slug || !ebook) return;
    try {
      const response = await fetch(`/api/ebooks/${params.slug}/sample`);
      const data = await response.json();
      if (data.sampleUrl) {
        const link = document.createElement('a');
        link.href = data.sampleUrl;
        link.download = `${ebook.title}_sample.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } else {
        alert('Sample not available');
      }
    } catch (error) {
      alert('Failed to download sample');
    }
  };

  useEffect(() => {
    if (!params.slug) return;

    fetch(`/api/ebooks/${params.slug}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.error) {
          setError(data.error);
        } else {
          setEbook(data);
        }
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to fetch ebook');
        setLoading(false);
      });
  }, [params.slug]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  if (!ebook) {
    return <div>Ebook not found</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <img
            src={ebook.cover_image_url || '/placeholder.svg'}
            alt={ebook.title}
            className="w-full h-64 object-cover rounded-lg mb-4"
          />
          <CardTitle className="text-3xl font-bold">{ebook.title}</CardTitle>
          <CardDescription className="text-lg text-gray-600">
            {ebook.description}
          </CardDescription>
          <div className="text-2xl font-bold text-green-600">
            ${ebook.price}
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold mb-2">Sample Preview</h3>
              <p className="text-sm text-gray-600 mb-2">Download the first chapter to preview the ebook.</p>
              <Button onClick={handleSampleDownload} variant="outline">
                Download Sample (PDF)
              </Button>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Author Bio</h3>
              <p className="text-sm text-gray-600">John Doe is a renowned personal development coach with over 20 years of experience helping individuals achieve their full potential. He has authored several best-selling books and spoken at international conferences.</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Table of Contents</h3>
              <ul className="text-sm text-gray-600 list-disc list-inside">
                <li>Introduction to Personal Growth</li>
                <li>Building Positive Habits</li>
                <li>Overcoming Obstacles</li>
                <li>Maintaining Motivation</li>
                <li>Conclusion and Action Plan</li>
              </ul>
            </div>
            <div className="flex gap-4">
              <Button onClick={() => window.print()}>Print</Button>
              <Button variant="outline">Buy Now</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}