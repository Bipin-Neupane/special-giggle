'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { FileUpload } from '@/components/file-upload';
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';

interface Ebook {
  id: string;
  title: string;
  description: string;
  price: number;
  slug: string;
  cover_image_url: string;
  sample_file_url: string;
  pdf_file_url: string;
  epub_file_url: string;
  mobi_file_url: string;
  is_active: boolean;
}

export default function AdminEbooks() {
  const [ebooks, setEbooks] = useState<Ebook[]>([]);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    slug: '',
  });
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const supabase = createClientComponentClient();

  const fetchEbooks = async () => {
    const { data } = await supabase.from('ebooks').select('*');
    setEbooks(data || []);
  };

  useState(() => {
    fetchEbooks();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const body = {
      ...formData,
      price: parseFloat(formData.price),
      is_active: true,
    };

    const method = editingId ? 'PATCH' : 'POST';
    const url = editingId ? `/api/admin/ebooks/${editingId}` : '/api/admin/ebooks';

    const { error } = await supabase.from('ebooks').insert(body).select();

    if (!error) {
      setFormData({ title: '', description: '', price: '', slug: '' });
      setEditingId(null);
      fetchEbooks();
    }

    setLoading(false);
  };

  const handleEdit = (ebook: Ebook) => {
    setFormData({
      title: ebook.title,
      description: ebook.description,
      price: ebook.price.toString(),
      slug: ebook.slug,
    });
    setEditingId(ebook.id);
  };

  const handleDelete = async (id: string) => {
    await supabase.from('ebooks').delete().eq('id', id);
    fetchEbooks();
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Ebook Management</h1>
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>{editingId ? 'Edit Ebook' : 'Add New Ebook'}</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
              />
            </div>
            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                required
              />
            </div>
            <div>
              <Label htmlFor="price">Price</Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                required
              />
            </div>
            <div>
              <Label htmlFor="slug">Slug</Label>
              <Input
                id="slug"
                value={formData.slug}
                onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                required
              />
            </div>
            <FileUpload onUpload={() => {}} />
            <Button type="submit" disabled={loading}>
              {loading ? 'Saving...' : (editingId ? 'Update' : 'Create')}
            </Button>
            {editingId && (
              <Button variant="outline" onClick={() => {
                setEditingId(null);
                setFormData({ title: '', description: '', price: '', slug: '' });
              }}>
                Cancel
              </Button>
            )}
          </form>
        </CardContent>
      </Card>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ebooks.map((ebook) => (
          <Card key={ebook.id}>
            <CardHeader>
              <CardTitle>{ebook.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 mb-2">${ebook.price}</p>
              <Button variant="outline" onClick={() => handleEdit(ebook)}>
                Edit
              </Button>
              <Button variant="destructive" onClick={() => handleDelete(ebook.id)}>
                Delete
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}