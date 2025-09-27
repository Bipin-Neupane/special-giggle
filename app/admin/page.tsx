import { createServerComponentClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export default async function AdminDashboard() {
  const supabase = createServerComponentClient({ cookies });

  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/auth/signin');
  }

  // For simplicity, assume all authenticated users are admins. In production, add role check.

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-2">Ebooks Management</h2>
          <p className="text-gray-600 mb-4">Manage ebook catalog, upload new ebooks, edit details.</p>
          <a href="/admin/ebooks" className="text-blue-600 hover:underline">Go to Ebooks</a>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-2">Orders</h2>
          <p className="text-gray-600 mb-4">View and manage customer orders.</p>
          <a href="/admin/orders" className="text-blue-600 hover:underline">View Orders</a>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-2">Support Tickets</h2>
          <p className="text-gray-600 mb-4">Manage customer support requests.</p>
          <a href="/admin/support" className="text-blue-600 hover:underline">View Tickets</a>
        </div>
      </div>
    </div>
  );
}